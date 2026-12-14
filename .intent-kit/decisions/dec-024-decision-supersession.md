# dec-024 — Decision supersession

Decision date: 2026-12-14. Status: maintainer direction; repository record merged in PR #24.

When a consequential choice changes, record a new decision that explicitly supersedes the prior decision. Preserve the prior choice, rationale, applicability and evidence. The new choice governs its stated scope; the prior record remains discoverable. Do not silently rewrite history.

Exceptions and applicability conditions belong to the decision itself. No separate exception primitive is needed.

Rationale: distinguish an implementation that fails to satisfy a decision from a decision that needs replacement. ADR-style supersession provides an existing model.

Refines F19, F21 and F23. Related: [PR #23](https://github.com/JasonMore/intent-kit/pull/23) (representation proposal), [PR #18](https://github.com/JasonMore/intent-kit/pull/18) (reservation timing example).

Provenance: maintainer instructions in the Intent Kit design conversation on 2026-12-14, summarized by the agent. Original chat is not independently accessible from the repository. This is not evidence of implementation or verification.
