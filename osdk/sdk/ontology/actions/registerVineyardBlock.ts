import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerVineyardBlock {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaHectares: {
      displayName: 'AreaHectares';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    blockCode: {
      displayName: 'BlockCode';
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
    grapeVariety: {
      displayName: 'GrapeVariety';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHarvestDate: {
      displayName: 'LastHarvestDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    soilType: {
      displayName: 'SoilType';
      multiplicity: false;
      nullable: false;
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
   * Create a new vineyard block record with soil, variety, and area metadata.
   */
  export interface Params {
    readonly areaHectares?: ActionParam.PrimitiveType<'double'> | null;

    readonly blockCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grapeVariety: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHarvestDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly soilType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new vineyard block record with soil, variety, and area metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerVineyardBlock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerVineyardBlock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new vineyard block record with soil, variety, and area metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [areaHectares]
 * @param {ActionParam.PrimitiveType<"string">} blockCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} grapeVariety
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHarvestDate]
 * @param {ActionParam.PrimitiveType<"string">} soilType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerVineyardBlock extends ActionDefinition<registerVineyardBlock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerVineyardBlock';
    description: 'Create a new vineyard block record with soil, variety, and area metadata.';
    displayName: 'Register Vineyard Block';
    modifiedEntities: {
      VineyardBlock: {
        created: true;
        modified: false;
      };
    };
    parameters: registerVineyardBlock.ParamsDefinition;
    rid: 'ri.action.register-vineyard-block';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-vineyard-block';

    signatures: registerVineyardBlock.Signatures;
  };
  apiName: 'registerVineyardBlock';
  type: 'action';
  unsanitizedApiName: 'register-vineyard-block';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerVineyardBlock: registerVineyardBlock = {
  apiName: 'registerVineyardBlock',
  type: 'action',
  unsanitizedApiName: 'register-vineyard-block',
  osdkMetadata: $osdkMetadata,
};
