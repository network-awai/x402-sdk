import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settlePaymentProof {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    payloadHash: {
      displayName: 'PayloadHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proofId: {
      displayName: 'ProofId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheme: {
      displayName: 'Scheme';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    signature: {
      displayName: 'Signature';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    termsId: {
      displayName: 'TermsId';
      multiplicity: false;
      nullable: true;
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
   * Records a cryptographic payment proof generated after settling the required amount.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly payloadHash: ActionParam.PrimitiveType<'string'>;

    readonly proofId: ActionParam.PrimitiveType<'string'>;

    readonly scheme: ActionParam.PrimitiveType<'string'>;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly signature: ActionParam.PrimitiveType<'string'>;

    readonly termsId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a cryptographic payment proof generated after settling the required amount.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settlePaymentProof.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settlePaymentProof.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a cryptographic payment proof generated after settling the required amount.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} payloadHash
 * @param {ActionParam.PrimitiveType<"string">} proofId
 * @param {ActionParam.PrimitiveType<"string">} scheme
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"string">} signature
 * @param {ActionParam.PrimitiveType<"string">} [termsId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settlePaymentProof extends ActionDefinition<settlePaymentProof.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settlePaymentProof';
    description: 'Records a cryptographic payment proof generated after settling the required amount.';
    displayName: 'Settle Payment Proof';
    modifiedEntities: {
      PaymentProof: {
        created: true;
        modified: false;
      };
    };
    parameters: settlePaymentProof.ParamsDefinition;
    rid: 'ri.action.settle-payment-proof';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-payment-proof';

    signatures: settlePaymentProof.Signatures;
  };
  apiName: 'settlePaymentProof';
  type: 'action';
  unsanitizedApiName: 'settle-payment-proof';
  osdkMetadata: typeof $osdkMetadata;
}

export const settlePaymentProof: settlePaymentProof = {
  apiName: 'settlePaymentProof',
  type: 'action',
  unsanitizedApiName: 'settle-payment-proof',
  osdkMetadata: $osdkMetadata,
};
