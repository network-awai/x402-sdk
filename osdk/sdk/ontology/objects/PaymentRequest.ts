import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AgentIdentity } from './AgentIdentity.js';
import type { PaymentTerms } from './PaymentTerms.js';
import type { ResourceEndpoint } from './ResourceEndpoint.js';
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

export namespace PaymentRequest {
  export type PropertyKeys =
    | 'agentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'endpointId'
    | 'executionMode'
    | 'governanceStatus'
    | 'httpMethod'
    | 'requestId'
    | 'targetUrl'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly initiatingAgent: $SingleLinkAccessor<AgentIdentity>;
    readonly receivedTerms: PaymentTerms.ObjectSet;
    readonly servingEndpoint: $SingleLinkAccessor<ResourceEndpoint>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AgentId'
     */
    readonly agentId: $PropType['string'] | undefined;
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
     *   display name: 'EndpointId'
     */
    readonly endpointId: $PropType['string'] | undefined;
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
     *   display name: 'HttpMethod'
     */
    readonly httpMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestId'
     */
    readonly requestId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TargetUrl'
     */
    readonly targetUrl: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PaymentRequest, PaymentRequest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PaymentRequest.Props = keyof PaymentRequest.Props,
  > = $Osdk.Instance<PaymentRequest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PaymentRequest.Props = keyof PaymentRequest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PaymentRequest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PaymentRequest';
  primaryKeyApiName: 'requestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PaymentRequest.ObjectSet;
    props: PaymentRequest.Props;
    linksType: PaymentRequest.Links;
    strictProps: PaymentRequest.StrictProps;
    requiredProps: 'requestId';
    apiName: 'PaymentRequest';
    description: 'An HTTP request from an AI agent targeting a resource that may require payment via the 402 flow.';
    displayName: 'Payment Request';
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
      initiatingAgent: $ObjectMetadata.Link<AgentIdentity, false>;
      receivedTerms: $ObjectMetadata.Link<PaymentTerms, true>;
      servingEndpoint: $ObjectMetadata.Link<ResourceEndpoint, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'requestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AgentId'
       */
      agentId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EndpointId'
       */
      endpointId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HttpMethod'
       */
      httpMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestId'
       */
      requestId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetUrl'
       */
      targetUrl: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PaymentRequest';
    status: 'ACTIVE';
    titleProperty: 'requestId';
    type: 'object';
    visibility: undefined;
  };
}

export const PaymentRequest = {
  type: 'object',
  apiName: 'PaymentRequest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'requestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PaymentRequest',
  },
} satisfies PaymentRequest & { internalDoNotUseMetadata: { rid: string } } as PaymentRequest;
