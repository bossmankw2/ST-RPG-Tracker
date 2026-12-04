const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

async function loadModel(options = {}) {
    const source = fs.readFileSync(path.resolve(__dirname, '../src/core/ModelManager.js'), 'utf8');
    const requests = [];
    const prompts = [];
    const rawCalls = [];
    const quietCalls = [];
    const settings = { enabled: true, ...options.settings };
    const originalFetch = async (...args) => { requests.push(args); return options.response || { ok: true }; };
    const originalAjax = (...args) => { requests.push(args); return {}; };
    const window = { RPGBridge: { latestSettings: settings, isQuietUpdating: false }, fetch: originalFetch };
    const jquery = Object.assign(() => {}, { ajax: originalAjax });
    const context = vm.createContext({ window, $: jquery, console, AbortController, document: options.document });
    const host = options.missingRaw ? {} : {
        async generateRaw(params) {
            rawCalls.push(params);
            assert.equal(window.RPGBridge.isQuietUpdating, true);
            assert.equal(context.rpgTracker_isQuietUpdating, true);
            if (options.raw) return options.raw({ params, window, jquery });
            return '{}';
        },
    };
    Object.assign(host, options.host);
    const scriptExports = {
        generateQuietPrompt: async (...args) => { quietCalls.push(args); return 'quiet-result'; },
        setExtensionPrompt: (...args) => prompts.push(args),
        extension_prompt_types: { IN_PROMPT: 0, IN_CHAT: 1 },
        extension_prompt_roles: { SYSTEM: 0 },
        getMaxResponseTokens: () => 456,
        createRawPrompt: (text, api) => `formatted for ${api}: ${text}`,
    };
    const overrides = {
        ...scriptExports,
        ...options.script,
        getContext: () => host,
        extension_settings: { tracker: settings, extension_prompts: {} },
    };
    const imported = new Map([...source.matchAll(/import\s*\{([^}]+)\}\s*from\s*["']([^"']+)["']/g)]
        .map(([, names, specifier]) => [specifier, names.split(',').map(name => name.trim())]));
    const entry = new vm.SourceTextModule(source, { context });
    await entry.link(specifier => {
        if (specifier === './FieldGuideResponse.js') {
            return new vm.SourceTextModule(fs.readFileSync(path.resolve(__dirname, '../src/core/FieldGuideResponse.js'), 'utf8'), { context });
        }
        const names = specifier.endsWith('/script.js') ? Object.keys({ ...scriptExports, ...options.script }) : imported.get(specifier);
        const exports = specifier.endsWith('/openai.js') ? (options.chatApi || {}) : overrides;
        return new vm.SyntheticModule(names || Object.keys(exports), function () {
            for (const name of names || Object.keys(exports)) this.setExport(name, exports[name] ?? (() => ''));
        }, { context });
    });
    await entry.evaluate();
    return { api: entry.namespace, window, context, requests, prompts, rawCalls, quietCalls, originalFetch, originalAjax, jquery };
}

test('message scanning uses only the supplied raw prompt and leaves extension prompts untouched', async () => {
    const model = await loadModel();
    assert.equal(await model.api.executeMessageScanPrompt('tracker', 'one selected reply'), '{}');
    assert.equal(model.rawCalls.length, 1);
    assert.equal(model.rawCalls[0].prompt, 'one selected reply');
    assert.equal(model.rawCalls[0].trimNames, false);
    assert.equal(model.quietCalls.length, 0);
    assert.equal(model.prompts.length, 0);
    assert.equal(model.window.RPGBridge.isQuietUpdating, false);
    assert.equal(model.context.rpgTracker_isQuietUpdating, false);
});

test('message scanning honors the configured model and restores request hooks after success', async () => {
    const model = await loadModel({ settings: { useCustomModel: true, customModel: 'scan-model' }, raw: async ({window, jquery}) => {
        await window.fetch('/api/backends/chat-completions/generate', { body: JSON.stringify({ model: 'default', messages: [] }) });
        jquery.ajax({ url: '/generate', data: JSON.stringify({ model: 'default' }) });
        return '{}';
    } });
    await model.api.executeMessageScanPrompt('tracker', 'selected');
    assert.equal(JSON.parse(model.requests[0][1].body).model, 'scan-model');
    assert.equal(JSON.parse(model.requests[1][0].data).model, 'scan-model');
    assert.equal(model.window.fetch, model.originalFetch);
    assert.equal(model.jquery.ajax, model.originalAjax);
});

test('failed extraction restores model hooks and busy flags, allowing a later retry', async () => {
    let attempts = 0;
    const model = await loadModel({ settings: { useCustomModel: true, customModel: 'scan-model' }, raw: async () => {
        if (++attempts === 1) throw new Error('API unavailable');
        return '{}';
    } });
    await assert.rejects(model.api.executeMessageScanPrompt('tracker', 'selected'), /API unavailable/);
    assert.equal(model.window.fetch, model.originalFetch);
    assert.equal(model.jquery.ajax, model.originalAjax);
    assert.equal(model.window.RPGBridge.isQuietUpdating, false);
    assert.equal(model.context.rpgTracker_isQuietUpdating, false);
    assert.equal(await model.api.executeMessageScanPrompt('tracker', 'selected'), '{}');
});

test('missing API and another active tracker request fail before changing runtime state', async () => {
    const missing = await loadModel({ missingRaw: true });
    await assert.rejects(missing.api.executeMessageScanPrompt('tracker', 'selected'), /does not provide/);
    assert.equal(missing.window.RPGBridge.isQuietUpdating, false);
    const busy = await loadModel();
    busy.window.RPGBridge.isQuietUpdating = true;
    await assert.rejects(busy.api.executeMessageScanPrompt('tracker', 'selected'), /already running/);
    assert.equal(busy.window.RPGBridge.isQuietUpdating, true);
    assert.equal(busy.rawCalls.length, 0);
});

test('existing quiet generation retains its positional call and prompt cleanup behavior', async () => {
    const model = await loadModel();
    assert.equal(await model.api.executeQuietPromptWithModelOverride('tracker', 'quiet instruction', null, true, true), 'quiet-result');
    assert.deepEqual(model.quietCalls, [['quiet instruction', true, false, 'quiet']]);
    assert(model.prompts.some(args => args[0] === 'tracker_def' && args[1] === ''));
    assert.equal(model.rawCalls.length, 0);
});

test('older hosts serve structured batches through generateRaw with the requested response budget', async () => {
    const model = await loadModel();
    await model.api.executeFieldDefinitionPrompt('tracker', 'batch', 1280, true);
    await model.api.executeFieldDefinitionPrompt('tracker', 'single');
    assert.equal(model.rawCalls[0].responseLength, 1280);
    assert.equal(model.rawCalls[1].responseLength, undefined);
    assert.equal(model.rawCalls[0].trimNames, false);
    assert.equal(model.prompts.length, 0);
});

test('batch and individual guides read the provider text before ST cleans chat output', async () => {
    const text = '[{"key":"profile_Name","guideline":"Track the displayed name."}]';
    const calls = [];
    const model = await loadModel({
        raw: () => text.slice(0, -1), // Simulate a chat stop string trimming the closing bracket.
        host: {
            mainApi: 'openai',
            async generateRawData(params) {
                calls.push(params);
                assert.equal(model.window.RPGBridge.isQuietUpdating, true);
                await model.window.fetch('/api/backends/chat-completions/generate', {
                    body: JSON.stringify({ model: 'default', messages: [] }),
                });
                return { choices: [{ message: { content: text } }] };
            },
            extractMessageFromData(data, api) {
                assert.equal(api, 'openai');
                return data.choices[0].message.content;
            },
        },
        settings: { useCustomModel: true, customModel: 'guide-model' },
    });

    assert.equal(await model.api.executeFieldDefinitionPrompt('tracker', 'batch', 1280, true), text);
    assert.equal(calls[0].api, 'openai');
    assert.equal(calls[0].responseLength, 1280);
    assert.equal(calls[0].prompt, 'batch');
    assert.equal(JSON.parse(model.requests[0][1].body).model, 'guide-model');
    assert.equal(model.window.fetch, model.originalFetch);
    assert.equal(await model.api.executeFieldDefinitionPrompt('tracker', 'plain'), text);
    assert.equal(await model.api.executeMessageScanPrompt('tracker', 'scan'), text.slice(0, -1));
    assert.equal(calls.length, 2);
    assert.equal(model.rawCalls.length, 1);
});

test('explicit guideline model uses a request-local chat payload with the active settings and leaves other requests alone', async () => {
    for (const useCustomModel of [false, true]) {
        const payloads = [];
        const connection = { custom_url: 'https://example.test/connection', chat_completion_source: 'custom' };
        const model = await loadModel({
            host: {
                mainApi: 'openai', chatCompletionSettings: connection,
                ChatCompletionService: {
                    presetToGeneratePayload(preset, _, request) {
                        assert.equal(model.window.fetch, model.originalFetch);
                        assert.equal(model.jquery.ajax, model.originalAjax);
                        return { ...connection, ...preset, ...request };
                    },
                    async sendRequest(data, extract, signal) {
                        assert.equal(extract, false);
                        assert.equal(signal.aborted, false);
                        assert.equal(model.window.RPGBridge.isQuietUpdating, true);
                        await model.window.fetch('/unrelated', { body: JSON.stringify({ model: 'another-extension' }) });
                        payloads.push(data);
                        return { content: 'A guide.', reasoning: 'Hidden.' };
                    },
                },
            },
            settings: { useCustomModel, customModel: 'general-tracker' },
        });
        assert.equal(await model.api.executeFieldDefinitionPrompt('tracker', 'a field', 1280, true, ' other-model '), 'A guide.');
        assert.equal(await model.api.executeFieldDefinitionPrompt('tracker', 'one', undefined, false, 'other-model'), 'A guide.');
        assert.equal(payloads[0].model, 'other-model');
        assert.equal(payloads[0].openai_max_tokens, 1280);
        assert.equal(payloads[0].custom_url, connection.custom_url);
        assert.equal(payloads[0].messages.length, 1);
        assert.equal(payloads[0].messages[0].role, 'user');
        assert.equal(payloads[0].messages[0].content, 'a field');
        assert.equal(payloads[1].openai_max_tokens, undefined, 'single request inherits host token budget');
        assert.equal(model.rawCalls.length, 0);
        assert.equal(JSON.parse(model.requests[0][1].body).model, 'another-extension');
        assert.equal(model.window.RPGBridge.latestSettings.customModel, 'general-tracker');
        assert.equal(model.window.RPGBridge.isQuietUpdating, false);
    }
});

test('text-completion guideline model uses native prompt formatting, server settings and output length', async () => {
    const payloads = [];
    const model = await loadModel({ host: {
        mainApi: 'textgenerationwebui', textCompletionSettings: { type: 'ollama' },
        TextCompletionService: {
            presetToGeneratePayload(preset, _, request) { return { ...request, max_tokens: preset.genamt }; },
            sendRequest(data) {
                payloads.push(data);
                return { content: 'An editable guide.' };
            },
        },
    } });
    for (const budget of [1280, undefined]) {
        assert.equal(await model.api.executeFieldDefinitionPrompt('t', 'field only', budget, !!budget, 'guides'), 'An editable guide.');
    }
    assert.equal(payloads[0].prompt, 'formatted for textgenerationwebui: field only');
    assert.equal(payloads[0].model, 'guides');
    assert.equal(payloads[0].max_tokens, 1280);
    assert.equal(payloads[1].max_tokens, 456);
});

test('explicit model selection honours host stop and restores pending state after failure', async () => {
    const { EventEmitter } = require('node:events');
    const events = new EventEmitter();
    const host = {
        eventSource: events, eventTypes: { GENERATION_STOPPED: 'stop' }, mainApi: 'openai',
        ChatCompletionService: {
            presetToGeneratePayload: (_, __, request) => request,
            async sendRequest(_, __, signal) {
                events.emit('stop');
                signal.throwIfAborted();
            },
        },
    };
    const model = await loadModel({ host });
    await assert.rejects(model.api.executeFieldDefinitionPrompt('t', 'p', undefined, false, 'chosen'), { name: 'AbortError' });
    assert.equal(events.listenerCount('stop'), 0);
    assert.equal(model.window.RPGBridge.isQuietUpdating, false);
    assert.equal(model.window.fetch, model.originalFetch);
});

test('unavailable per-request model API and fixed-model connections keep the default usable', async () => {
    const service = { presetToGeneratePayload() {}, sendRequest() { assert.fail('not supported'); } };
    for (const host of [
        { mainApi: 'openai' },
        { mainApi: 'novel' },
        { mainApi: 'openai', chatCompletionSettings: { chat_completion_source: 'azure_openai' }, ChatCompletionService: service },
        ...['koboldcpp', 'huggingface'].map(type => ({
            mainApi: 'textgenerationwebui', textCompletionSettings: { type }, TextCompletionService: service,
        })),
    ]) {
        const model = await loadModel({ host });
        await assert.rejects(model.api.executeFieldDefinitionPrompt('t', 'p', 1280, true, 'm'), { code: 'FIELD_MODEL_UNAVAILABLE' });
        assert.equal(model.rawCalls.length, 0);
        assert.equal(await model.api.executeFieldDefinitionPrompt('t', 'p', 1280, true, ' '), '{}');
        assert.equal(model.window.RPGBridge.isQuietUpdating, false);
    }
});

test('OpenRouter can choose a guide model without a context service, inheriting account routing on the authenticated ST route', async () => {
    const settings = {
        chat_completion_source: 'openrouter', openrouter_model: 'router/chat', openai_max_tokens: 6144,
        openrouter_providers: ['A'], openrouter_allow_fallbacks: false, openrouter_middleout: true,
    };
    const model = await loadModel({
        host: { getRequestHeaders: () => ({ 'X-CSRF-Token': 'fixture' }) },
        script: { main_api: 'openai' },
        chatApi: { oai_settings: settings },
        document: { getElementById: () => null },
        settings: { useCustomModel: true, customModel: 'router/tracker' },
        response: { ok: true, json: async () => ({ choices: [{ message: { content: 'Describe visible traits.' } }] }) },
    });
    assert.equal(model.api.getAvailableModels().canSelectFieldModel, true);
    assert.equal(model.api.getAvailableModels().connectionKey, 'openai/openrouter');
    assert.equal(await model.api.executeFieldDefinitionPrompt('tracker', 'a guide', undefined, false), 'Describe visible traits.');
    assert.equal(await model.api.executeFieldDefinitionPrompt('tracker', 'a batch', undefined, true, 'router/guides'), 'Describe visible traits.');
    model.window.RPGBridge.latestSettings.useCustomModel = false;
    await model.api.executeFieldDefinitionPrompt('tracker', 'default', undefined, false);
    for (const [i, [url, options]] of model.requests.entries()) {
        assert.equal(url, '/api/backends/chat-completions/generate');
        assert.equal(options.headers['X-CSRF-Token'], 'fixture');
        const payload = JSON.parse(options.body);
        assert.equal(payload.model, ['router/tracker', 'router/guides', 'router/chat'][i]);
        assert.equal(payload.chat_completion_source, 'openrouter');
        assert.equal(payload.max_tokens, 6144);
        assert.equal(payload.allow_fallbacks, false);
        assert.deepEqual(payload.provider, ['A']);
        assert.equal(payload.middleout, true);
        assert.deepEqual(payload.messages, [{ role:'user', content:['a guide','a batch','default'][i] }]);
    }
    assert.equal(settings.openrouter_model, 'router/chat');
    assert.equal(model.window.fetch, model.originalFetch);
    assert.equal(model.rawCalls.length, 0);
});

test('OpenRouter uses ST model-specific parameters when its low-level builder is available on a compatible host', async () => {
    const connection = { chat_completion_source: 'openrouter', openai_max_tokens: 4096 };
    const model = await loadModel({
        host: { mainApi: 'openai', getRequestHeaders: () => ({}), chatCompletionSettings: connection },
        chatApi: { createGenerationParameters(settings, target, mode, messages) {
            assert.equal(mode, 'quiet');
            assert.equal(target, 'vendor/target');
            return { generate_data: { model: target, messages, native_options: true, max_tokens: settings.openai_max_tokens } };
        }},
        response: {ok:true, json:async () => ({ choices:[{message:{content:'Use the final answer.', reasoning:'Hidden.'}}] })},
    });
    assert.equal(await model.api.executeFieldDefinitionPrompt('tracker', 'request', undefined, false, 'vendor/target'), 'Use the final answer.');
    assert.equal(JSON.parse(model.requests[0][1].body).native_options, true);
    assert.equal(JSON.parse(model.requests[0][1].body).max_tokens, 4096);
    assert.equal(model.window.RPGBridge.isQuietUpdating, false);
});

test('HTTP failures from the OpenRouter fallback preserve status and never change the chat model', async () => {
    const model = await loadModel({
        document: {getElementById: id => ({value: {main_api:'openai', chat_completion_source:'openrouter'}[id] || ''})},
        host: {getRequestHeaders: () => ({})},
        response: {ok:false, status:429},
    });
    await assert.rejects(model.api.executeFieldDefinitionPrompt('t', 'p', undefined, false, 'new'), /HTTP 429/);
    assert.equal(model.requests.length, 1);
    assert.equal(model.window.RPGBridge.isQuietUpdating, false);
    assert.equal(model.window.fetch, model.originalFetch);
    assert.equal(model.rawCalls.length, 0);
});

test('OpenRouter website default uses ST default generation instead of treating its placeholder as a model ID', async () => {
    const model = await loadModel({
        host: {
            mainApi: 'openai', getRequestHeaders: () => ({}),
            getChatCompletionModel: () => null,
            chatCompletionSettings: { chat_completion_source: 'openrouter', openrouter_model: 'OR_Website' },
        },
        raw: () => 'Use the configured website default.',
    });
    assert.equal(await model.api.executeFieldDefinitionPrompt('t', 'p'), 'Use the configured website default.');
    assert.equal(model.rawCalls.length, 1);
    assert.equal(model.requests.length, 0);
});

test('OpenRouter website default saved as an override in 1.5.2 sends a null model', async () => {
    const payloads = [];
    const model = await loadModel({
        settings: { useCustomModel: true, customModel: 'OR_Website' },
        host: {
            mainApi: 'openai',
            chatCompletionSettings: { chat_completion_source: 'openrouter', openrouter_model: 'chat-model' },
            ChatCompletionService: {
                presetToGeneratePayload: (_, __, request) => request,
                sendRequest(payload) {
                    payloads.push(payload);
                    return { choices: [{ message: { content: 'A guide.' } }] };
                },
            },
        },
    });
    for (const id of [undefined, 'OR_Website']) {
        await model.api.executeFieldDefinitionPrompt('t', 'p', undefined, true, id);
    }
    assert.deepEqual(payloads.map(payload => payload.model), [null, null]);
});
