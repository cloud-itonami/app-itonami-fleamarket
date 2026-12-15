import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeCoverage {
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
    entityId: {
      displayName: 'EntityId';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    openListings: {
      displayName: 'OpenListings';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    resolvedBids: {
      displayName: 'ResolvedBids';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    snapshotAt: {
      displayName: 'SnapshotAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalBids: {
      displayName: 'TotalBids';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalListings: {
      displayName: 'TotalListings';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Generate a coverage snapshot aggregating listing and bid counts.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly openListings: ActionParam.PrimitiveType<'integer'>;

    readonly resolvedBids?: ActionParam.PrimitiveType<'integer'> | null;

    readonly snapshotAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalBids: ActionParam.PrimitiveType<'integer'>;

    readonly totalListings: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a coverage snapshot aggregating listing and bid counts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeCoverage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeCoverage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a coverage snapshot aggregating listing and bid counts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} openListings
 * @param {ActionParam.PrimitiveType<"integer">} [resolvedBids]
 * @param {ActionParam.PrimitiveType<"timestamp">} [snapshotAt]
 * @param {ActionParam.PrimitiveType<"integer">} totalBids
 * @param {ActionParam.PrimitiveType<"integer">} totalListings
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeCoverage extends ActionDefinition<computeCoverage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeCoverage';
    description: 'Generate a coverage snapshot aggregating listing and bid counts.';
    displayName: 'Compute Coverage';
    modifiedEntities: {
      CatalogueCoverage: {
        created: true;
        modified: false;
      };
    };
    parameters: computeCoverage.ParamsDefinition;
    rid: 'ri.action.compute-coverage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-coverage';

    signatures: computeCoverage.Signatures;
  };
  apiName: 'computeCoverage';
  type: 'action';
  unsanitizedApiName: 'compute-coverage';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeCoverage: computeCoverage = {
  apiName: 'computeCoverage',
  type: 'action',
  unsanitizedApiName: 'compute-coverage',
  osdkMetadata: $osdkMetadata,
};
