import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LandedCostEstimate } from './LandedCostEstimate.js';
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

export namespace TariffRateRow {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hsCode'
    | 'jurisdictionCode'
    | 'rateAsOf'
    | 'ratePercent'
    | 'rateRowId'
    | 'rateSource'
    | 'treatyCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly supportingRateRows: LandedCostEstimate.ObjectSet;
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
     *   display name: 'HsCode'
     */
    readonly hsCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RateAsOf'
     */
    readonly rateAsOf: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RatePercent'
     */
    readonly ratePercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RateRowId'
     */
    readonly rateRowId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RateSource'
     */
    readonly rateSource: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TreatyCode'
     */
    readonly treatyCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TariffRateRow, TariffRateRow.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TariffRateRow.Props = keyof TariffRateRow.Props,
  > = $Osdk.Instance<TariffRateRow, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TariffRateRow.Props = keyof TariffRateRow.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TariffRateRow extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TariffRateRow';
  primaryKeyApiName: 'rateRowId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TariffRateRow.ObjectSet;
    props: TariffRateRow.Props;
    linksType: TariffRateRow.Links;
    strictProps: TariffRateRow.StrictProps;
    requiredProps: 'rateRowId';
    apiName: 'TariffRateRow';
    description: 'An operator-input tariff rate row; every rate must carry a source and an as-of date or it is refused.';
    displayName: 'Tariff Rate Row';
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
      supportingRateRows: $ObjectMetadata.Link<LandedCostEstimate, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'rateRowId';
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
       *   display name: 'HsCode'
       */
      hsCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RateAsOf'
       */
      rateAsOf: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RatePercent'
       */
      ratePercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RateRowId'
       */
      rateRowId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RateSource'
       */
      rateSource: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TreatyCode'
       */
      treatyCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TariffRateRow';
    status: 'ACTIVE';
    titleProperty: 'rateRowId';
    type: 'object';
    visibility: undefined;
  };
}

export const TariffRateRow = {
  type: 'object',
  apiName: 'TariffRateRow',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'rateRowId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TariffRateRow',
  },
} satisfies TariffRateRow & { internalDoNotUseMetadata: { rid: string } } as TariffRateRow;
