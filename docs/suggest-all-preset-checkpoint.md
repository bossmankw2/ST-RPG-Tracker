# Suggest All and server preset overwrite, 1.5.2

Base release `a48514e`. On SillyTavern 1.19.0, a simulated provider that wrote
valid individual guides but answered batch prompts in prose stopped after two
of 71 guides in 1.5.1. Rehydrating the same chat during generation did not
invalidate the draft. The original provider response is unknown.

Recover using the working individual Suggest path when the provider cannot
return keyed batches. Keep validated guides available in the open editor.
Use the current draft as the source for an explicit server preset overwrite
in Field Definitions and Character List, with the selected preset ID as target.

Validate the 71-field run, interruption and retry, draft edits, and replacing
a selected preset without first loading it. Build the tracked bundle, test,
and verify the release commit on remote main.
