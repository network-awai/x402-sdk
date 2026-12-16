<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/x402-sdk — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-x402-sdk-v1`
- **Display Name**: X402 Payment Protocol Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `x402PaymentProtocolToRepositoryAnchor` -> `gov.RepositoryAnchor`, `x402PaymentProtocolToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PaymentRequest` (PK: `requestId`) — An HTTP request that triggered a 402 response and initiated payment negotiation.
- `PaymentProof` (PK: `proofId`) — A cryptographic proof of payment settlement attached to a payment request.
- `PaymentTerms` (PK: `termsId`) — Payment terms issued in a 402 response describing acceptable payment methods and amounts.
- `RetryAttempt` (PK: `attemptId`) — A single retry of a payment request after initial 402 handling.
- `ResourceEndpoint` (PK: `endpointId`) — A registered HTTP endpoint that participates in x402 payment negotiation.
- `AgentIdentity` (PK: `agentId`) — An AI agent identity that initiates payment requests and holds payment proofs.
