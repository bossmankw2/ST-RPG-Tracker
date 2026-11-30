const test = require('node:test');
const assert = require('node:assert/strict');
const { loadEsm } = require('./helpers/load-esm.cjs');

const loaded = loadEsm('src/core/FieldDefinitionSuggestion.js');
const field = { category: 'profile', id: 'Appearance', name: 'Appearance', definition: '' };
const deferred = () => {
    let resolve;
    let reject;
    const promise = new Promise((yes, no) => { resolve = yes; reject = no; });
    return { promise, resolve, reject };
};

function inputOf(prompt) {
    return JSON.parse(prompt.slice(prompt.indexOf('Input JSON:\n') + 'Input JSON:\n'.length));
}

async function setup() {
    const { createFieldDefinitionSuggester } = await loaded;
    const state = {
        context: { chatId: 'chat-a', characterId: 1, groupId: null, chat: [{ mes: 'PRIVATE_CHAT_SENTINEL' }] },
        bridge: { latestSettings: { enabled: true }, currentTrackerData: { privateData: 'PRIVATE_TRACKER_SENTINEL' } },
        generating: false, calls: [], budgets: [], structured: [], output: 'Describe visible physical traits and distinguishing features concisely.',
    };
    const api = createFieldDefinitionSuggester({
        getContext: () => state.context,
        getBridge: () => state.bridge,
        isGenerating: () => state.generating,
        generate: async (prompt, responseLength, structured = false) => {
            state.calls.push(prompt);
            state.structured.push(structured);
            state.budgets.push(responseLength);
            return typeof state.output === 'function' ? state.output(prompt) : state.output;
        },
    });
    return { api, state };
}

test('guideline prompt uses selected field metadata and existing draft, never arbitrary supplied data', async () => {
    const { buildFieldDefinitionPrompt } = await loaded;
    const prompt = buildFieldDefinitionPrompt({ ...field, definition: 'Jelaskan ciri fisik.',
        min: 0, max: 100, value: 'SECRET_VALUE', characters: ['SECRET_CHARACTER'], chat: ['SECRET_CHAT'] });
    assert.deepEqual(inputOf(prompt), { category: 'profile', name: 'Appearance', current_guideline: 'Jelaskan ciri fisik.' });
    assert(!prompt.includes('SECRET'));
    assert.match(prompt, /preserving its intended meaning and language/);
    assert.match(prompt, /otherwise write in English/);
    assert.match(prompt, /one or two short sentences, at most 50 words/);
    assert.match(prompt, /not the field's current value/);
});

test('numeric fields include only supplied valid type and limits, and unsupported fields fail before generation', async () => {
    const { buildFieldDefinitionPrompt } = await loaded;
    assert.deepEqual(inputOf(buildFieldDefinitionPrompt({ category: 'status', id: 'Mana', type: 'consumable', min: 0, max: 60 })),
        { category: 'status', name: 'Mana', type: 'consumable', min: 0, max: 60 });
    assert.deepEqual(inputOf(buildFieldDefinitionPrompt({ category: 'relation', name: 'Trust', min: -100, max: 100 })),
        { category: 'relation', name: 'Trust', min: -100, max: 100 });
    assert.deepEqual(inputOf(buildFieldDefinitionPrompt({ category: 'status', name: 'Unknown', type: 'unsupported', min: NaN, max: Infinity })),
        { category: 'status', name: 'Unknown' });
    const { api, state } = await setup();
    await assert.rejects(api.suggestFieldDefinition({ category: 'inventory', name: 'Bag' }), /Choose a named/);
    await assert.rejects(api.suggestFieldDefinition({ category: 'profile', name: ' ' }), /Choose a named/);
    assert.equal(state.calls.length, 0);
    assert.equal(api.isFieldDefinitionSuggesting(), false);
});

test('plain suggestion normalization removes harmless wrappers and never silently truncates long responses', async () => {
    const { normalizeFieldDefinitionSuggestion: normalize } = await loaded;
    assert.equal(normalize('  Describe physical traits.\nKeep it brief.  '), 'Describe physical traits. Keep it brief.');
    assert.equal(normalize('<think>Private reasoning.</think>\n"Describe physical traits."'), 'Describe physical traits.');
    assert.equal(normalize('```text\nDescribe physical traits.\n```'), 'Describe physical traits.');
    for (const output of ['', '   ', null, {}, '{"suggestion":"Text"}', '<think>unfinished', '<p>Text</p>', '- One\n- Two']) {
        assert.throws(() => normalize(output), /did not return/);
    }
    assert.throws(() => normalize('a'.repeat(601)), /too long/);
    assert.throws(() => normalize('word '.repeat(81)), /too long/);
});

test('request returns an editable string without reading story content or changing tracker, field or context', async () => {
    const { api, state } = await setup();
    const before = JSON.stringify({ context: state.context, bridge: state.bridge, field });
    assert.equal(await api.suggestFieldDefinition(field), state.output);
    assert.equal(state.calls.length, 1);
    assert(!state.calls[0].includes('PRIVATE_CHAT_SENTINEL'));
    assert(!state.calls[0].includes('PRIVATE_TRACKER_SENTINEL'));
    assert.equal(JSON.stringify({ context: state.context, bridge: state.bridge, field }), before);
    assert.equal(api.isFieldDefinitionSuggesting(), false);
});

test('a pending suggestion prevents duplicate requests and becomes retryable after completion', async () => {
    const { api, state } = await setup();
    const pending = deferred();
    state.output = () => pending.promise;
    const result = api.suggestFieldDefinition(field);
    assert.equal(api.isFieldDefinitionSuggesting(), true);
    await assert.rejects(api.suggestFieldDefinition(field), /Wait for the current generation/);
    assert.equal(state.calls.length, 1);
    pending.resolve('Describe physical traits.');
    assert.equal(await result, 'Describe physical traits.');
    assert.equal(api.isFieldDefinitionSuggesting(), false);
    state.output = 'Describe distinguishing features.';
    assert.equal(await api.suggestFieldDefinition(field), state.output);
});

test('host generation, tracker updates, scans and disabled tracker prevent a suggestion request', async () => {
    for (const mode of ['host', 'quiet', 'scan', 'disabled']) {
        const { api, state } = await setup();
        if (mode === 'host') state.generating = true;
        if (mode === 'quiet') state.bridge.isQuietUpdating = true;
        if (mode === 'scan') state.bridge.isMessageScanBusy = () => true;
        if (mode === 'disabled') state.bridge.latestSettings.enabled = false;
        await assert.rejects(api.suggestFieldDefinition(field), /Wait for|Enable RPG Tracker/);
        assert.equal(state.calls.length, 0);
        assert.equal(api.isFieldDefinitionSuggesting(), false);
    }
});

test('failed provider and malformed responses release busy state and leave existing data untouched', async () => {
    const { api, state } = await setup();
    const before = JSON.stringify(state.bridge);
    state.output = () => { throw new Error('Provider offline'); };
    await assert.rejects(api.suggestFieldDefinition(field), /Provider offline/);
    assert.equal(api.isFieldDefinitionSuggesting(), false);
    state.output = '';
    await assert.rejects(api.suggestFieldDefinition(field), /did not return/);
    assert.equal(api.isFieldDefinitionSuggesting(), false);
    assert.equal(JSON.stringify(state.bridge), before);
    state.output = 'Describe physical traits.';
    assert.equal(await api.suggestFieldDefinition(field), state.output);
});

test('a result from another chat or a disabled tracker is rejected rather than applied', async () => {
    for (const change of ['chat', 'chat-reference', 'disabled']) {
        const { api, state } = await setup();
        const pending = deferred();
        state.output = () => pending.promise;
        const result = api.suggestFieldDefinition(field);
        if (change === 'chat') state.context = { ...state.context, chatId: 'chat-b' };
        if (change === 'chat-reference') state.context = { ...state.context, chat: [] };
        if (change === 'disabled') state.bridge.latestSettings.enabled = false;
        pending.resolve('Describe physical traits.');
        await assert.rejects(result, /chat changed or RPG Tracker was disabled/);
        assert.equal(api.isFieldDefinitionSuggesting(), false);
        assert.deepEqual(state.bridge.currentTrackerData, { privateData: 'PRIVATE_TRACKER_SENTINEL' });
    }
});

const fields = count => Array.from({ length: count }, (_, i) => ({
    ...field, id: String(i), name: `Custom ${i}`, definition: i === 0 ? 'Jelaskan ciri fisik.' : '',
    value: 'PRIVATE_FIELD_SENTINEL',
}));
const rowsFor = prompt => inputOf(prompt).map(item => ({ key: item.key, guideline: `Describe ${item.name}.` }));

test('bulk suggestions send bounded metadata-only batches and map reordered replies by exact key', async () => {
    const { api, state } = await setup();
    const selection = fields(18);
    selection[8] = { category: 'status', id: 'HP', type: 'consumable', name: 'Health', min: 0, max: 100 };
    state.output = prompt => '<think>reasoning</think>\n```json\n' + JSON.stringify(rowsFor(prompt).reverse()) + '\n```';
    const result = await api.suggestFieldDefinitions(selection);
    assert.deepEqual(state.calls.map(prompt => inputOf(prompt).length), [8, 8, 2]);
    assert.deepEqual(state.budgets, [1280, 1280, 512]);
    assert.deepEqual(inputOf(state.calls[1])[0], { key: 'status_HP', category: 'status', name: 'Health',
        type: 'consumable', min: 0, max: 100 });
    assert.equal(inputOf(state.calls[0])[0].current_guideline, selection[0].definition);
    for (const prompt of state.calls) assert(!prompt.includes('SENTINEL'));
    for (const f of selection) assert.equal(result[`${f.category}_${f.id}`], `Describe ${f.name}.`);
});

test('malformed input fails before any provider call', async () => {
    const { api, state } = await setup();
    for (const bad of [[field, field], [field, { category: 'profile', name: 'Missing ID' }]]) {
        await assert.rejects(api.suggestFieldDefinitions(bad), /duplicate ID|needs an ID/);
    }
    assert.deepEqual(await api.suggestFieldDefinitions([]), {});
    assert.equal(state.calls.length, 0);
});

test('bulk operation blocks other requests, stops on stale chat/draft, and releases its lock after failure', async () => {
    for (const mode of ['context', 'tracker', 'editor']) {
        const { api, state } = await setup();
        let valid = true;
        const first = deferred();
        state.output = () => first.promise;
        const pending = api.suggestFieldDefinitions(fields(9), { isCurrent: () => valid });
        assert.equal(api.isFieldDefinitionSuggesting(), true);
        await assert.rejects(api.suggestFieldDefinition(field), /Wait/);
        await assert.rejects(api.suggestFieldDefinitions([field]), /Wait/);
        if (mode === 'context') state.context = { ...state.context, chat: [] };
        if (mode === 'tracker') state.bridge.latestSettings.enabled = false;
        if (mode === 'editor') valid = false;
        first.resolve(JSON.stringify(rowsFor(state.calls[0])));
        await assert.rejects(pending, /chat changed|draft changed/);
        assert.equal(state.calls.length, 1);
        assert.equal(api.isFieldDefinitionSuggesting(), false);
    }
});

test('a later batch failure keeps inputs intact and allows a successful retry', async () => {
    const { api, state } = await setup();
    const selection = fields(11);
    const original = structuredClone(selection);
    state.output = prompt => {
        if (state.calls.length === 2) throw new Error('Provider offline');
        return JSON.stringify(rowsFor(prompt));
    };
    await assert.rejects(api.suggestFieldDefinitions(selection), /Provider offline/);
    assert.deepEqual(selection, original);
    assert.equal(api.isFieldDefinitionSuggesting(), false);
    const result = await api.suggestFieldDefinitions(selection);
    assert.equal(Object.keys(result).length, 11);
});

test('71 fields complete across partial, wrapped and keyed responses without requesting a completed field again', async () => {
    const { api, state } = await setup();
    const selection = fields(71);
    const checkpoints = {};
    const requests = [];
    state.output = prompt => {
        const group = inputOf(prompt);
        if (!Array.isArray(group)) {
            requests.push([group.name]);
            return 'A corrected short guide.';
        }
        requests.push(group.map(f => f.name));
        const rows = rowsFor(prompt);
        if (state.calls.length === 8) {
            rows.shift();
            return 'Here are the requested guidelines:\n```json\n' + JSON.stringify({ guidelines: rows }) + '\n```';
        }
        if (state.calls.length % 2) {
            return JSON.stringify(rows.reverse().map(row => ({ ...row, confidence: 0.8 })));
        }
        return JSON.stringify(Object.fromEntries(rows.map(row => [row.key, row.guideline])));
    };
    const result = await api.suggestFieldDefinitions(selection, { onProgress: chunk => {
        for (const key of Object.keys(chunk)) assert(!Object.hasOwn(checkpoints, key), 'each accepted guide published once');
        Object.assign(checkpoints, chunk);
    } });
    assert.deepEqual(result, checkpoints);
    assert.equal(Object.keys(result).length, 71);
    for (const f of selection) {
        const expected = f.id === '56' ? 'A corrected short guide.' : `Describe ${f.name}.`;
        assert.equal(result[`profile_${f.id}`], expected);
        assert.equal(requests.flat().filter(name => name === f.name).length, f.id === '56' ? 2 : 1);
    }
    assert.deepEqual(state.structured, [true, true, true, true, true, true, true, true, false, true]);
});

test('duplicate, missing and invalid rows are retried by key and foreign keys never enter checkpoints', async () => {
    const { api, state } = await setup();
    const chunks = [];
    state.output = prompt => {
        if (!Array.isArray(inputOf(prompt))) return `Describe ${inputOf(prompt).name}.`;
        const rows = rowsFor(prompt);
        if (state.calls.length === 1) {
            return JSON.stringify([rows[2], { ...rows[1], guideline: '- invalid list' }, rows[3],
                { ...rows[3], guideline: 'Ambiguous duplicate.' }, { key: 'profile_5', guideline: 'Other batch.' }]);
        }
        return JSON.stringify(rows.reverse());
    };
    const result = await api.suggestFieldDefinitions(fields(4), { onProgress: guides => chunks.push(guides) });
    assert.deepEqual(chunks[0], { profile_2: 'Describe Custom 2.' });
    assert.deepEqual(inputOf(state.calls[1]).map(f => f.key), ['profile_0', 'profile_1']);
    assert.deepEqual(Object.keys(result).sort(), ['profile_0','profile_1','profile_2','profile_3']);
    assert.equal(result.profile_3, 'Describe Custom 3.');
});

test('ambiguous documents, truncation and repeated JSON members are never assigned on position', async () => {
    const { api, state } = await setup();
    for (const bad of [
        '[{"key":"profile_0","guideline":"Wrong."},',
        '[{"key":"profile_0","key":"profile_1","guideline":"Ambiguous."}]',
        '{"profile_0":"First.","profile_\\u0030":"Ambiguous second."}',
        '[{"key":"profile_0","guideline":"First."}]\n[{"key":"profile_0","guideline":"Ambiguous."}]',
        '<think>[{"key":"profile_0","guideline":"Unfinished reasoning."}]',
    ]) {
        const checkpoints = [];
        state.calls.length = 0;
        state.output = prompt => Array.isArray(inputOf(prompt)) ? bad : 'Recovered from plain text.';
        const result = await api.suggestFieldDefinitions(fields(2), { onProgress: guides => checkpoints.push(guides) });
        assert.deepEqual(result, { profile_0: 'Recovered from plain text.', profile_1: 'Recovered from plain text.' });
        assert.equal(state.calls.length, 3);
        assert.equal(checkpoints.length, 2);
    }
});

test('a permanently incompatible response stops without an unbounded retry loop', async () => {
    const { api, state } = await setup();
    state.output = '[]';
    await assert.rejects(api.suggestFieldDefinitions(fields(71)), e =>
        e.code === 'INCOMPLETE_FIELD_GUIDES' && /Custom 0.*profile/.test(e.message));
    assert.equal(state.calls.length, 4, '8, 4, 2, and a final plain guide');
    state.output = 'Here are the guides: [{"key":"profile_foreign","guideline":"Other field."}]';
    const seen = [];
    await assert.rejects(api.suggestFieldDefinitions(fields(1), { onProgress: guides => seen.push(guides) }),
        { code: 'INCOMPLETE_FIELD_GUIDES' });
    assert.deepEqual(seen, []);
    assert.equal(api.isFieldDefinitionSuggesting(), false);
});

test('recovery requests are capped and a retry can resume from only unread fields after an outage', async () => {
    const { api, state } = await setup();
    const selection = fields(71);
    const checkpoints = {};
    const save = guides => Object.assign(checkpoints, guides);
    state.output = prompt => Array.isArray(inputOf(prompt)) ? '[]' : 'Recovered individually.';
    await assert.rejects(api.suggestFieldDefinitions(selection, { onProgress: save }), { code: 'INCOMPLETE_FIELD_GUIDES' });
    assert.equal(state.calls.length, 5, '1 initial batch and at most 4 recovery calls');
    assert.deepEqual(Object.keys(checkpoints), ['profile_0', 'profile_1']);

    const remaining = () => selection.filter(f => !Object.hasOwn(checkpoints, `profile_${f.id}`));
    state.calls.length = 0;
    state.output = prompt => {
        if (state.calls.length === 3) throw new Error('Quota exceeded');
        return JSON.stringify(rowsFor(prompt));
    };
    await assert.rejects(api.suggestFieldDefinitions(remaining(), { onProgress: save }), /Quota exceeded/);
    assert.equal(Object.keys(checkpoints).length, 18);
    assert.equal(state.calls.length, 3);
    const alreadyDone = new Set(Object.keys(checkpoints));
    state.calls.length = 0;
    state.output = prompt => JSON.stringify(rowsFor(prompt));
    await api.suggestFieldDefinitions(remaining(), { onProgress: save });
    assert.equal(Object.keys(checkpoints).length, 71);
    assert(state.calls.every(prompt => inputOf(prompt).every(f => !alreadyDone.has(f.key))));
});

test('stale recovery response cannot publish progress or start another request', async () => {
    const { api, state } = await setup();
    const waiting = deferred();
    const started = deferred();
    let current = true;
    const chunks = [];
    state.output = prompt => {
        if (state.calls.length === 1) return JSON.stringify(rowsFor(prompt).slice(0, 1));
        started.resolve();
        return waiting.promise;
    };
    const pending = api.suggestFieldDefinitions(fields(4), { isCurrent: () => current, onProgress: guides => chunks.push(guides) });
    await started.promise;
    current = false;
    waiting.resolve(JSON.stringify(rowsFor(state.calls.at(-1))));
    await assert.rejects(pending, /draft changed/);
    assert.equal(state.calls.length, 2);
    assert.deepEqual(chunks, [{ profile_0: 'Describe Custom 0.' }]);
});
