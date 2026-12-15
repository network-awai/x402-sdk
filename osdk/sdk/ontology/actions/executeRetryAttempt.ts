import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeRetryAttempt {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attemptNumber: {
      displayName: 'AttemptNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    proofId: {
      displayName: 'ProofId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    responseStatus: {
      displayName: 'ResponseStatus';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    retryId: {
      displayName: 'RetryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    succeeded: {
      displayName: 'Succeeded';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a retry of the original request with the payment proof attached.
   */
  export interface Params {
    readonly attemptNumber: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proofId?: ActionParam.PrimitiveType<'string'> | null;

    readonly responseStatus: ActionParam.PrimitiveType<'integer'>;

    readonly retryId: ActionParam.PrimitiveType<'string'>;

    readonly succeeded: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a retry of the original request with the payment proof attached.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeRetryAttempt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeRetryAttempt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a retry of the original request with the payment proof attached.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} attemptNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [proofId]
 * @param {ActionParam.PrimitiveType<"integer">} responseStatus
 * @param {ActionParam.PrimitiveType<"string">} retryId
 * @param {ActionParam.PrimitiveType<"boolean">} succeeded
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeRetryAttempt extends ActionDefinition<executeRetryAttempt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeRetryAttempt';
    description: 'Records a retry of the original request with the payment proof attached.';
    displayName: 'Execute Retry Attempt';
    modifiedEntities: {
      RetryAttempt: {
        created: true;
        modified: false;
      };
    };
    parameters: executeRetryAttempt.ParamsDefinition;
    rid: 'ri.action.execute-retry-attempt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-retry-attempt';

    signatures: executeRetryAttempt.Signatures;
  };
  apiName: 'executeRetryAttempt';
  type: 'action';
  unsanitizedApiName: 'execute-retry-attempt';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeRetryAttempt: executeRetryAttempt = {
  apiName: 'executeRetryAttempt',
  type: 'action',
  unsanitizedApiName: 'execute-retry-attempt',
  osdkMetadata: $osdkMetadata,
};
