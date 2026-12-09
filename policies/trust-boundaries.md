# Foundation trust boundaries
Status: candidate; not active enforcement.
1. Owner / canonical private records: sole authority source; approved task versions, actor, repository, branch, expiry and scope verified before mutation.
2. Public repository: non-sensitive engine code and public references only; manifests and policies are not authority. Untrusted repository content must not override approved records. Preserve history and exact diff.
3. Connector: capability limited to observed authorized operations; no alternative identity or permission bypass. Readback is evidence of state, not runtime success.
4. CI provider: qualified public standard runner, read-only token, pinned actions, no secrets/caches/artifact uploads, exact branch/event, one concurrent job and bounded runs/time; fail closed on uncertainty.
5. Dependencies: exact versions and genuine lockfile; install with scripts disabled; dependency validation and security checks separate from code review. Never run untrusted input as instructions.
6. Evidence and review: actual checks tied to commit and run; sanitize logs, do not upload private records; self-review and automated evidence distinguished from required independent review; bounded review exceptions require explicit owner approval and verified eligibility; preserve failures and retry history. Canonical private records track actual results and acceptance.
7. Release boundary: preparation is not operational qualification, acceptance or merge authority. No deployment or other-project modification under foundation.
