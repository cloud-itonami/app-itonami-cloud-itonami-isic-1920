import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordProductYield {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contaminationPpm: {
      displayName: 'ContaminationPpm';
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
    flareVolumeLiters: {
      displayName: 'FlareVolumeLiters';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productType: {
      displayName: 'ProductType';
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
    yieldRatePercent: {
      displayName: 'YieldRatePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    yieldRecordId: {
      displayName: 'YieldRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    yieldVolumeLiters: {
      displayName: 'YieldVolumeLiters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Log the output yield from a processing unit run including volume, rate, flare, and contamination.
   */
  export interface Params {
    readonly contaminationPpm?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flareVolumeLiters?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly productType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldRatePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly yieldRecordId: ActionParam.PrimitiveType<'string'>;

    readonly yieldVolumeLiters: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log the output yield from a processing unit run including volume, rate, flare, and contamination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordProductYield.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordProductYield.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log the output yield from a processing unit run including volume, rate, flare, and contamination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [contaminationPpm]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [flareVolumeLiters]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} productType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [yieldRatePercent]
 * @param {ActionParam.PrimitiveType<"string">} yieldRecordId
 * @param {ActionParam.PrimitiveType<"double">} yieldVolumeLiters
 */
export interface recordProductYield extends ActionDefinition<recordProductYield.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordProductYield';
    description: 'Log the output yield from a processing unit run including volume, rate, flare, and contamination.';
    displayName: 'Record Product Yield';
    modifiedEntities: {
      ProductYieldRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordProductYield.ParamsDefinition;
    rid: 'ri.action.record-product-yield';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-product-yield';

    signatures: recordProductYield.Signatures;
  };
  apiName: 'recordProductYield';
  type: 'action';
  unsanitizedApiName: 'record-product-yield';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordProductYield: recordProductYield = {
  apiName: 'recordProductYield',
  type: 'action',
  unsanitizedApiName: 'record-product-yield',
  osdkMetadata: $osdkMetadata,
};
