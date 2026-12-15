import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LandedCostEstimate } from './LandedCostEstimate.js';
import type { HsProposal } from './HsProposal.js';
import type { DisputeRecord } from './DisputeRecord.js';
import type { SellerCredential } from './SellerCredential.js';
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

export namespace BorderOperation {
  export type PropertyKeys =
    | 'actualArrival'
    | 'createdAt'
    | 'credentialId'
    | 'currentPhase'
    | 'destinationJurisdiction'
    | 'disputeId'
    | 'egressPermitted'
    | 'estimatedArrival'
    | 'estimateId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCleared'
    | 'operationId'
    | 'originJurisdiction'
    | 'proposalId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operation: $SingleLinkAccessor<LandedCostEstimate>;
    readonly operationRef3: $SingleLinkAccessor<HsProposal>;
    readonly operationRef4: $SingleLinkAccessor<DisputeRecord>;
    readonly operationRef5: $SingleLinkAccessor<SellerCredential>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActualArrival'
     */
    readonly actualArrival: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CredentialId'
     */
    readonly credentialId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentPhase'
     */
    readonly currentPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationJurisdiction'
     */
    readonly destinationJurisdiction: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisputeId'
     */
    readonly disputeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedArrival'
     */
    readonly estimatedArrival: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimateId'
     */
    readonly estimateId: $PropType['string'] | undefined;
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
     *   display name: 'IsCleared'
     */
    readonly isCleared: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OriginJurisdiction'
     */
    readonly originJurisdiction: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BorderOperation, BorderOperation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BorderOperation.Props = keyof BorderOperation.Props,
  > = $Osdk.Instance<BorderOperation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BorderOperation.Props = keyof BorderOperation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BorderOperation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BorderOperation';
  primaryKeyApiName: 'operationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BorderOperation.ObjectSet;
    props: BorderOperation.Props;
    linksType: BorderOperation.Links;
    strictProps: BorderOperation.StrictProps;
    requiredProps: 'operationId';
    apiName: 'BorderOperation';
    description: 'A cross-border operation tracking the movement of goods through a border checkpoint.';
    displayName: 'Border Operation';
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
      operation: $ObjectMetadata.Link<LandedCostEstimate, false>;
      operationRef3: $ObjectMetadata.Link<HsProposal, false>;
      operationRef4: $ObjectMetadata.Link<DisputeRecord, false>;
      operationRef5: $ObjectMetadata.Link<SellerCredential, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'operationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActualArrival'
       */
      actualArrival: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CredentialId'
       */
      credentialId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentPhase'
       */
      currentPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationJurisdiction'
       */
      destinationJurisdiction: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisputeId'
       */
      disputeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedArrival'
       */
      estimatedArrival: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimateId'
       */
      estimateId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsCleared'
       */
      isCleared: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginJurisdiction'
       */
      originJurisdiction: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.BorderOperation';
    status: 'ACTIVE';
    titleProperty: 'operationId';
    type: 'object';
    visibility: undefined;
  };
}

export const BorderOperation = {
  type: 'object',
  apiName: 'BorderOperation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'operationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BorderOperation',
  },
} satisfies BorderOperation & { internalDoNotUseMetadata: { rid: string } } as BorderOperation;
