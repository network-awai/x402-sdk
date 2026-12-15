import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PaymentProof } from './PaymentProof.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RetryAttempt {
  export type PropertyKeys =
    | 'attemptNumber'
    | 'createdAt'
    | 'egressPermitted'
    | 'executedAt'
    | 'executionMode'
    | 'governanceStatus'
    | 'proofId'
    | 'responseStatus'
    | 'retryId'
    | 'succeeded'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizedRetry: $SingleLinkAccessor<PaymentProof>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttemptNumber'
     */
    readonly attemptNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutedAt'
     */
    readonly executedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProofId'
     */
    readonly proofId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResponseStatus'
     */
    readonly responseStatus: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetryId'
     */
    readonly retryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Succeeded'
     */
    readonly succeeded: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RetryAttempt, RetryAttempt.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RetryAttempt.Props = keyof RetryAttempt.Props,
  > = $Osdk.Instance<RetryAttempt, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RetryAttempt.Props = keyof RetryAttempt.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RetryAttempt extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RetryAttempt';
  primaryKeyApiName: 'retryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RetryAttempt.ObjectSet;
    props: RetryAttempt.Props;
    linksType: RetryAttempt.Links;
    strictProps: RetryAttempt.StrictProps;
    requiredProps: 'retryId';
    apiName: 'RetryAttempt';
    description: 'A single retry of a payment request after receiving 402 terms and attaching a payment proof.';
    displayName: 'Retry Attempt';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      authorizedRetry: $ObjectMetadata.Link<PaymentProof, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'retryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttemptNumber'
       */
      attemptNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutedAt'
       */
      executedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProofId'
       */
      proofId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResponseStatus'
       */
      responseStatus: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetryId'
       */
      retryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Succeeded'
       */
      succeeded: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RetryAttempt';
    status: 'ACTIVE';
    titleProperty: 'retryId';
    type: 'object';
    visibility: undefined;
  };
}

export const RetryAttempt = {
  type: 'object',
  apiName: 'RetryAttempt',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'retryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RetryAttempt',
  },
} satisfies RetryAttempt & { internalDoNotUseMetadata: { rid: string } } as RetryAttempt;
