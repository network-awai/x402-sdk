import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitPaymentRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agentId: {
      displayName: 'AgentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endpointId: {
      displayName: 'EndpointId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    httpMethod: {
      displayName: 'HttpMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetUrl: {
      displayName: 'TargetUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new payment request from an agent targeting a resource endpoint.
   */
  export interface Params {
    readonly agentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly httpMethod: ActionParam.PrimitiveType<'string'>;

    readonly requestId: ActionParam.PrimitiveType<'string'>;

    readonly targetUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new payment request from an agent targeting a resource endpoint.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitPaymentRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitPaymentRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new payment request from an agent targeting a resource endpoint.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [endpointId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} httpMethod
 * @param {ActionParam.PrimitiveType<"string">} requestId
 * @param {ActionParam.PrimitiveType<"string">} targetUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitPaymentRequest extends ActionDefinition<submitPaymentRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitPaymentRequest';
    description: 'Creates a new payment request from an agent targeting a resource endpoint.';
    displayName: 'Submit Payment Request';
    modifiedEntities: {
      PaymentRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: submitPaymentRequest.ParamsDefinition;
    rid: 'ri.action.submit-payment-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-payment-request';

    signatures: submitPaymentRequest.Signatures;
  };
  apiName: 'submitPaymentRequest';
  type: 'action';
  unsanitizedApiName: 'submit-payment-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitPaymentRequest: submitPaymentRequest = {
  apiName: 'submitPaymentRequest',
  type: 'action',
  unsanitizedApiName: 'submit-payment-request',
  osdkMetadata: $osdkMetadata,
};
