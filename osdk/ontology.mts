import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1920 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRefiningBatch = defineObject({
  apiName: "RefiningBatch",
  displayName: "Refining Batch",
  pluralDisplayName: "Refining Batchs",
  description: "A crude oil or feedstock batch received at the refinery for processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchId: str(),
    feedstockType: str(),
    volumeLiters: dbl(),
    intakeTimestamp: ts(),
    assayVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefinerySafetyAssessment = defineObject({
  apiName: "RefinerySafetyAssessment",
  displayName: "Refinery Safety Assessment",
  pluralDisplayName: "Refinery Safety Assessments",
  description: "Per-jurisdiction regulatory assessment covering process-safety and major-accident-hazard compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentId: str(),
    jurisdictionCode: str(),
    hazardLevel: str(),
    assessmentTimestamp: ts(),
    compliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessingUnit = defineObject({
  apiName: "ProcessingUnit",
  displayName: "Processing Unit",
  pluralDisplayName: "Processing Units",
  description: "A physical refinery unit (cracker, hydroskimmer, reformer, etc.) performing thermal or catalytic processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitId: str(),
    unitType: str(),
    operatingTemperatureCelsius: dbl(),
    operatingPressureBar: dbl(),
    isOnline: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductYieldRecord = defineObject({
  apiName: "ProductYieldRecord",
  displayName: "Product Yield Record",
  pluralDisplayName: "Product Yield Records",
  description: "Recorded yield output from a processing unit for a given batch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    yieldRecordId: str(),
    productType: str(),
    yieldVolumeLiters: dbl(),
    yieldRatePercent: dbl(),
    flareVolumeLiters: dbl(),
    contaminationPpm: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefineryOperator = defineObject({
  apiName: "RefineryOperator",
  displayName: "Refinery Operator",
  pluralDisplayName: "Refinery Operators",
  description: "A qualified human operator authorized to run and supervise refinery processes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    operatorName: str(),
    certificationLevel: str(),
    certifiedSince: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyGovernorDirective = defineObject({
  apiName: "SafetyGovernorDirective",
  displayName: "Safety Governor Directive",
  pluralDisplayName: "Safety Governor Directives",
  description: "A directive issued by the Refinery Safety Governor to enforce process-safety limits or trigger corrective action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    directiveId: str(),
    directiveType: str(),
    issuedTimestamp: ts(),
    acknowledged: bool(),
    severity: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchProcessedByUnit = defineLink({
  apiName: "batchProcessedByUnit",
  one: {
    object: objRefiningBatch,
    metadata: {
      apiName: "processingUnits",
      displayName: "processingUnits",
      pluralDisplayName: "processingUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessingUnit,
    metadata: {
      apiName: "sourceBatches",
      displayName: "sourceBatches",
      pluralDisplayName: "sourceBatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitYieldsProduct = defineLink({
  apiName: "unitYieldsProduct",
  one: {
    object: objProcessingUnit,
    metadata: {
      apiName: "yieldRecords",
      displayName: "yieldRecords",
      pluralDisplayName: "yieldRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductYieldRecord,
    metadata: {
      apiName: "producingUnit",
      displayName: "producingUnit",
      pluralDisplayName: "producingUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitGovernedByDirective = defineLink({
  apiName: "unitGovernedByDirective",
  one: {
    object: objSafetyGovernorDirective,
    metadata: {
      apiName: "governedUnits",
      displayName: "governedUnits",
      pluralDisplayName: "governedUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessingUnit,
    metadata: {
      apiName: "activeDirectives",
      displayName: "activeDirectives",
      pluralDisplayName: "activeDirectives",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorSupervisesUnit = defineLink({
  apiName: "operatorSupervisesUnit",
  one: {
    object: objRefineryOperator,
    metadata: {
      apiName: "supervisedUnits",
      displayName: "supervisedUnits",
      pluralDisplayName: "supervisedUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessingUnit,
    metadata: {
      apiName: "supervisingOperators",
      displayName: "supervisingOperators",
      pluralDisplayName: "supervisingOperators",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentCoversBatch = defineLink({
  apiName: "assessmentCoversBatch",
  one: {
    object: objRefinerySafetyAssessment,
    metadata: {
      apiName: "assessedBatches",
      displayName: "assessedBatches",
      pluralDisplayName: "assessedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefiningBatch,
    metadata: {
      apiName: "coveringAssessment",
      displayName: "coveringAssessment",
      pluralDisplayName: "coveringAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyBatchAssay = defineCreateObjectAction({
  objectType: objRefiningBatch,
  apiName: "verify-batch-assay",
  displayName: "Verify Batch Assay",
  description: "Run assay verification checks on a received batch and mark it as verified or rejected.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchId: reqStr(),
    feedstockType: reqStr(),
    volumeLiters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueSafetyDirective = defineCreateObjectAction({
  objectType: objSafetyGovernorDirective,
  apiName: "issue-safety-directive",
  displayName: "Issue Safety Directive",
  description: "Create a new safety governor directive targeting a processing unit based on sensor readings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    directiveId: reqStr(),
    directiveType: reqStr(),
    issuedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordProductYield = defineCreateObjectAction({
  objectType: objProductYieldRecord,
  apiName: "record-product-yield",
  displayName: "Record Product Yield",
  description: "Log the output yield from a processing unit run including volume, rate, flare, and contamination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    yieldRecordId: reqStr(),
    productType: reqStr(),
    yieldVolumeLiters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeDirective = defineCreateObjectAction({
  objectType: objSafetyGovernorDirective,
  apiName: "acknowledge-directive",
  displayName: "Acknowledge Directive",
  description: "Mark a safety governor directive as acknowledged by the responsible operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    directiveId: reqStr(),
    directiveType: reqStr(),
    issuedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyOperator = defineCreateObjectAction({
  objectType: objRefineryOperator,
  apiName: "certify-operator",
  displayName: "Certify Operator",
  description: "Update an operator's certification level and set the certified-since timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorId: reqStr(),
    operatorName: reqStr(),
    certificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
