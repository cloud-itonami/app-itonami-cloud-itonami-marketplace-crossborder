import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceBorderPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualArrival: {
      displayName: 'ActualArrival';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    credentialId: {
      displayName: 'CredentialId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    destinationJurisdiction: {
      displayName: 'DestinationJurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disputeId: {
      displayName: 'DisputeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedArrival: {
      displayName: 'EstimatedArrival';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    estimateId: {
      displayName: 'EstimateId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isCleared: {
      displayName: 'IsCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    originJurisdiction: {
      displayName: 'OriginJurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalId: {
      displayName: 'ProposalId';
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
   * Advances the current phase of a border operation through the operation graph.
   */
  export interface Params {
    readonly actualArrival?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly credentialId?: ActionParam.PrimitiveType<'string'> | null;

    readonly currentPhase: ActionParam.PrimitiveType<'string'>;

    readonly destinationJurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly disputeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedArrival?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly estimateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly originJurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances the current phase of a border operation through the operation graph.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceBorderPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceBorderPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advances the current phase of a border operation through the operation graph.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [actualArrival]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [credentialId]
 * @param {ActionParam.PrimitiveType<"string">} currentPhase
 * @param {ActionParam.PrimitiveType<"string">} destinationJurisdiction
 * @param {ActionParam.PrimitiveType<"string">} [disputeId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [estimatedArrival]
 * @param {ActionParam.PrimitiveType<"string">} [estimateId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCleared]
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"string">} originJurisdiction
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceBorderPhase extends ActionDefinition<advanceBorderPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceBorderPhase';
    description: 'Advances the current phase of a border operation through the operation graph.';
    displayName: 'Advance Border Phase';
    modifiedEntities: {
      BorderOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceBorderPhase.ParamsDefinition;
    rid: 'ri.action.advance-border-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-border-phase';

    signatures: advanceBorderPhase.Signatures;
  };
  apiName: 'advanceBorderPhase';
  type: 'action';
  unsanitizedApiName: 'advance-border-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceBorderPhase: advanceBorderPhase = {
  apiName: 'advanceBorderPhase',
  type: 'action',
  unsanitizedApiName: 'advance-border-phase',
  osdkMetadata: $osdkMetadata,
};
