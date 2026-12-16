export const REPO_FULL_NAME = "network-awai/x402-sdk" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-x402-sdk-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.x402paymentprotocol" as const;
export const ONTOLOGY_API_NAME = "networkAwaiX402Sdk" as const;
export const ONTOLOGY_DISPLAY_NAME = "X402 Payment Protocol Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for HTTP 402 payment negotiation between AI agents and resource endpoints, covering payment requests, proofs, terms, retry attempts, and agent identities." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "x402PaymentProtocolToRepositoryAnchor",
    "fromObject": "PaymentRequest",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "x402PaymentProtocolToCanonicalParent",
    "fromObject": "PaymentRequest",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/x402-payment-protocol-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PaymentRequest": "requestId",
  "PaymentProof": "proofId",
  "PaymentTerms": "termsId",
  "RetryAttempt": "attemptId",
  "ResourceEndpoint": "endpointId",
  "AgentIdentity": "agentId"
} as const;
export const ACTION_BINDINGS = {
  "submit-payment-request": {
    "objectType": "PaymentRequest",
    "primaryKey": "requestId"
  },
  "issue-payment-terms": {
    "objectType": "PaymentTerms",
    "primaryKey": "termsId"
  },
  "settle-payment-proof": {
    "objectType": "PaymentProof",
    "primaryKey": "proofId"
  },
  "execute-retry-attempt": {
    "objectType": "RetryAttempt",
    "primaryKey": "attemptId"
  },
  "register-resource-endpoint": {
    "objectType": "ResourceEndpoint",
    "primaryKey": "endpointId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
