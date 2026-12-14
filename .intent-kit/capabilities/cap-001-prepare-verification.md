# Prepare for Verification

## Intent

Enable a verifier to evaluate an implementation within an environment accessible to that verifier.

## Decisions

- Account for the verifier's capabilities, access, and environment.
- A verifier can be a human, agent, or automated system.
- The preparation method is independent of the verification method.
- The environment must represent the implementation revision under review. Identify any differences that affect the validity of verification.
- Successful preparation does not constitute successful verification.
- Additional preparation is necessary only when the verifier cannot otherwise perform the required verification.

- Select the simplest environment that satisfies the intended verification scope.
- Partial or alternative environments are valid when their supported behavior and limitations are identifiable.

## Relationships

- Implementation: supplies the subject and revision to evaluate.
- Verification: defines the activities the verifier must be able to perform.
- Evidence: records preparation status, access instructions, revision and relevant limitations.

## Contract

If a required verification environment is unavailable, report the affected verification as blocked. Do not report it as passed or failed solely because preparation is incomplete. Independent verification results remain valid within their own scope.

Successful preparation or verification of an alternative environment must not implicitly resolve a failed, blocked or outstanding verification requirement. Record scopes and results independently. Preserve outstanding requirements until satisfied or explicitly changed by an authorized decision.

## Implementation

Select and prepare an environment appropriate to the implementation, verification method, and verifier's constraints. Possible implementations include preview deployments, local execution, isolated environments, simulations and recorded demonstrations.

Do not substitute a recording for interactive verification unless it satisfies the intended verification scope. Provide access instructions and identify the applicable revision. Avoid exposing secrets, private data or unnecessary privileges.

No particular hosting provider, deployment mechanism, storage format or executable tooling is required by this capability.

## Verification

Confirm that the prepared environment represents the applicable revision and supports the required verification activities. Establish that the intended verifier can access it; distinguish agent access checks from confirmed human access.

Record preparation results separately from the actual verification result.

Reevaluate the environment when verification requirements change. Distinguish failed access checks from blocked verification activities that depend on access.

## Origin and evidence

The need emerged during [PR #1](https://github.com/JasonMore/intent-kit/pull/1). The implementation agent reported successful HTTP and browser checks, but the human reviewer was working from a phone and could not run the application locally. An accessible web preview was requested for interactive human verification.

The application-specific implementation belongs to the reference application's own system understanding. This framework capability does not prescribe that implementation.

Status: proposed for human review. No deployment or automated preparation mechanism is implemented by this specification.
