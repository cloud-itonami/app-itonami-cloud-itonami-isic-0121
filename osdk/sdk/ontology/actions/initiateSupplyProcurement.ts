import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateSupplyProcurement {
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
    isReceived: {
      displayName: 'IsReceived';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemDescription: {
      displayName: 'ItemDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderDate: {
      displayName: 'OrderDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    procurementCode: {
      displayName: 'ProcurementCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    unitPrice: {
      displayName: 'UnitPrice';
      multiplicity: false;
      nullable: true;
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
   * Create a new procurement order for vineyard inputs linked to a field operation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReceived?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemDescription: ActionParam.PrimitiveType<'string'>;

    readonly orderDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly procurementCode: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly unitPrice?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new procurement order for vineyard inputs linked to a field operation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateSupplyProcurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateSupplyProcurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new procurement order for vineyard inputs linked to a field operation.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isReceived]
 * @param {ActionParam.PrimitiveType<"string">} itemDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [orderDate]
 * @param {ActionParam.PrimitiveType<"string">} procurementCode
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"double">} [unitPrice]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateSupplyProcurement extends ActionDefinition<initiateSupplyProcurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateSupplyProcurement';
    description: 'Create a new procurement order for vineyard inputs linked to a field operation.';
    displayName: 'Initiate Supply Procurement';
    modifiedEntities: {
      SupplyProcurement: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateSupplyProcurement.ParamsDefinition;
    rid: 'ri.action.initiate-supply-procurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-supply-procurement';

    signatures: initiateSupplyProcurement.Signatures;
  };
  apiName: 'initiateSupplyProcurement';
  type: 'action';
  unsanitizedApiName: 'initiate-supply-procurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateSupplyProcurement: initiateSupplyProcurement = {
  apiName: 'initiateSupplyProcurement',
  type: 'action',
  unsanitizedApiName: 'initiate-supply-procurement',
  osdkMetadata: $osdkMetadata,
};
