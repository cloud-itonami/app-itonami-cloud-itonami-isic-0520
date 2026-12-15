import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logProductionRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    calorificValue: {
      displayName: 'CalorificValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    extractedTonnage: {
      displayName: 'ExtractedTonnage';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    moistureContent: {
      displayName: 'MoistureContent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    shiftDate: {
      displayName: 'ShiftDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftLead: {
      displayName: 'ShiftLead';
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
   * Create a new lignite production record for a given shift, capturing tonnage, moisture, and calorific value.
   */
  export interface Params {
    readonly calorificValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractedTonnage: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly moistureContent: ActionParam.PrimitiveType<'double'>;

    readonly shiftDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftLead?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new lignite production record for a given shift, capturing tonnage, moisture, and calorific value.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logProductionRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logProductionRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new lignite production record for a given shift, capturing tonnage, moisture, and calorific value.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [calorificValue]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} extractedTonnage
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"double">} moistureContent
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftDate
 * @param {ActionParam.PrimitiveType<"string">} [shiftLead]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logProductionRecord extends ActionDefinition<logProductionRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logProductionRecord';
    description: 'Create a new lignite production record for a given shift, capturing tonnage, moisture, and calorific value.';
    displayName: 'Log Production Record';
    modifiedEntities: {
      LigniteProductionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logProductionRecord.ParamsDefinition;
    rid: 'ri.action.log-production-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-production-record';

    signatures: logProductionRecord.Signatures;
  };
  apiName: 'logProductionRecord';
  type: 'action';
  unsanitizedApiName: 'log-production-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logProductionRecord: logProductionRecord = {
  apiName: 'logProductionRecord',
  type: 'action',
  unsanitizedApiName: 'log-production-record',
  osdkMetadata: $osdkMetadata,
};
