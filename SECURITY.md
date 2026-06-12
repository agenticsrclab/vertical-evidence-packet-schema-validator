# Security Policy

Report vulnerabilities privately through GitHub Security Advisories once the
public repository exists. Until then, send a minimal report to
agenticsrclab@gmail.com.

Do not include secrets, wallet keys, private customer payloads, paid data, or
full exploit chains in public issues.

## In Scope

- behavior that leaks validated packet contents unexpectedly;
- parser behavior that executes untrusted packet content;
- schema bypasses that allow obvious private payload leakage;
- dependency or supply-chain issues in the validator.

## Out of Scope

- disputes about the correctness of a packet verdict;
- requests to certify intelligence quality;
- private data exposure caused by a downstream system ignoring validation
  warnings.
