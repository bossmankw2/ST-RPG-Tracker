# Changelog

## 1.5.3 — 2026-12-04

- Fix the disabled OpenRouter suggestion model picker seen after a warm upgrade. The manifest now loads a versioned tracker entry and matching UI chunks.
- Route guide requests with the selected OpenRouter model and the active SillyTavern connection. Support hosts without a per-request model service, and respect the account’s configured response length for both batches and individual fields.
- Read final-answer content from OpenRouter replies, including typed text blocks. If a batch is empty or reaches its output limit, try one individual guide. When the individual request also fails, show the field and cause. Refusals and provider errors stop the run and retain its completed guides.

## 1.5.2 — 2026-12-04

- Fix **Suggest All** stopping every few guides when a model returns prose for batch requests. Keep valid keyed results and use individual **Suggest** requests for missing guides. If the model returns no usable keys, finish the run one field at a time.
- Choose a **Suggestion model** in Field Definitions for single guides, bulk generation and retries. The default follows the tracker configuration. Switching models for a retry keeps completed guides.
- After an interruption, **Retry remaining** continues from the last completed guide. **Use ready guides** puts the completed portion into the editable draft immediately.
- Overwrite a selected server preset using the current draft in **Field Definitions** or **Character List**. Confirm the target by name. Loading a preset remains a separate action.

## 1.5.1 — 2026-11-30

- Recover valid field guides from partial and wrapped AI replies using exact field keys. Request missing guides in smaller groups with a limited number of automatic retries.
- Show Suggest All progress. **Retry remaining** continues an interrupted run in the same open editor and reuses its validated guides. The completed set still goes into an editable draft.
- Use SillyTavern’s unformatted provider text for structured batches when available so chat display formatting can no longer strip valid JSON delimiters.

## 1.5.0 — 2026-11-24

- Reorder World Events with drag, touch or keyboard, or use **Sort by Time** to order comparable story starts. The chat stores the resulting sequence and includes it in recall. Ties retain their order and ambiguous timestamps stay in place.
- Preserve event identity on later updates when titles differ only by punctuation. Save editor changes to the selected swipe even if another swipe has identical text.
- Add **Suggest All** to Prompt Editor → Field Definitions. Fill empty guidelines or confirm regenerating all of them. Include relationship metrics recorded on either side.
- Generate up to eight guides per AI request. Apply the complete result to the editable draft after all batches succeed. Changing the draft or chat discards stale results. Save Changes applies the draft to the chat and Save to Server stores it as a preset.

## 1.4.0 — 2026-11-17

- Add optional in-story start/end dates and times to World Events. Edit them on
  each event, including partial timestamps and fictional calendars. Existing
  events stay undated unless timing is supplied; no device/server clock is used.
- Preserve an ongoing event's known start during AI updates and carry timestamps
  through tracker migration, prompts/recall, manual scans, snapshots and recaps.
- Add named **Save to Server** / **Load from Server** presets in Prompt Editor
  → Field Definitions. Reuse guideline text on the same SillyTavern account across
  chats and devices, whether the server runs on a PC or VPS.
- Keep preset saves separate from chat changes. Load only matching field keys into
  editable drafts, preview overwritten/skipped guides, and apply with Save Changes.
  Keep character values, field schemas and unrelated guidelines unchanged.
- Confirm preset overwrites/deletion, refresh the server library, detect stale
  records, verify writes, and preserve drafts on failures or late load responses.

## 1.3.1 — 2026-10-26

- Add **Suggest** beside Status, Profile and Relationship guidelines in Prompt Editor
  → Field Definitions. Generate a short guide through the configured AI connection/model.
- Place suggestions in the existing editable textbox as a draft. Save Changes applies
  the text; Cancel discards it. Keep guideline drafts separate when fields are renamed.
- Use only the selected field's metadata and current draft, without sending chat history
  or current character values. Keep output concise and preserve the draft on failures.
- Discard late suggestions after edits, import/clear, field or chat changes, and closing.
  Prevent overlapping AI requests and keep the controls usable on desktop and mobile.

## 1.3.0 — 2026-10-26

- Add **Scan / Update Tracker** beside the existing message actions on AI replies.
  It updates the current tracker from the selected reply's displayed swipe and can
  add new named characters with supplied stats, profile and other supported fields.
- Read explicit RPG_TRACKER JSON directly; extract narrative facts through an
  additional request using the configured SillyTavern connection/model.
- Preserve **Add/Edit Message Tracker**, manual snapshot contents, character IDs,
  and per-chat locks. Exclude manual snapshots and old recaps from scan input.
- Show accepted scan changes on the source reply while saving the updated current
  tracker at the current timeline position. Keep automatic deltas separate.
- Reject ambiguous character names and conflicting saved IDs before applying a scan.
- Keep scan deduplication intact when native or legacy manual snapshots are edited.
- Prevent concurrent/repeated scans, discard stale results after chat/swipe/source
  changes, validate model output, and verify saved scan data from the server.
- Preserve unrelated edits when a failed save is rolled back. Resolve identical-text
  swipes using the selected swipe ID when restoring history and displaying recaps.
- Align manifest, package and lockfile root versions at 1.3.0.

## Initial fork improvements — 2026-10-20

- Add drag sorting for Character List and Profile/Status fields, with touch and
  keyboard support, clearer Apply/Cancel actions and responsive editors.
- Store presets in the SillyTavern account on the server; migrate available legacy
  browser presets and retain browser copies as backups.
- Keep per-chat locks and protected values through swipe/regenerate, and report
  only accepted changes in recaps.
- Preserve stable character/field IDs and prevent a settings refresh from undoing
  pending editor changes.
- Add repeatable build commands and regression tests; rebuild the distributed bundle.
