# Suggest All and server preset overwrite, 1.5.2

Base release `a48514e`. On SillyTavern 1.19.0, a simulated provider that wrote
valid individual guides but answered batch prompts in prose stopped after two
of 71 guides in 1.5.1. Rehydrating the same chat during generation did not
invalidate the draft. The original provider response is unknown.

Recover using the working individual Suggest path when the provider cannot
return keyed batches. Keep validated guides available in the open editor.
Use the current draft as the source for an explicit server preset overwrite
in Field Definitions and Character List, with the selected preset ID as target.

The mobile browser verified all 71 guides in one run, resume from 55/71, and
placing four completed guides in the draft after an interruption. Native
SillyTavern account storage confirmed both preset overwrite flows. The full
suite passed 169 tests at this checkpoint.

The follow-up report shows two guides recovered per retry in a 97-field run.
Add a model picker to Field Definitions for individual, bulk and resumed
requests. Default to the tracker configuration and keep accepted guides when
switching the model before a retry. Verify the outgoing model and the host
chat settings before publishing the updated bundle.
