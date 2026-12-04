# OpenRouter Field Definitions, 1.5.3

Base release `9a8b45a`. The user confirmed Chat Completion → OpenRouter.
The editor showed a disabled model picker and zero completed guides out of 97.
The screenshot does not include the provider response.

On the reported SillyTavern 1.19.0 release (`06bde939f`), mobile Chromium
reproduced the screenshot with the 1.5.2 UI and cached 1.5.1 native code.
The user confirmed GPT 6.2 Sol Pro generated guides on their account. The
original Gemini finish reason is unknown.

An ordinary reload into 1.5.3 loaded matching assets and enabled the OpenRouter
picker. A controlled provider run filled 97 fields, used the selected model
and configured 8192-token limit, and persisted the result after Save Changes.
Browser checks covered missing request helpers, the website default, and
separate model selection for normal chat. Simulated reasoning-only, truncated,
and filtered responses surfaced the provider finish reason in the editor.

The production build and 182 automated tests passed. Integration checks also
covered a renamed per-user installation, scan, chat persistence and rollback.
