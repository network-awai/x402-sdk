import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPaymentRequest = defineObject({
  apiName: "PaymentRequest",
  displayName: "Payment Request",
  pluralDisplayName: "Payment Requests",
  description: "An HTTP request that triggered a 402 response and initiated payment negotiation.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    endpointUrl: str(),
    httpMethod: str(),
    submittedAt: ts(),
    status: str(),
    retryCount: int(),
    agentId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPaymentProof = defineObject({
  apiName: "PaymentProof",
  displayName: "Payment Proof",
  pluralDisplayName: "Payment Proofs",
  description: "A cryptographic proof of payment settlement attached to a payment request.",
  primaryKeyPropertyApiName: "proofId",
  titlePropertyApiName: "proofId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proofId: str(),
    settlementHash: str(),
    settledAt: ts(),
    amount: dbl(),
    verified: bool(),
    requestId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPaymentTerms = defineObject({
  apiName: "PaymentTerms",
  displayName: "Payment Terms",
  pluralDisplayName: "Payment Termses",
  description: "Payment terms issued in a 402 response describing acceptable payment methods and amounts.",
  primaryKeyPropertyApiName: "termsId",
  titlePropertyApiName: "termsId",
  implementsInterfaces: interfaceMapping,
  properties: {
    termsId: str(),
    acceptedSchemes: str(),
    maxAmount: dbl(),
    issuedAt: ts(),
    expiresAt: ts(),
    requestId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRetryAttempt = defineObject({
  apiName: "RetryAttempt",
  displayName: "Retry Attempt",
  pluralDisplayName: "Retry Attempts",
  description: "A single retry of a payment request after initial 402 handling.",
  primaryKeyPropertyApiName: "attemptId",
  titlePropertyApiName: "attemptId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attemptId: str(),
    attemptNumber: int(),
    executedAt: ts(),
    outcome: str(),
    responseCode: int(),
    requestId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResourceEndpoint = defineObject({
  apiName: "ResourceEndpoint",
  displayName: "Resource Endpoint",
  pluralDisplayName: "Resource Endpoints",
  description: "A registered HTTP endpoint that participates in x402 payment negotiation.",
  primaryKeyPropertyApiName: "endpointId",
  titlePropertyApiName: "endpointId",
  implementsInterfaces: interfaceMapping,
  properties: {
    endpointId: str(),
    url: str(),
    registeredAt: ts(),
    isActive: bool(),
    supportedSchemes: str(),
    baseAmount: dbl(),
    requestId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentIdentity = defineObject({
  apiName: "AgentIdentity",
  displayName: "Agent Identity",
  pluralDisplayName: "Agent Identitys",
  description: "An AI agent identity that initiates payment requests and holds payment proofs.",
  primaryKeyPropertyApiName: "agentId",
  titlePropertyApiName: "agentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    agentId: str(),
    displayName: str(),
    registeredAt: ts(),
    isActive: bool(),
    totalRequests: int(),
    totalSettled: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPaymentRequestHasProof = defineLink({
  apiName: "paymentRequestHasProof",
  one: {
    object: objPaymentRequest,
    metadata: {
      apiName: "proofs",
      displayName: "proofs",
      pluralDisplayName: "proofs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentProof,
    metadata: {
      apiName: "request",
      displayName: "request",
      pluralDisplayName: "request",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkPaymentRequestReceivedTerms = defineLink({
  apiName: "paymentRequestReceivedTerms",
  one: {
    object: objPaymentRequest,
    metadata: {
      apiName: "terms",
      displayName: "terms",
      pluralDisplayName: "terms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentTerms,
    metadata: {
      apiName: "requests",
      displayName: "requests",
      pluralDisplayName: "requests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkPaymentRequestHasRetry = defineLink({
  apiName: "paymentRequestHasRetry",
  one: {
    object: objPaymentRequest,
    metadata: {
      apiName: "retryAttempts",
      displayName: "retryAttempts",
      pluralDisplayName: "retryAttempts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRetryAttempt,
    metadata: {
      apiName: "request",
      displayName: "request",
      pluralDisplayName: "request",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkPaymentRequestTargetsEndpoint = defineLink({
  apiName: "paymentRequestTargetsEndpoint",
  one: {
    object: objPaymentRequest,
    metadata: {
      apiName: "requests",
      displayName: "requests",
      pluralDisplayName: "requests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceEndpoint,
    metadata: {
      apiName: "targetEndpoint",
      displayName: "targetEndpoint",
      pluralDisplayName: "targetEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkAgentInitiatedRequest = defineLink({
  apiName: "agentInitiatedRequest",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "x402PaymentProtocolToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "x402PaymentProtocolGovernedRecords",
      displayName: "x402PaymentProtocolGovernedRecords",
      pluralDisplayName: "x402PaymentProtocolGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentRequest,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "x402PaymentProtocolToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "x402PaymentProtocolDomainItems",
      displayName: "x402PaymentProtocolDomainItems",
      pluralDisplayName: "x402PaymentProtocolDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentRequest,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSubmitPaymentRequest = defineCreateObjectAction({
  objectType: objPaymentRequest,
  apiName: "submit-payment-request",
  displayName: "Submit Payment Request",
  description: "Creates a new payment request targeting a resource endpoint, initiating the 402 negotiation flow.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    endpointUrl: reqStr(),
    httpMethod: reqStr(),
    submittedAt: reqTs(),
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
  description: "Issues payment terms in response to a payment request, specifying accepted schemes and amounts.",
  status: "active",
  parameterConfiguration: {
    termsId: reqStr(),
    acceptedSchemes: reqStr(),
    maxAmount: reqDbl(),
    issuedAt: reqTs(),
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
  description: "Records a settled payment proof and marks the associated payment request as paid.",
  status: "active",
  parameterConfiguration: {
    proofId: reqStr(),
    settlementHash: reqStr(),
    settledAt: reqTs(),
    amount: reqDbl(),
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
  description: "Executes a retry of a payment request with the attached proof, recording the outcome.",
  status: "active",
  parameterConfiguration: {
    attemptId: reqStr(),
    attemptNumber: reqInt(),
    executedAt: reqTs(),
    outcome: reqStr(),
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
  description: "Registers a new HTTP resource endpoint for x402 payment negotiation.",
  status: "active",
  parameterConfiguration: {
    endpointId: reqStr(),
    url: reqStr(),
    registeredAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
