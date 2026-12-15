import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BorderOperation } from './BorderOperation.js';
import type { TariffRateRow } from './TariffRateRow.js';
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

export namespace LandedCostEstimate {
  export type PropertyKeys =
    | 'createdAt'
    | 'currencyCode'
    | 'dutyAmount'
    | 'egressPermitted'
    | 'estimateId'
    | 'executionMode'
    | 'freightAmount'
    | 'governanceStatus'
    | 'handlingAmount'
    | 'rateRowId'
    | 'totalLandedCost'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly estimate: $SingleLinkAccessor<TariffRateRow>;
    readonly estimates: BorderOperation.ObjectSet;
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
     *   display name: 'CurrencyCode'
     */
    readonly currencyCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DutyAmount'
     */
    readonly dutyAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimateId'
     */
    readonly estimateId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FreightAmount'
     */
    readonly freightAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HandlingAmount'
     */
    readonly handlingAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RateRowId'
     */
    readonly rateRowId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalLandedCost'
     */
    readonly totalLandedCost: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LandedCostEstimate, LandedCostEstimate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LandedCostEstimate.Props = keyof LandedCostEstimate.Props,
  > = $Osdk.Instance<LandedCostEstimate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LandedCostEstimate.Props = keyof LandedCostEstimate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LandedCostEstimate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LandedCostEstimate';
  primaryKeyApiName: 'estimateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LandedCostEstimate.ObjectSet;
    props: LandedCostEstimate.Props;
    linksType: LandedCostEstimate.Links;
    strictProps: LandedCostEstimate.StrictProps;
    requiredProps: 'estimateId';
    apiName: 'LandedCostEstimate';
    description: 'A computed estimate of what an item really costs to land across a border, including duty, freight, and handling.';
    displayName: 'Landed Cost Estimate';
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
      estimate: $ObjectMetadata.Link<TariffRateRow, false>;
      estimates: $ObjectMetadata.Link<BorderOperation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'estimateId';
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
       *   display name: 'CurrencyCode'
       */
      currencyCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DutyAmount'
       */
      dutyAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimateId'
       */
      estimateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FreightAmount'
       */
      freightAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HandlingAmount'
       */
      handlingAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RateRowId'
       */
      rateRowId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalLandedCost'
       */
      totalLandedCost: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.LandedCostEstimate';
    status: 'ACTIVE';
    titleProperty: 'estimateId';
    type: 'object';
    visibility: undefined;
  };
}

export const LandedCostEstimate = {
  type: 'object',
  apiName: 'LandedCostEstimate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'estimateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LandedCostEstimate',
  },
} satisfies LandedCostEstimate & { internalDoNotUseMetadata: { rid: string } } as LandedCostEstimate;
