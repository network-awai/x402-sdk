import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PaymentRequest } from './PaymentRequest.js';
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

export namespace PaymentTerms {
  export type PropertyKeys =
    | 'accepts'
    | 'amount'
    | 'createdAt'
    | 'currency'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'issuedAt'
    | 'paymentMethod'
    | 'requestId'
    | 'termsId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly generatedProofs: PaymentProof.ObjectSet;
    readonly originatingRequest: $SingleLinkAccessor<PaymentRequest>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Accepts'
     */
    readonly accepts: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Amount'
     */
    readonly amount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Currency'
     */
    readonly currency: $PropType['string'] | undefined;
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
     *   display name: 'IssuedAt'
     */
    readonly issuedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaymentMethod'
     */
    readonly paymentMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestId'
     */
    readonly requestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TermsId'
     */
    readonly termsId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<PaymentTerms, PaymentTerms.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PaymentTerms.Props = keyof PaymentTerms.Props,
  > = $Osdk.Instance<PaymentTerms, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PaymentTerms.Props = keyof PaymentTerms.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PaymentTerms extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PaymentTerms';
  primaryKeyApiName: 'termsId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PaymentTerms.ObjectSet;
    props: PaymentTerms.Props;
    linksType: PaymentTerms.Links;
    strictProps: PaymentTerms.StrictProps;
    requiredProps: 'termsId';
    apiName: 'PaymentTerms';
    description: 'The 402 response payload containing payment instructions returned by the server.';
    displayName: 'Payment Terms';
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
      generatedProofs: $ObjectMetadata.Link<PaymentProof, true>;
      originatingRequest: $ObjectMetadata.Link<PaymentRequest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'termsId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Accepts'
       */
      accepts: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Amount'
       */
      amount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Currency'
       */
      currency: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IssuedAt'
       */
      issuedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaymentMethod'
       */
      paymentMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestId'
       */
      requestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TermsId'
       */
      termsId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.PaymentTerms';
    status: 'ACTIVE';
    titleProperty: 'termsId';
    type: 'object';
    visibility: undefined;
  };
}

export const PaymentTerms = {
  type: 'object',
  apiName: 'PaymentTerms',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'termsId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PaymentTerms',
  },
} satisfies PaymentTerms & { internalDoNotUseMetadata: { rid: string } } as PaymentTerms;
