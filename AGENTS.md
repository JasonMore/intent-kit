# Working on Intent Kit

## Intent

Develop a progressively formalized, implementation-independent representation of software systems that humans and AI can maintain together.

Read [README.md](README.md), [the manifesto](docs/manifesto.md), and [the experiments](docs/experiments.md) before proposing significant changes.

## Agent protocol and system discovery

[Bootstrap decisions and first development task](docs/bootstrap.md) establish the current operational direction. [Genesis](docs/genesis.md) records the historical rationale and initial human verification.

Discover framework understanding in [.intent-kit/](.intent-kit/), including [decisions](.intent-kit/decisions/). Follow [capture at agreement](.intent-kit/decisions/dec-038-capture-at-agreement.md): persist consequential human decisions in the interaction in which they are established, independently of implementation. If persistence is blocked or deferred, identify the decision and blocker. For substantive PRs, reference applicable decisions or state that no consequential decision changed. Preserve superseded decisions and evidence. Follow [record layout](.intent-kit/decisions/dec-036-record-layout.md) and [record naming](.intent-kit/decisions/dec-037-record-naming.md). Other systems may choose their own discoverable representation.

Use AGENTS.md as an entry point to system understanding. It can contain understanding directly and reference other artifacts. Follow relevant references and local agent instructions; identify their scope. Support centralized, colocated, federated and mixed storage, including references across repository boundaries. Markdown and YAML are both valid; no fixed format or directory layout is required.

Discover implicit capabilities from existing artifacts as well as explicit declarations. Distinguish established intent from observed or inferred behavior. Make implicit knowledge explicit when useful. Report missing, ambiguous or inaccessible references rather than inventing their contents.

Develop the framework and the reference application together in this repository. Keep their system boundaries identifiable. Use practical application work to identify framework needs and avoid speculative tooling.

For a change, discover relevant understanding, refine intent as needed, implement, verify and reconcile affected understanding. These activities can repeat and overlap. Report potential drift and uncertainty rather than assuming that intent or implementation is authoritative when they disagree.

## Working rules

- Keep writing terse, precise and information-dense. Apply this to system understanding, PR descriptions and agent communication. State each fact once; reference existing understanding instead of repeating it. Prefer short sentences, direct language and compact decision records. Omit filler, redundant summaries and routine implementation narration. Retain consequential rationale, tradeoffs, assumptions, uncertainty and verification evidence; add detail when needed for correctness or review.

- Start with the simplest useful change. Markdown and YAML are sufficient initially. Do not introduce a schema, runtime, compiler or dependency without a demonstrated need.
- Treat intent, capability, decision, relationship, contract, implementation, verification and evidence as provisional composable primitives.
- Preserve established decisions and rationale. If changing intent, explicitly describe the semantic change and why.
- For consequential decisions, preserve the selected approach, rationale, material alternatives actually considered, relevant tradeoffs, assumptions, and conditions that could justify revisiting the decision. Record unresolved questions and attribution where useful. Do not invent historical alternatives or require exhaustive analysis for routine choices. Keep decision understanding discoverable through the applicable entry point; use existing artifacts or references rather than mandating a separate decision record.
- AI may edit all project artifacts. Do not silently weaken requirements or verification to make a change pass.
- Identify affected capabilities and dependencies, including external and unmodeled ones. Mark inferred or unknown relationships. Label illustrative or synthetic data so it is not mistaken for live system state.
- Select verification proportional to the scope and risk of the change. Human review is a first-class method. Do not claim a check passed unless it was actually performed.
- Associate evidence with the relevant revision, scope and assumptions. Distinguish historical evidence, observations and requirements. When review is pending, state what needs review without recording acceptance in advance.
- Reconcile overlapping intent changes before reconciling implementation where practical.
- Keep README concise and put detailed rationale in documentation. Avoid speculative scaffolding.
- Use Intent Kit to describe and validate its own development as capabilities emerge.

## Verification preparation

When a required verifier cannot otherwise evaluate an implementation, follow [Prepare for Verification](.intent-kit/capabilities/cap-001-prepare-verification.md). Make the applicable revision accessible in a suitable environment, record preparation separately from verification, and report any blocked verification without invalidating independent results.

## Change review

For substantive framework changes, follow [Evaluate Conformance](.intent-kit/capabilities/cap-005-evaluate-conformance.md). Record applicable findings and material unevaluated obligations; preserve the distinction between acceptance and demonstrated compliance.

For substantive changes, summarize the intent, affected capabilities, decisions added or changed, verification performed, evidence and remaining uncertainty. Check whether the system description needs synchronization. Human acceptance of a specific change is valid evidence; do not assume acceptance before it occurs.

Use a PR for substantive development work. PR reviews, verbal acceptance and chat messages can supply human verification evidence. Record the subject, revision, scope, result and provenance to the extent available. Distinguish verification from authorization. Agent self-approval is a future capability, not a current permission to merge or bypass review.

For acceptance, follow [Acceptance](.intent-kit/capabilities/cap-002-acceptance.md). A human-maintainer-initiated merge is sufficient acceptance for Intent Kit; no separate approval comment is required. Do not infer human initiation from account identity alone or treat acceptance as proof that all verification passed.

For delegated engineering actions, follow [Authorization and Delegation](.intent-kit/capabilities/cap-003-authorization-delegation.md). A human may explicitly accept a PR and authorize an agent to merge the applicable revision. Record that authorization in the PR before execution, respect applicable checks and permissions, and record the actual result afterward. Distinguish the human decision from agent execution; do not infer merge authorization from acceptance alone.

## Proactive proposals

Follow [Propose Changes](.intent-kit/capabilities/cap-004-propose-changes.md). When suggesting an actionable change to Intent Kit, create an independent draft PR, check for overlapping proposals, and share its link. A suggestion is not acceptance or merge authorization. Keep proposals separate from accepted understanding and do not introduce speculative implementation.

## Current limitations

No compiler, formal schema, automated synchronization or verification adapter has been implemented. Examples are illustrative, not executable specifications. Do not invent capabilities or evidence. These instructions themselves are subject to human review and refinement.
