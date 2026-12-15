import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/x402-sdk under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPaymentRequest = defineObject({
  apiName: "PaymentRequest",
  displayName: "Payment Request",
  pluralDisplayName: "Payment Requests",
  description: "An HTTP request from an AI agent targeting a resource that may require payment via the 402 flow.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    targetUrl: str(),
    httpMethod: str(),
    agentId: str(),
    endpointId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPaymentTerms = defineObject({
  apiName: "PaymentTerms",
  displayName: "Payment Terms",
  pluralDisplayName: "Payment Termses",
  description: "The 402 response payload containing payment instructions returned by the server.",
  primaryKeyPropertyApiName: "termsId",
  titlePropertyApiName: "termsId",
  implementsInterfaces: interfaceMapping,
  properties: {
    termsId: str(),
    amount: dbl(),
    currency: str(),
    paymentMethod: str(),
    accepts: str(),
    issuedAt: ts(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPaymentProof = defineObject({
  apiName: "PaymentProof",
  displayName: "Payment Proof",
  pluralDisplayName: "Payment Proofs",
  description: "A cryptographic proof of payment attached to a retried request as an authorization header.",
  primaryKeyPropertyApiName: "proofId",
  titlePropertyApiName: "proofId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proofId: str(),
    signature: str(),
    payloadHash: str(),
    scheme: str(),
    settledAt: ts(),
    termsId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResourceEndpoint = defineObject({
  apiName: "ResourceEndpoint",
  displayName: "Resource Endpoint",
  pluralDisplayName: "Resource Endpoints",
  description: "A server endpoint that participates in the x402 payment flow, either requiring or accepting payments.",
  primaryKeyPropertyApiName: "endpointId",
  titlePropertyApiName: "endpointId",
  implementsInterfaces: interfaceMapping,
  properties: {
    endpointId: str(),
    url: str(),
    requiresPayment: bool(),
    acceptsProofs: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentIdentity = defineObject({
  apiName: "AgentIdentity",
  displayName: "Agent Identity",
  pluralDisplayName: "Agent Identitys",
  description: "An AI agent that uses the x402 SDK to make payment-enabled requests.",
  primaryKeyPropertyApiName: "agentId",
  titlePropertyApiName: "agentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    agentId: str(),
    agentName: str(),
    sdkVersion: str(),
    language: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRetryAttempt = defineObject({
  apiName: "RetryAttempt",
  displayName: "Retry Attempt",
  pluralDisplayName: "Retry Attempts",
  description: "A single retry of a payment request after receiving 402 terms and attaching a payment proof.",
  primaryKeyPropertyApiName: "retryId",
  titlePropertyApiName: "retryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    retryId: str(),
    attemptNumber: int(),
    succeeded: bool(),
    responseStatus: int(),
    executedAt: ts(),
    proofId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAgentInitiatesRequest = defineLink({
  apiName: "agentInitiatesRequest",
  one: {
    object: objAgentIdentity,
    metadata: {
      apiName: "initiatedRequests",
      displayName: "initiatedRequests",
      pluralDisplayName: "initiatedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentRequest,
    metadata: {
      apiName: "initiatingAgent",
      displayName: "initiatingAgent",
      pluralDisplayName: "initiatingAgent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "agentId",
});

export const linkRequestReceivesTerms = defineLink({
  apiName: "requestReceivesTerms",
  one: {
    object: objPaymentRequest,
    metadata: {
      apiName: "receivedTerms",
      displayName: "receivedTerms",
      pluralDisplayName: "receivedTerms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentTerms,
    metadata: {
      apiName: "originatingRequest",
      displayName: "originatingRequest",
      pluralDisplayName: "originatingRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkTermsProduceProof = defineLink({
  apiName: "termsProduceProof",
  one: {
    object: objPaymentTerms,
    metadata: {
      apiName: "generatedProofs",
      displayName: "generatedProofs",
      pluralDisplayName: "generatedProofs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentProof,
    metadata: {
      apiName: "sourceTerms",
      displayName: "sourceTerms",
      pluralDisplayName: "sourceTerms",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "termsId",
});

export const linkProofAuthorizesRetry = defineLink({
  apiName: "proofAuthorizesRetry",
  one: {
    object: objPaymentProof,
    metadata: {
      apiName: "authorizingProofs",
      displayName: "authorizingProofs",
      pluralDisplayName: "authorizingProofs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRetryAttempt,
    metadata: {
      apiName: "authorizedRetry",
      displayName: "authorizedRetry",
      pluralDisplayName: "authorizedRetry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proofId",
});

export const linkEndpointServesRequest = defineLink({
  apiName: "endpointServesRequest",
  one: {
    object: objResourceEndpoint,
    metadata: {
      apiName: "servedRequests",
      displayName: "servedRequests",
      pluralDisplayName: "servedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentRequest,
    metadata: {
      apiName: "servingEndpoint",
      displayName: "servingEndpoint",
      pluralDisplayName: "servingEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "endpointId",
});

export const actionSubmitPaymentRequest = defineCreateObjectAction({
  objectType: objPaymentRequest,
  apiName: "submit-payment-request",
  displayName: "Submit Payment Request",
  description: "Creates a new payment request from an agent targeting a resource endpoint.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    targetUrl: reqStr(),
    httpMethod: reqStr(),
    agentId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssuePaymentTerms = defineCreateObjectAction({
  objectType: objPaymentTerms,
  apiName: "issue-payment-terms",
  displayName: "Issue Payment Terms",
  description: "Records the 402 response terms issued by a server in response to a payment request.",
  status: "active",
  parameterConfiguration: {
    termsId: reqStr(),
    amount: reqDbl(),
    currency: reqStr(),
    paymentMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettlePaymentProof = defineCreateObjectAction({
  objectType: objPaymentProof,
  apiName: "settle-payment-proof",
  displayName: "Settle Payment Proof",
  description: "Records a cryptographic payment proof generated after settling the required amount.",
  status: "active",
  parameterConfiguration: {
    proofId: reqStr(),
    signature: reqStr(),
    payloadHash: reqStr(),
    scheme: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteRetryAttempt = defineCreateObjectAction({
  objectType: objRetryAttempt,
  apiName: "execute-retry-attempt",
  displayName: "Execute Retry Attempt",
  description: "Records a retry of the original request with the payment proof attached.",
  status: "active",
  parameterConfiguration: {
    retryId: reqStr(),
    attemptNumber: reqInt(),
    succeeded: reqBool(),
    responseStatus: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterResourceEndpoint = defineCreateObjectAction({
  objectType: objResourceEndpoint,
  apiName: "register-resource-endpoint",
  displayName: "Register Resource Endpoint",
  description: "Registers a new resource endpoint that participates in the x402 payment flow.",
  status: "active",
  parameterConfiguration: {
    endpointId: reqStr(),
    url: reqStr(),
    requiresPayment: reqBool(),
    acceptsProofs: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
