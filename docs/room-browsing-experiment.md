# Room browsing: first experiment

## Intent and boundary

The [reference application](../examples/room-reservations/AGENTS.md) lets people view rooms and illustrative availability. The framework supplies the root agent protocol and linked understanding; it does not run the application or enforce its description. The first slice deliberately excludes booking and persistence. A dependency-free Node server and browser were chosen because static examples are sufficient to exercise browsing without implying a real reservation system.

## Framework observations

Following the root entry point to bootstrap and domain documents provided enough context to choose a small slice. The application entry point links back to that context and records its own decisions. This is an observation by the implementing agent, not the planned independent new-agent experiment. The exercise exposed a practical need to distinguish example schedules from real availability and to associate review evidence with a revision and scope. The root protocol now explicitly asks contributors to label synthetic data and identify pending review without recording acceptance. Ordinary links and prose were sufficient here; cross-repository reference resolution, automated discovery, synchronization and semantic conflict detection remain untested. No parser or automated framework capability was added.

## Verification and evidence

On December 11, 2026, the implementing agent ran `npm test` under Node 24: the HTTP smoke test passed. A headless Chromium check at 1200px and 375px observed three room cards, the example-data notice, a selectable date, availability text and no horizontal overflow. The PR identifies the reviewed revision; these observations apply to this initial change and do not establish correctness of later changes. The HTTP smoke test exercises the server and asset delivery, not the visual display or correctness of every schedule. Human review of the interface and decisions is requested, not yet performed. A review of the PR can supply evidence for the revision and scope actually reviewed; it must not be assumed in advance. No claim is made about real availability, booking safety, accessibility conformance, or cross-browser behavior.

## Preparing for human verification

The reviewer reported that local execution is not available on a phone. This exposed [preparation for verification](prepare-for-verification.md) as a framework capability separate from verification. For PR #1 the existing Node application is served on port 3000 through the Cloud environment's authenticated, owner-only HTTP preview. The application files served are from commit `8674ac5e8d170e2cb753518348d80a636a68a9e5`; later documentation-only changes do not change these files. The PR carries the link and identifies the revision. The server response and the served JavaScript's hash were checked against the checkout.

This is a manually prepared, temporary preview dependent on the Cloud environment and its running process. It may stop when the environment stops, is not automatically updated on PR changes, and is accessible only to the environment owner using the authenticated preview. If application files change, prepare and identify a new preview; do not treat this link as proof of a later revision. It is not a production deployment and exposes only synthetic schedules. A private Site was registered as an alternative, but its required source-packaging helper was unavailable, so it was not deployed. Human verification remains pending.
