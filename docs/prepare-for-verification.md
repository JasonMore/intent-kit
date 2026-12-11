# Prepare an implementation for verification

## Intent

Make the intended implementation available in a form and environment a verifier can actually use. Preparation is a capability distinct from verification: a working preview enables a review but is not evidence that the reviewer accepted the behavior. It is also distinct from authorization to release or merge.

## Decisions

Select a preparation method appropriate to the implementation, verifier, access needs and verification scope. It may produce a deployed preview, a local build, a test environment, an installable artifact or another usable form; no implementation technology, host or verification environment is required by the framework. Identify the source revision and prepared artifacts, access and lifetime, dependencies, relevant differences from the target environment, and how the verifier can reach and exercise them. Protect sensitive data and avoid implying that sample data is live. Make failures, unavailable access and uncertainty visible. Reprepare or identify a stale artifact when the relevant implementation changes.

Preparation can be manual initially. Record what was actually prepared and observed, with provenance and scope; do not infer human review from a deployment or a technical check. Human verification and any decision to merge remain pending until explicitly supplied. A successful availability check establishes only what it checked.

## First application

The [room browsing experiment](room-browsing-experiment.md) records the initial PR preview, its revision, and its limitations. That implementation uses an owner-accessible Cloud HTTP preview for this review. It is an example of the capability, not a framework hosting requirement or an automated preview service.
