function guideError(code, message, reasons) {
    const reason = reasons.find(value => typeof value === 'string'
        && /^(stop|end_turn|length|max_tokens|content_filter|safety|refusal|error|tool_calls)$/i.test(value));
    const detail = reason ? ` The provider reported finish_reason=${reason}.` : '';
    return Object.assign(new Error(message + detail), { code });
}

function finalText(content) {
    if (typeof content === 'string') return content.trim();
    if (!Array.isArray(content)) return '';
    // Some OpenRouter providers return typed blocks in message.content.
    // A reasoning block may also have a `text` property.
    return content.filter(part => !part?.thought && typeof part?.text === 'string'
        && (!part.type || part.type === 'text' || part.type === 'output_text'))
        .map(part => part.text).join('').trim();
}

/** Read only the final answer from an ST generation, before chat display filters run. */
export function readFieldGuideResponse(data, api, extractMessage) {
    const choice = data?.choices?.[0];
    const message = choice?.message;
    const reasons = [choice?.finish_reason, choice?.native_finish_reason, data?.stop_reason];
    if (message?.refusal || reasons.some(reason => /^(content_filter|safety|refusal)$/i.test(reason))
        || (Array.isArray(message?.content) && message.content.some(part => part?.type === 'refusal'))) {
        throw guideError('FIELD_GUIDE_BLOCKED', 'The provider declined this guide request. Review the selected fields before retrying.', reasons);
    }
    if (data?.error || choice?.error || reasons.includes('error')) {
        const status = Number(choice?.error?.code ?? data?.error?.code);
        const detail = Number.isInteger(status) && status >= 400 && status < 600 ? ` (HTTP ${status})` : '';
        throw guideError('FIELD_GUIDE_PROVIDER_ERROR', `The provider reported a generation error${detail}. Check the active connection in SillyTavern.`, reasons);
    }
    if (reasons.some(reason => /^(length|max_tokens)$/i.test(reason))) {
        throw guideError('FIELD_GUIDE_OUTPUT_LIMIT', 'The model reached its output limit before finishing. Increase the response length in SillyTavern or choose a different suggestion model.', reasons);
    }

    let text;
    if (typeof data === 'string') {
        text = data.trim();
    } else if (choice || api === 'openai') {
        text = finalText(message?.content) || finalText(choice?.text) || finalText(data?.content)
            || finalText(data?.text) || finalText(data?.message?.content) || finalText(data?.responseContent?.parts);
    } else {
        text = (data && finalText(extractMessage?.(data, api))) || finalText(data?.content);
    }
    const hasThinkingTag = /^<(think|analysis)\b/i.test(text);
    if (hasThinkingTag) {
        // A cut-off reasoning block also contains no final answer.
        text = text.replace(/^(?:<(think|analysis)\b[^>]*>[\s\S]*?(?:<\/\1\s*>|$)\s*)+/i, '').trim();
    }
    if (text) return text;
    const reasoningOnly = hasThinkingTag || message?.reasoning || message?.reasoning_content || message?.reasoning_details?.length;
    const cause = reasoningOnly ? 'The model returned reasoning without a final answer.' : 'The AI returned no guide text.';
    throw guideError('FIELD_GUIDE_EMPTY', `${cause} Check the response length or choose a different suggestion model.`, reasons);
}
