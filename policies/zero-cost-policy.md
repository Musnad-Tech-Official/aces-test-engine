# Zero-cost foundation policy

Status: candidate, non-executing; operational qualification pending.

The foundation is limited to cloud-only execution with zero additional expenditure. This document and its companion JSON files describe intended restrictions; they do not configure billing, activate CI, confer authority, or establish provider enforcement.

## Eligibility

Only the standard GitHub-hosted Ubuntu 24.04 runner in the qualified public repository is a candidate for foundation execution. Larger, self-hosted, unverified and paid runners are outside this foundation profile. The provider, repository, account, runner class, applicable financial controls and authorization must be verified before any triggering event. Unknown cost exposure, missing evidence, exhausted capacity or a material change blocks execution. Public repository eligibility alone is not billing proof.

## Limits

Use one concurrent standard job, at most ten minutes per job, no more than three planned foundation runs and one bounded recovery retry. Do not use dependency caches, artifact uploads, secrets, paid services, external provisioning or deployment in this profile. These are authorization limits, not a provider billing cap. No deliberate paid probe is permitted.

## Verification and recovery

Before activation, verify actual provider-level safeguards, least privilege, permitted execution scope and required independent review. Review the exact candidate revision and preserve failure evidence. Stop rather than relax mandatory checks or switch to an unqualified provider. If a material condition changes, invalidate eligibility and requalify. Correct only authorized in-scope defects and reverify the affected checks and regression.

The companion files `allowed-runners.json` and `resource-limits.json` are declarative preparation only. Unknown or mismatched configuration must fail closed when an authorized validator is implemented and qualified. FTEST-008 and FTEST-009 require actual evidence and remain unexecuted at this stage. No claim of financial safety or release readiness follows from this policy alone.
