# Suggest All recovery, 1.5.1

Base commit 2009618. Report on 2026-11-30: 71 empty fields, bulk generation
displays an incomplete/invalid guidelines error. The provider reply is unknown.
In 1.5.0 a partial batch discards progress from all earlier batches.

Keep the existing explicit draft save and stale-edit protections. Validate guides
by key and retain validated work in the open editor. Recover from malformed
responses with bounded smaller requests and retry only outstanding fields.
Structured batch text should bypass roleplay formatting on supported hosts.

Validation pending: malformed/partial/provider failure, 71 fields, progress in
both fill modes, edit/turn/close safety, desktop/mobile, build and tracked bundle.
Repo source and local QA fixture only. Verify remote main after publishing.
