import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PaymentRequest } from './PaymentRequest.js';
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

export namespace ResourceEndpoint {
  export type PropertyKeys =
    | 'acceptsProofs'
    | 'createdAt'
    | 'egressPermitted'
    | 'endpointId'
    | 'executionMode'
    | 'governanceStatus'
    | 'registeredAt'
    | 'requiresPayment'
    | 'updatedAt'
    | 'url'
    | 'validationDigest';

  export interface Links {
    readonly servedRequests: PaymentRequest.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AcceptsProofs'
     */
    readonly acceptsProofs: $PropType['boolean'] | undefined;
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
    readonly endpointId: $PropType['string'];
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
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresPayment'
     */
    readonly requiresPayment: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Url'
     */
    readonly url: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ResourceEndpoint, ResourceEndpoint.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResourceEndpoint.Props = keyof ResourceEndpoint.Props,
  > = $Osdk.Instance<ResourceEndpoint, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResourceEndpoint.Props = keyof ResourceEndpoint.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ResourceEndpoint extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ResourceEndpoint';
  primaryKeyApiName: 'endpointId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ResourceEndpoint.ObjectSet;
    props: ResourceEndpoint.Props;
    linksType: ResourceEndpoint.Links;
    strictProps: ResourceEndpoint.StrictProps;
    requiredProps: 'endpointId';
    apiName: 'ResourceEndpoint';
    description: 'A server endpoint that participates in the x402 payment flow, either requiring or accepting payments.';
    displayName: 'Resource Endpoint';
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
      servedRequests: $ObjectMetadata.Link<PaymentRequest, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'endpointId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AcceptsProofs'
       */
      acceptsProofs: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      endpointId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresPayment'
       */
      requiresPayment: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Url'
       */
      url: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ResourceEndpoint';
    status: 'ACTIVE';
    titleProperty: 'endpointId';
    type: 'object';
    visibility: undefined;
  };
}

export const ResourceEndpoint = {
  type: 'object',
  apiName: 'ResourceEndpoint',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'endpointId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ResourceEndpoint',
  },
} satisfies ResourceEndpoint & { internalDoNotUseMetadata: { rid: string } } as ResourceEndpoint;
