import { getContext, extension_settings } from "../../../../../extensions.js";
import * as chatApi from "../../../../../openai.js";
import { readFieldGuideResponse } from "./FieldGuideResponse.js";
import * as hostScript from "../../../../../../script.js";
import { buildDefinitionPromptWrapper, buildCleanStatusPrompt, buildStaticDefinitionsPrompt, buildAddonSection } from "./ActivePrompt.js";
import { DEFAULT_PROMPT_HEADER_MERGED, DEFAULT_PROMPT_FOOTER_MERGED, DEFAULT_READONLY_CONTEXT_HEADER } from "./PromptSchema.js";

const { generateQuietPrompt, setExtensionPrompt, extension_prompt_types, extension_prompt_roles } = hostScript;

/**
 * Restores extension prompt configuration based on active update mode.
 */
export function restoreExtensionPromptForCurrentMode(extensionName) {
    if (typeof setExtensionPrompt !== 'function' || typeof extension_prompt_types === 'undefined') return;

    const currentSettings = extension_settings[extensionName] || {};
    const mode = currentSettings.updateMode || 'merged';
    const trackerData = window.RPGBridge?.currentTrackerData;

    if (!currentSettings.enabled || !trackerData) {
        setExtensionPrompt(`${extensionName}_def`, '', extension_prompt_types.IN_PROMPT, 0, false);
        return;
    }

    if (mode === 'isolated') {
        const addonSection = buildAddonSection(trackerData);
        if (addonSection && addonSection.trim() !== '') {
            setExtensionPrompt(`${extensionName}_def`, addonSection.trim(), extension_prompt_types.IN_CHAT, 0, false, extension_prompt_roles.SYSTEM || 0);
        } else {
            setExtensionPrompt(`${extensionName}_def`, '', extension_prompt_types.IN_PROMPT, 0, false);
        }
        return;
    }

    if (mode === 'separated') {
        const cleanStatusPrompt = buildCleanStatusPrompt(trackerData);
        const staticDefs = buildStaticDefinitionsPrompt(trackerData) || '';
        const readOnlyHeader = trackerData.systemPrompt_readonly !== undefined ? trackerData.systemPrompt_readonly : DEFAULT_READONLY_CONTEXT_HEADER;
        const addonSection = buildAddonSection(trackerData);
        
        const readOnlyPrompt = [readOnlyHeader, cleanStatusPrompt, staticDefs, addonSection]
            .filter(part => part && part.trim() !== '')
            .join('\n\n');

        setExtensionPrompt(`${extensionName}_def`, readOnlyPrompt, extension_prompt_types.IN_CHAT, 0, false, extension_prompt_roles.SYSTEM || 0);
    } else if (mode === 'merged') {
        const header = trackerData.systemPromptHeader_merged !== undefined ? trackerData.systemPromptHeader_merged : DEFAULT_PROMPT_HEADER_MERGED;
        const footer = trackerData.systemPromptFooter_merged !== undefined ? trackerData.systemPromptFooter_merged : DEFAULT_PROMPT_FOOTER_MERGED;
        const finalPrompt = buildDefinitionPromptWrapper(trackerData, header, footer);

        setExtensionPrompt(`${extensionName}_def`, finalPrompt, extension_prompt_types.IN_PROMPT, 0, false, extension_prompt_roles.SYSTEM || 0);
    }
}

/**
 * Executes background quiet prompt with optional API model override.
 */
export async function executeQuietPromptWithModelOverride(extensionName, prompt, customModel, sendChat = false, clearExtensionPrompt = true) {
    return executeWithModelOverride(extensionName, customModel,
        () => generateQuietPrompt(prompt, sendChat, false, 'quiet'), clearExtensionPrompt, true);
}

function activeConnection(context) {
    const control = id => globalThis.document?.getElementById(id)?.value;
    const mainApi = context?.mainApi || hostScript.main_api || control('main_api') || '';
    const settings = context?.chatCompletionSettings || chatApi.oai_settings;
    let source = '';
    if (mainApi === 'openai') source = settings?.chat_completion_source || control('chat_completion_source') || '';
    if (mainApi === 'textgenerationwebui') source = context?.textCompletionSettings?.type || control('textgen_type') || '';
    return { mainApi, source, settings };
}

export function canSelectFieldDefinitionModel(context) {
    const { mainApi, source } = activeConnection(context);
    if (mainApi === 'openai' && source !== 'azure_openai') {
        const service = context?.ChatCompletionService;
        if (typeof service?.presetToGeneratePayload === 'function' && typeof service.sendRequest === 'function') return true;
        return source === 'openrouter' && typeof (context?.getRequestHeaders || hostScript.getRequestHeaders) === 'function';
    }
    const service = context?.TextCompletionService;
    return mainApi === 'textgenerationwebui' && !['koboldcpp', 'huggingface'].includes(source)
        && typeof service?.presetToGeneratePayload === 'function' && typeof service.sendRequest === 'function'
        && typeof hostScript.createRawPrompt === 'function' && typeof hostScript.getMaxResponseTokens === 'function';
}

// Older ST versions expose the OpenRouter connection and authenticated route
// without exposing the per-request service on getContext().
async function requestOpenRouterGuide(context, settings, messages, model, responseLength, signal) {
    let payload;
    if (settings?.chat_completion_source === 'openrouter' && typeof chatApi.createGenerationParameters === 'function') {
        const options = responseLength ? { ...settings, openai_max_tokens: responseLength } : settings;
        const result = await chatApi.createGenerationParameters(options, model, 'quiet', messages);
        payload = result.generate_data;
    } else {
        payload = {
            chat_completion_source: 'openrouter', model, messages, stream: false,
            max_tokens: responseLength ?? settings?.openai_max_tokens,
            provider: settings?.openrouter_providers, allow_fallbacks: settings?.openrouter_allow_fallbacks,
            use_fallback: settings?.openrouter_use_fallback, quantizations: settings?.openrouter_quantizations,
            middleout: settings?.openrouter_middleout,
        };
    }
    const headers = context?.getRequestHeaders || hostScript.getRequestHeaders;
    const response = await window.fetch('/api/backends/chat-completions/generate', {
        method: 'POST', headers: headers(), body: JSON.stringify(payload), signal,
    });
    if (!response.ok) throw new Error(`SillyTavern's OpenRouter request failed (HTTP ${response.status}).`);
    return response.json();
}

async function requestFieldModel(context, connection, prompt, model, responseLength) {
    if (!canSelectFieldDefinitionModel(context)) {
        const error = new Error('The active SillyTavern connection cannot select a model per request. Choose the default suggestion model.');
        error.code = 'FIELD_MODEL_UNAVAILABLE';
        throw error;
    }
    const controller = new AbortController();
    const stop = () => controller.abort();
    const stopEvent = context.eventTypes?.GENERATION_STOPPED;
    if (stopEvent) context.eventSource.on(stopEvent, stop);
    try {
        const { mainApi, settings } = connection;
        const chatCompletion = mainApi === 'openai';
        const service = chatCompletion ? context.ChatCompletionService : context.TextCompletionService;
        const request = chatCompletion
            ? { model, messages: [{ role: 'user', content: prompt }] }
            : { model, prompt: hostScript.createRawPrompt(prompt, mainApi, false, false, '', '') };
        if (typeof service?.presetToGeneratePayload !== 'function' || typeof service.sendRequest !== 'function') {
            return await requestOpenRouterGuide(context, settings, request.messages, model, responseLength, controller.signal);
        }
        // Building against the actual guide model preserves provider-specific generation parameters.
        const preset = chatCompletion
            ? (responseLength ? { openai_max_tokens: responseLength } : {})
            : { genamt: responseLength ?? hostScript.getMaxResponseTokens() };
        const payload = await service.presetToGeneratePayload(preset, {}, request);
        return await service.sendRequest(payload, false, controller.signal);
    } finally {
        if (stopEvent) context.eventSource.removeListener(stopEvent, stop);
    }
}

function assertTrackerIdle() {
    if (globalThis.rpgTracker_isQuietUpdating || window.RPGBridge?.isQuietUpdating) {
        throw new Error('Another tracker update is already running. Please wait for it to finish.');
    }
}

/** Scan exactly the supplied reply without SillyTavern adding chat history. */
export async function executeMessageScanPrompt(extensionName, prompt) {
    const context = getContext();
    if (typeof context?.generateRaw !== 'function') {
        throw new Error('This SillyTavern version does not provide the raw generation API.');
    }
    assertTrackerIdle();
    return executeWithModelOverride(extensionName, null, () => context.generateRaw({ prompt, trimNames: false }), false, false);
}

/** Read provider output for editable guides before ST applies chat display formatting. */
export async function executeFieldDefinitionPrompt(extensionName, prompt, responseLength, structured = false, modelId) {
    const context = getContext();
    const connection = activeConnection(context);
    const tracker = window.RPGBridge?.latestSettings || extension_settings[extensionName] || {};
    const explicit = typeof modelId === 'string' && modelId.trim();
    const inherited = tracker.useCustomModel && tracker.customModel?.trim();
    const router = connection.mainApi === 'openai' && connection.source === 'openrouter';
    const routerModel = router && (typeof context?.getChatCompletionModel === 'function'
        ? context.getChatCompletionModel()
        : connection.settings?.openrouter_model ?? globalThis.document?.getElementById('model_openrouter_select')?.value);
    // SillyTavern sends a null model for the OpenRouter website default.
    const requested = explicit || inherited;
    // A 1.5.2 account may already have saved this option as its override.
    const websiteDefault = router && requested === 'OR_Website';
    const model = websiteDefault ? null : requested || (routerModel !== 'OR_Website' && routerModel);
    const useSelected = explicit || ((model || websiteDefault) && canSelectFieldDefinitionModel(context));
    assertTrackerIdle();
    return executeWithModelOverride(extensionName, null, async () => {
        const api = connection.mainApi || undefined;
        let data;
        if (useSelected) data = await requestFieldModel(context, connection, prompt, model, responseLength);
        else if (typeof context?.generateRawData === 'function') data = await context.generateRawData({ prompt, api, responseLength });
        else if (typeof context?.generateRaw === 'function') data = await context.generateRaw({ prompt, trimNames: false, responseLength });
        else throw new Error('This SillyTavern version does not provide the raw generation API.');
        return readFieldGuideResponse(data, api, context.extractMessageFromData || hostScript.extractMessageFromData);
    }, false, false, !useSelected);
}

async function executeWithModelOverride(extensionName, customModel, generate, clearExtensionPrompt, restorePrompt, useTrackerModel = true) {
    const wasQuietUpdating = globalThis.rpgTracker_isQuietUpdating;
    const wasBridgeUpdating = window.RPGBridge?.isQuietUpdating;
    globalThis.rpgTracker_isQuietUpdating = true;
    if (window.RPGBridge) {
        window.RPGBridge.isQuietUpdating = true;
    }

    const settings = window.RPGBridge?.latestSettings || extension_settings[extensionName] || {};

    const targetModelName = (typeof customModel === 'string' && customModel.trim() !== '')
        ? customModel.trim()
        : (settings.useCustomModel && settings.customModel ? settings.customModel.trim() : null);

    const shouldUseCustom = useTrackerModel && settings.useCustomModel && !!targetModelName;

    if (clearExtensionPrompt) {
        if (extension_settings.extension_prompts) {
            delete extension_settings.extension_prompts[`${extensionName}_def`];
            delete extension_settings.extension_prompts[`${extensionName}_status`];
        }
        if (typeof setExtensionPrompt === 'function' && typeof extension_prompt_types !== 'undefined') {
            try {
                setExtensionPrompt(`${extensionName}_def`, '', extension_prompt_types.IN_PROMPT, 0, false);
            } catch (e) {
                console.warn("[RPG Tracker] Clearing active extension prompt failed:", e);
            }
        }
    }

    const originalFetch = window.fetch;
    const originalAjax = (typeof $ !== 'undefined' && $.ajax) ? $.ajax : null;

    if (shouldUseCustom) {
        window.fetch = async function (...args) {
            try {
                let [resource, config] = args;
                if (config && config.body && typeof config.body === 'string') {
                    try {
                        const bodyObj = JSON.parse(config.body);
                        if (bodyObj && typeof bodyObj === 'object') {
                            if ('model' in bodyObj || resource.toString().includes('completions') || resource.toString().includes('generate')) {
                                bodyObj.model = targetModelName;
                                config.body = JSON.stringify(bodyObj);
                            }
                        }
                    } catch (parseErr) {
                        // Non-JSON payload, preserve original body
                    }
                }
            } catch (e) {
                console.warn("[RPG Tracker] Fetch interceptor warning:", e);
            }
            return originalFetch.apply(this, args);
        };

        if (originalAjax) {
            $.ajax = function (options) {
                if (options && options.data && typeof options.data === 'string') {
                    try {
                        const bodyObj = JSON.parse(options.data);
                        if (bodyObj && typeof bodyObj === 'object') {
                            if ('model' in bodyObj || (options.url && options.url.includes('generate'))) {
                                bodyObj.model = targetModelName;
                                options.data = JSON.stringify(bodyObj);
                            }
                        }
                    } catch (e) { }
                }
                return originalAjax.apply(this, arguments);
            };
        }
    }

    try {
        return await generate();
    } finally {
        if (shouldUseCustom) {
            window.fetch = originalFetch;
            if (originalAjax) $.ajax = originalAjax;
        }

        globalThis.rpgTracker_isQuietUpdating = wasQuietUpdating ?? false;
        if (window.RPGBridge) {
            window.RPGBridge.isQuietUpdating = wasBridgeUpdating ?? false;
        }
        if (restorePrompt) restoreExtensionPromptForCurrentMode(extensionName);
    }
}

/**
 * Scans SillyTavern UI elements to retrieve available API models.
 */
export function getAvailableModels() {
    const context = getContext();
    const { mainApi, source } = activeConnection(context);
    const chatCompletion = mainApi === 'openai';
    const textCompletion = mainApi === 'textgenerationwebui';
    const container = document.getElementById(mainApi === 'koboldhorde' ? 'kobold_horde' : `${mainApi}_api`);
    const models = new Map();
    let currentModel = chatCompletion ? context?.getChatCompletionModel?.() || '' : '';
    const sourceAttribute = chatCompletion ? 'data-source' : 'data-tg-type';
    const controls = container?.querySelectorAll('select[id*="model"], input[id*="model"]') || [];
    for (const control of controls) {
        if (chatCompletion || textCompletion) {
            const owner = control.closest(`[${sourceAttribute}]`);
            const sources = owner?.getAttribute(sourceAttribute)?.split(',').map(value => value.trim());
            if (!source || !(sources?.includes(source) || control.closest('form')?.id === `${source}_form`)) continue;
        }
        if (/auth|key|proxy|preset|sort|region|provider|quantization|format|type|strategy|middleout|resolution|aspect_ratio/i.test(control.id)) continue;
        if (control.tagName === 'INPUT' && !['text', 'search'].includes(control.type)) continue;
        const value = control.value.trim();
        const websiteDefault = id => source === 'openrouter' && id === 'OR_Website';
        if (!currentModel && !websiteDefault(value) && value) currentModel = value;
        const options = control.options || control.list?.options || [];
        for (const option of options) {
            const id = option.value.trim();
            if (!id || websiteDefault(id) || option.disabled || /connect to|click 'connect'|not loaded|express mode|full version/i.test(id)) continue;
            models.set(id, option.label?.trim() || id);
        }
        if (value && !websiteDefault(value) && !models.has(value)) models.set(value, value);
    }

    return {
        api: source || mainApi || 'default',
        connectionKey: source ? `${mainApi}/${source}` : mainApi,
        canSelectFieldModel: canSelectFieldDefinitionModel(context),
        currentModel,
        models: Array.from(models, ([value, label]) => ({ value, label })),
    };
}
