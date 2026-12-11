# Intent Kit manifesto

## Purpose

AI allows engineers to express desired behavior without specifying every implementation detail. The enduring artifact of engineering should be our accumulated understanding of a system, not merely its code. Intent Kit explores an abstraction above conventional implementation that remains useful even without a compiler.

## Principles

### Intent first
Natural language is a valid system description. Capture what a capability accomplishes and retain that intent after implementation. Do not require precision that does not provide value.

### Independent progressive enhancement
Start with the simplest useful representation of each primitive. Introduce types, constraints, state models, contracts and implementation requirements only where necessary. Verification can evolve independently of specification precision. Preserve established decisions unless intent changes explicitly.

### Human-first verification
A human observing behavior and accepting it is a legitimate first verification mechanism. Record the scope and version reviewed. Screenshots, recordings, manual procedures, automated tests, executable behavioral models and formal proofs can add evidence over time. Select methods according to the behavior, risk and scope of a change, not a universal maturity ladder.

### Verification as a capability
A verification capability can initially be performed by a human and later be implemented by an AI agent, Playwright, an oracle, Lean or another provider. Providers can compose or be substituted where their guarantees are compatible. A screenshot, a passing test and a proof establish different things. State assumptions, coverage and unverified properties explicitly.

### Preserve decisions and evidence
Capture decisions and rationale from human instructions, pull requests, issues, design documents, observations, tests and incidents. Preserve provenance and distinguish intended behavior from observed behavior and inferred behavior. Historical evidence is not automatically evidence that the current revision is correct.

### Compose across boundaries
Product capabilities do not necessarily align with repositories, services, packages or languages. Shared intent may live centrally, while details live close to implementation. References should compose into a coherent system representation, including external dependencies. Storage format and identity mechanisms remain open questions.

### Synchronize continuously
Changes can originate in intent or source code. Identify semantic drift, including effects of legacy or unmodeled code on modeled capabilities. Check relevant changes per pull request and periodically where external changes can affect the system. Distinguish known relationships from inferred or unknown coupling. Passing CI does not prove the model is complete.

### Merge intent before implementation
Concurrent changes may conflict semantically even when Git reports no textual conflict. Compare both changes with their common base and reconcile overlapping decisions at the highest useful level. Then reconcile implementation and verify the merged behavior. Natural-language conflict detection is fallible; surface uncertainty.

### AI can maintain every layer
AI may update intent, decisions, contracts, evidence and implementation. Preserve meaning rather than exact wording. Make meaningful behavioral changes visible. Do not silently weaken a contract to make verification pass, or mistake a discovery about current behavior for a new requirement.

### Reflexivity
Intent Kit must be able to describe its own capabilities, including compilation, extraction, synchronization, diffing, merging and verification. Use it to develop itself as those capabilities emerge. Self-description is not circular proof: confidence must ultimately rest on human judgment, independent observations, trusted execution, formal kernels or explicit assumptions.

## Engineering operations

Describe, compile, extract, verify, synchronize, diff, merge and explore are proposed capabilities, not implemented commands. Compilation may initially be an agent interpreting documents. Extraction may begin with manual or AI inspection of existing code and history. Neither operation is required before adopting the representation.

## Trust and adoption

Record what was verified, how, against which revision and under what assumptions. Never present inference as proof or a planned check as a successful result. Support incomplete models and existing code without requiring rewrites. Do not mandate a particular AI provider, language, repository layout or verifier.

## Open design questions

- What is the minimum useful representation and identity of a primitive?
- How do references resolve across repositories and versions?
- How do we distinguish observations, requirements, decisions and uncertainty?
- How can change impact and verification scope be established economically?
- How do we reconcile concurrent intent changes and detect implicit coupling?
- What is the minimum trusted foundation for self-verification?
- When is reconstruction from a system description sufficient?

These are research questions, not prerequisites for adoption.

## Related work

Starting points for investigation, not selected dependencies or endorsements:

- [Documentation First](https://github.com/documentationfirst/manifesto)
- [TanStack Oracles](https://tanstack.com/oracles)
- [Lean](https://lean-lang.org/)
- [Quint](https://quint.sh/)
- [FINOS CALM](https://calm.finos.org/)
- Gradual typing, program synthesis, formal methods, semantic version control and self-hosting.

This manifesto records the current design direction. It can change as experiments and human review provide evidence.
