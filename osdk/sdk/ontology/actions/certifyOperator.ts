import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyOperator {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certifiedSince: {
      displayName: 'CertifiedSince';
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
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorName: {
      displayName: 'OperatorName';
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
   * Update an operator's certification level and set the certified-since timestamp.
   */
  export interface Params {
    readonly activeStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly certifiedSince?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly operatorName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update an operator's certification level and set the certified-since timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyOperator.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyOperator.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update an operator's certification level and set the certified-since timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeStatus]
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [certifiedSince]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"string">} operatorName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyOperator extends ActionDefinition<certifyOperator.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyOperator';
    description: "Update an operator's certification level and set the certified-since timestamp.";
    displayName: 'Certify Operator';
    modifiedEntities: {
      RefineryOperator: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyOperator.ParamsDefinition;
    rid: 'ri.action.certify-operator';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-operator';

    signatures: certifyOperator.Signatures;
  };
  apiName: 'certifyOperator';
  type: 'action';
  unsanitizedApiName: 'certify-operator';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyOperator: certifyOperator = {
  apiName: 'certifyOperator',
  type: 'action',
  unsanitizedApiName: 'certify-operator',
  osdkMetadata: $osdkMetadata,
};
