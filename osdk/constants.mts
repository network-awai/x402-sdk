export const REPO_FULL_NAME = "network-awai/x402-sdk" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-x402-sdk-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.x402paymentprotocol" as const;
export const ONTOLOGY_API_NAME = "networkAwaiX402Sdk" as const;
export const ONTOLOGY_DISPLAY_NAME = "X402 Payment Protocol Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the x402 HTTP payment protocol: agents request resources, receive 402 payment terms, settle via cryptographic proofs, and retry with authorization headers." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "PaymentTerms": "termsId",
  "PaymentProof": "proofId",
  "ResourceEndpoint": "endpointId",
  "AgentIdentity": "agentId",
  "RetryAttempt": "retryId"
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
    "primaryKey": "retryId"
  },
  "register-resource-endpoint": {
    "objectType": "ResourceEndpoint",
    "primaryKey": "endpointId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
