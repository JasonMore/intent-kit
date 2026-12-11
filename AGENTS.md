# Working on Intent Kit

## Intent

Develop a progressively formalized, implementation-independent representation of software systems that humans and AI can maintain together.

Read [README.md](README.md), [the manifesto](docs/manifesto.md), and [the experiments](docs/experiments.md) before proposing significant changes.

## Working rules

- Start with the simplest useful change. Markdown and YAML are sufficient initially. Do not introduce a schema, runtime, compiler or dependency without a demonstrated need.
- Treat intent, capability, decision, relationship, contract, implementation, verification and evidence as provisional composable primitives.
- Preserve established decisions and rationale. If changing intent, explicitly describe the semantic change and why.
- AI may edit all project artifacts. Do not silently weaken requirements or verification to make a change pass.
- Identify affected capabilities and dependencies, including external and unmodeled ones. Mark inferred or unknown relationships.
- Select verification proportional to the scope and risk of the change. Human review is a first-class method. Do not claim a check passed unless it was actually performed.
- Associate evidence with the relevant revision, scope and assumptions. Distinguish historical evidence, observations and requirements.
- Reconcile overlapping intent changes before reconciling implementation where practical.
- Keep README concise and put detailed rationale in documentation. Avoid speculative scaffolding.
- Use Intent Kit to describe and validate its own development as capabilities emerge.

## Change review

For substantive changes, summarize the intent, affected capabilities, decisions added or changed, verification performed, evidence and remaining uncertainty. Check whether the system description needs synchronization. Human acceptance of a specific change is valid evidence; do not assume acceptance before it occurs.

## Current limitations

No compiler, formal schema, automated synchronization or verification adapter has been implemented. Examples are illustrative, not executable specifications. Do not invent capabilities or evidence. These instructions themselves are subject to human review and refinement.
