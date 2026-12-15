import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeLandedCost {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currencyCode: {
      displayName: 'CurrencyCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    dutyAmount: {
      displayName: 'DutyAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimateId: {
      displayName: 'EstimateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    freightAmount: {
      displayName: 'FreightAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    handlingAmount: {
      displayName: 'HandlingAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    rateRowId: {
      displayName: 'RateRowId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalLandedCost: {
      displayName: 'TotalLandedCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Computes a landed cost estimate for a border operation using attributed tariff rate rows.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly dutyAmount: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimateId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly freightAmount: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handlingAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly rateRowId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalLandedCost: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes a landed cost estimate for a border operation using attributed tariff rate rows.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeLandedCost.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeLandedCost.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Computes a landed cost estimate for a border operation using attributed tariff rate rows.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currencyCode]
 * @param {ActionParam.PrimitiveType<"double">} dutyAmount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} estimateId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} freightAmount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [handlingAmount]
 * @param {ActionParam.PrimitiveType<"string">} [rateRowId]
 * @param {ActionParam.PrimitiveType<"double">} totalLandedCost
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeLandedCost extends ActionDefinition<computeLandedCost.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeLandedCost';
    description: 'Computes a landed cost estimate for a border operation using attributed tariff rate rows.';
    displayName: 'Compute Landed Cost';
    modifiedEntities: {
      LandedCostEstimate: {
        created: true;
        modified: false;
      };
    };
    parameters: computeLandedCost.ParamsDefinition;
    rid: 'ri.action.compute-landed-cost';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-landed-cost';

    signatures: computeLandedCost.Signatures;
  };
  apiName: 'computeLandedCost';
  type: 'action';
  unsanitizedApiName: 'compute-landed-cost';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeLandedCost: computeLandedCost = {
  apiName: 'computeLandedCost',
  type: 'action',
  unsanitizedApiName: 'compute-landed-cost',
  osdkMetadata: $osdkMetadata,
};
