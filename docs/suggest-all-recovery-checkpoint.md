# Suggest All recovery, 1.5.1

Base commit 2009618. Report on 2026-11-30: 71 empty fields, bulk generation
displays an incomplete/invalid guidelines error. The provider reply is unknown.
In 1.5.0 a partial batch discards progress from all earlier batches.

Keep the existing explicit draft save and stale-edit protections. Validate guides
by key and retain validated work in the open editor. Recover from malformed
responses with bounded smaller requests and retry only outstanding fields.
Structured batch text should bypass roleplay formatting on supported hosts.

Reproduced the 1.5.0 error by omitting one field in the ninth batch of a
71-field run. All 167 automated tests passed for 1.5.1, and the production
build generated the tracked bundle.

Five browser scenarios passed using SillyTavern 1.19.0 and simulated AI
responses. All 71 empty fields received their own guides despite missing or
malformed output. In Regenerate All, a connection failure after 56 of 72 guides
left 16 to retry. Save Changes persisted the completed draft when reopened.
Cancel, editing during generation, and switching chats preserved user data.
