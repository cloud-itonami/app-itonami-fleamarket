import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createBid {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amountMicros: {
      displayName: 'AmountMicros';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bidderDid: {
      displayName: 'BidderDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    listingRef: {
      displayName: 'ListingRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Place a bid against an open listing, enforcing FK constraint to open status.
   */
  export interface Params {
    readonly amountMicros: ActionParam.PrimitiveType<'string'>;

    readonly bidderDid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly listingRef: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Place a bid against an open listing, enforcing FK constraint to open status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createBid.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createBid.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Place a bid against an open listing, enforcing FK constraint to open status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} amountMicros
 * @param {ActionParam.PrimitiveType<"string">} bidderDid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} listingRef
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createBid extends ActionDefinition<createBid.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createBid';
    description: 'Place a bid against an open listing, enforcing FK constraint to open status.';
    displayName: 'Create Bid';
    modifiedEntities: {
      Bid: {
        created: true;
        modified: false;
      };
    };
    parameters: createBid.ParamsDefinition;
    rid: 'ri.action.create-bid';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-bid';

    signatures: createBid.Signatures;
  };
  apiName: 'createBid';
  type: 'action';
  unsanitizedApiName: 'create-bid';
  osdkMetadata: typeof $osdkMetadata;
}

export const createBid: createBid = {
  apiName: 'createBid',
  type: 'action',
  unsanitizedApiName: 'create-bid',
  osdkMetadata: $osdkMetadata,
};
