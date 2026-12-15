import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PaymentTerms } from './PaymentTerms.js';
import type { RetryAttempt } from './RetryAttempt.js';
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

export namespace PaymentProof {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'payloadHash'
    | 'proofId'
    | 'scheme'
    | 'settledAt'
    | 'signature'
    | 'termsId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizingProofs: RetryAttempt.ObjectSet;
    readonly sourceTerms: $SingleLinkAccessor<PaymentTerms>;
  }

  export interface Props {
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
     *   display name: 'PayloadHash'
     */
    readonly payloadHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProofId'
     */
    readonly proofId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Scheme'
     */
    readonly scheme: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettledAt'
     */
    readonly settledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Signature'
     */
    readonly signature: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TermsId'
     */
    readonly termsId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PaymentProof, PaymentProof.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PaymentProof.Props = keyof PaymentProof.Props,
  > = $Osdk.Instance<PaymentProof, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PaymentProof.Props = keyof PaymentProof.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PaymentProof extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PaymentProof';
  primaryKeyApiName: 'proofId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PaymentProof.ObjectSet;
    props: PaymentProof.Props;
    linksType: PaymentProof.Links;
    strictProps: PaymentProof.StrictProps;
    requiredProps: 'proofId';
    apiName: 'PaymentProof';
    description: 'A cryptographic proof of payment attached to a retried request as an authorization header.';
    displayName: 'Payment Proof';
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
      authorizingProofs: $ObjectMetadata.Link<RetryAttempt, true>;
      sourceTerms: $ObjectMetadata.Link<PaymentTerms, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'proofId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'PayloadHash'
       */
      payloadHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProofId'
       */
      proofId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Scheme'
       */
      scheme: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettledAt'
       */
      settledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Signature'
       */
      signature: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TermsId'
       */
      termsId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PaymentProof';
    status: 'ACTIVE';
    titleProperty: 'proofId';
    type: 'object';
    visibility: undefined;
  };
}

export const PaymentProof = {
  type: 'object',
  apiName: 'PaymentProof',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'proofId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PaymentProof',
  },
} satisfies PaymentProof & { internalDoNotUseMetadata: { rid: string } } as PaymentProof;
