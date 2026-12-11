# Initialize System Understanding

## Intent

Enable an agent to establish access to an existing system and discover its relevant understanding before changing it.

## Contract

- Identify the intended system, authoritative repository or other sources, and applicable baseline revision.
- Distinguish an empty local workspace from an absent system. If the intended repository is known, obtain authorized access and initialize the workspace; otherwise request the missing reference or access.
- Discover the applicable entry points and follow their references. Report inaccessible sources and unresolved scope rather than inventing understanding or rebuilding an existing system.
- Refresh relevant accepted understanding before significant actions when the baseline may have changed. Reconcile local work with upstream changes without discarding uncommitted work or silently adopting unaccepted proposals.

## Verification

Record the baseline, discovered entry points, access limitations and unresolved decisions. A fresh session need not have prior conversation history, but must have access to relevant system artifacts.

## Origin

After PR #1 merged, a fresh agent reported an empty workspace when asked to evolve the room reservation application. Repository initialization was not established. This is evidence of a missing prerequisite, not proof of the cause of the empty workspace.

Status: proposed. No automatic checkout or synchronization mechanism is prescribed.
