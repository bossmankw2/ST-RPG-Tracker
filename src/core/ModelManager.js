import { getContext, extension_settings } from "../../../../../extensions.js";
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

/** Scan exactly the supplied reply without SillyTavern adding chat history. */
export async function executeMessageScanPrompt(extensionName, prompt) {
    return executeRawTrackerPrompt(extensionName, prompt);
}

/** Suggest editable field guidance without adding chat history or saving tracker data. */
export async function executeFieldDefinitionPrompt(extensionName, prompt, responseLength, structured = false, modelId) {
    const selectedModel = typeof modelId === 'string' ? modelId.trim() : '';
    return executeRawTrackerPrompt(extensionName, prompt, responseLength, structured, selectedModel);
}

export function canSelectFieldDefinitionModel(context) {
    let service;
    if (context?.mainApi === 'openai' && context.chatCompletionSettings?.chat_completion_source !== 'azure_openai') {
        service = context.ChatCompletionService;
    } else if (context?.mainApi === 'textgenerationwebui'
        && !['koboldcpp', 'huggingface'].includes(context.textCompletionSettings?.type)
        && typeof hostScript.createRawPrompt === 'function' && typeof hostScript.getMaxResponseTokens === 'function') {
        service = context.TextCompletionService;
    }
    return typeof service?.presetToGeneratePayload === 'function' && typeof service?.sendRequest === 'function';
}

async function requestFieldModel(context, prompt, model, responseLength) {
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
        // Build a fresh payload with the active connection and chosen model so ST can
        // apply that model's token and sampling parameters without changing settings.
        const chatCompletion = context.mainApi === 'openai';
        const service = chatCompletion ? context.ChatCompletionService : context.TextCompletionService;
        const preset = chatCompletion
            ? (responseLength ? { openai_max_tokens: responseLength } : {})
            : { genamt: responseLength ?? hostScript.getMaxResponseTokens() };
        const request = chatCompletion
            ? { model, messages: [{ role: 'user', content: prompt }] }
            : { model, prompt: hostScript.createRawPrompt(prompt, context.mainApi, false, false, '', '') };
        const payload = await service.presetToGeneratePayload(preset, {}, request);
        const response = await service.sendRequest(payload, true, controller.signal);
        return response.content;
    } finally {
        if (stopEvent) context.eventSource.removeListener(stopEvent, stop);
    }
}

async function executeRawTrackerPrompt(extensionName, prompt, responseLength, structured = false, selectedModel = '') {
    const context = getContext();
    const useRawData = structured && typeof context?.generateRawData === 'function'
        && typeof context.extractMessageFromData === 'function';
    if (!selectedModel && !useRawData && typeof context?.generateRaw !== 'function') {
        throw new Error('This SillyTavern version does not provide the raw generation API.');
    }
    if (globalThis.rpgTracker_isQuietUpdating || window.RPGBridge?.isQuietUpdating) {
        throw new Error('Another tracker update is already running. Please wait for it to finish.');
    }
    return executeWithModelOverride(extensionName, null, async () => {
        if (selectedModel) return requestFieldModel(context, prompt, selectedModel, responseLength);
        if (useRawData) {
            // Chat display regexes and stop-string trimming can remove JSON delimiters.
            const api = context.mainApi;
            const data = await context.generateRawData({ prompt, api, responseLength });
            return context.extractMessageFromData(data, api);
        }
        return context.generateRaw({ prompt, trimNames: false, responseLength });
    }, false, false, !selectedModel);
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
    const mainApi = context?.mainApi || document.getElementById('main_api')?.value || '';
    const chatCompletion = mainApi === 'openai';
    const textCompletion = mainApi === 'textgenerationwebui';
    let source = '';
    if (chatCompletion) source = context?.chatCompletionSettings?.chat_completion_source || document.getElementById('chat_completion_source')?.value || '';
    if (textCompletion) source = context?.textCompletionSettings?.type || document.getElementById('textgen_type')?.value || '';
    const container = document.getElementById(mainApi === 'koboldhorde' ? 'kobold_horde' : `${mainApi}_api`);
    const models = new Map();
    let currentModel = '';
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
        if (!currentModel && value) currentModel = value;
        const options = control.options || control.list?.options || [];
        for (const option of options) {
            const id = option.value.trim();
            if (!id || option.disabled || /connect to|click 'connect'|not loaded|express mode|full version/i.test(id)) continue;
            models.set(id, option.label?.trim() || id);
        }
        if (value && !models.has(value)) models.set(value, value);
    }

    return {
        api: source || mainApi || 'default',
        connectionKey: source ? `${mainApi}/${source}` : mainApi,
        canSelectFieldModel: canSelectFieldDefinitionModel(context),
        currentModel,
        models: Array.from(models, ([value, label]) => ({ value, label })),
    };
}
