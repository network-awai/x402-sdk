import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerResourceEndpoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acceptsProofs: {
      displayName: 'AcceptsProofs';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
      nullable: false;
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
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    requiresPayment: {
      displayName: 'RequiresPayment';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    url: {
      displayName: 'Url';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new resource endpoint that participates in the x402 payment flow.
   */
  export interface Params {
    readonly acceptsProofs: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly requiresPayment: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly url: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new resource endpoint that participates in the x402 payment flow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerResourceEndpoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerResourceEndpoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new resource endpoint that participates in the x402 payment flow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} acceptsProofs
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"boolean">} requiresPayment
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} url
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerResourceEndpoint extends ActionDefinition<registerResourceEndpoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerResourceEndpoint';
    description: 'Registers a new resource endpoint that participates in the x402 payment flow.';
    displayName: 'Register Resource Endpoint';
    modifiedEntities: {
      ResourceEndpoint: {
        created: true;
        modified: false;
      };
    };
    parameters: registerResourceEndpoint.ParamsDefinition;
    rid: 'ri.action.register-resource-endpoint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-resource-endpoint';

    signatures: registerResourceEndpoint.Signatures;
  };
  apiName: 'registerResourceEndpoint';
  type: 'action';
  unsanitizedApiName: 'register-resource-endpoint';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerResourceEndpoint: registerResourceEndpoint = {
  apiName: 'registerResourceEndpoint',
  type: 'action',
  unsanitizedApiName: 'register-resource-endpoint',
  osdkMetadata: $osdkMetadata,
};
