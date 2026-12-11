# Bootstrap Intent Kit

Date: December 11, 2026

## Established decisions

These decisions follow the founding discussion and the subsequent agreement on how to begin implementation.

- AGENTS.md is the initial agent protocol and entry point for system understanding. It can express understanding directly or reference other artifacts.
- Markdown and YAML are both acceptable representations. Neither is mandatory. Do not equate serialization format with semantic precision.
- Support centralized, colocated, federated and mixed storage. References and discovery are framework capabilities; no single directory layout is required.
- Explicit declarations and implicit capabilities coexist. Agents can discover capabilities from code, tests, documentation and conversations, then make them explicit where useful. Distinguish inferred behavior from established intent.
- PR reviews are a natural source of human verification. Verbal acceptance and chat messages, including Slack, can also provide evidence. Preserve scope, revision and provenance where available; disclose gaps.
- Agent self-approval is an eventual goal. Verification and authorization are distinct; agent self-approval is not automatically authorized today.
- GitHub PRs are the initial collaboration and review integration.
- Develop Intent Kit and a reference application together, initially in the same repository. Keep their system boundaries identifiable. Use the framework to develop both.
- Synchronization remains an open design problem. Learn from actual changes and drift before selecting an architecture.

## First development task

Build a small working room reservation web application that lets people view meeting rooms and their availability. At the same time, exercise and improve Intent Kit's initial agent protocol using the practical needs of that application.

Read the root AGENTS.md and linked documents first. Establish an application-level entry point that references relevant framework understanding. Keep application intent minimal initially; capture consequential decisions as work proceeds. Discover implicit capabilities rather than requiring declarations for everything.

Implement a runnable first slice, provide local run instructions and perform appropriate verification. Record what actually ran, what was observed, and what remains for human review. Use a PR to present the changes to both systems, including changes to intent, affected capabilities, decisions, evidence, limitations and any framework needs discovered.

Do not require a parser, compiler, CLI, formal schema, or automated synchronization service. Do not implement the entire reservation domain in this first slice. Do not merge or self-approve the PR without authorization.

## Provisional implementation choices

The assistant proposed examples/room-reservations/ as the initial application location, with its own AGENTS.md, and Next.js, TypeScript and SQLite as a possible conventional stack. These are suggestions, not approved requirements. The implementation agent can select a minimal suitable stack and explain the decision. Introduce persistence and browser automation when useful to the slice.

The initial lifecycle (understand, refine, implement, verify, synchronize) is guidance, not a mandatory sequence. The exact representation, reference syntax, identity and discovery mechanisms remain open. Use ordinary links initially where sufficient.

## Experiment and review

The first experiment is whether a new coding agent can work effectively from repository understanding without a copy of the founding conversation. A second is whether building the application exposes concrete requirements for the framework. Human review of the resulting PR can provide verification evidence for specific changes; approval is not presumed.

## Codex handoff

In a new coding session connected to this repository, use this prompt:

> Read the root AGENTS.md and follow its references. Execute the first development task in docs/bootstrap.md. Develop Intent Kit and the reference application together in this repository. Submit a PR for human review; do not merge it.

No application implementation or coding agent has been started by this document.
