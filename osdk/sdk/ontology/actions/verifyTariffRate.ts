import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyTariffRate {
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
    hsCode: {
      displayName: 'HsCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rateAsOf: {
      displayName: 'RateAsOf';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ratePercent: {
      displayName: 'RatePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    rateRowId: {
      displayName: 'RateRowId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rateSource: {
      displayName: 'RateSource';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    treatyCode: {
      displayName: 'TreatyCode';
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
   * Marks a tariff rate row as verified by an operator, confirming its source and as-of date.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hsCode: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly rateAsOf?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ratePercent: ActionParam.PrimitiveType<'double'>;

    readonly rateRowId: ActionParam.PrimitiveType<'string'>;

    readonly rateSource?: ActionParam.PrimitiveType<'string'> | null;

    readonly treatyCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a tariff rate row as verified by an operator, confirming its source and as-of date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyTariffRate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyTariffRate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a tariff rate row as verified by an operator, confirming its source and as-of date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hsCode
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [rateAsOf]
 * @param {ActionParam.PrimitiveType<"double">} ratePercent
 * @param {ActionParam.PrimitiveType<"string">} rateRowId
 * @param {ActionParam.PrimitiveType<"string">} [rateSource]
 * @param {ActionParam.PrimitiveType<"string">} [treatyCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyTariffRate extends ActionDefinition<verifyTariffRate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyTariffRate';
    description: 'Marks a tariff rate row as verified by an operator, confirming its source and as-of date.';
    displayName: 'Verify Tariff Rate';
    modifiedEntities: {
      TariffRateRow: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyTariffRate.ParamsDefinition;
    rid: 'ri.action.verify-tariff-rate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-tariff-rate';

    signatures: verifyTariffRate.Signatures;
  };
  apiName: 'verifyTariffRate';
  type: 'action';
  unsanitizedApiName: 'verify-tariff-rate';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyTariffRate: verifyTariffRate = {
  apiName: 'verifyTariffRate',
  type: 'action',
  unsanitizedApiName: 'verify-tariff-rate',
  osdkMetadata: $osdkMetadata,
};
