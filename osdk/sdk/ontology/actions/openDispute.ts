import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openDispute {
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
    disputedAmount: {
      displayName: 'DisputedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    disputeDescription: {
      displayName: 'DisputeDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disputeId: {
      displayName: 'DisputeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disputeType: {
      displayName: 'DisputeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
   * Opens a new dispute record for intake; no automated party decides the dispute.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly disputedAmount: ActionParam.PrimitiveType<'double'>;

    readonly disputeDescription: ActionParam.PrimitiveType<'string'>;

    readonly disputeId: ActionParam.PrimitiveType<'string'>;

    readonly disputeType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly openedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new dispute record for intake; no automated party decides the dispute.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openDispute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openDispute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new dispute record for intake; no automated party decides the dispute.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currencyCode]
 * @param {ActionParam.PrimitiveType<"double">} disputedAmount
 * @param {ActionParam.PrimitiveType<"string">} disputeDescription
 * @param {ActionParam.PrimitiveType<"string">} disputeId
 * @param {ActionParam.PrimitiveType<"string">} disputeType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [openedAt]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openDispute extends ActionDefinition<openDispute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openDispute';
    description: 'Opens a new dispute record for intake; no automated party decides the dispute.';
    displayName: 'Open Dispute';
    modifiedEntities: {
      DisputeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: openDispute.ParamsDefinition;
    rid: 'ri.action.open-dispute';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-dispute';

    signatures: openDispute.Signatures;
  };
  apiName: 'openDispute';
  type: 'action';
  unsanitizedApiName: 'open-dispute';
  osdkMetadata: typeof $osdkMetadata;
}

export const openDispute: openDispute = {
  apiName: 'openDispute',
  type: 'action',
  unsanitizedApiName: 'open-dispute',
  osdkMetadata: $osdkMetadata,
};
