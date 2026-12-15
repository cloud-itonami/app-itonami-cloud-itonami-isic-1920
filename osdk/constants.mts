export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1920" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-192-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.petroleumrefiningisic1920" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1920" as const;
export const ONTOLOGY_DISPLAY_NAME = "Petroleum Refining Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 1920 petroleum refining covering batch intake, refinery safety governance, unit processing, and product yield for a community refiner." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/petroleum-refining-isic-1920-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RefiningBatch": "entityId",
  "RefinerySafetyAssessment": "entityId",
  "ProcessingUnit": "entityId",
  "ProductYieldRecord": "entityId",
  "RefineryOperator": "entityId",
  "SafetyGovernorDirective": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-batch-assay": {
    "objectType": "RefiningBatch",
    "primaryKey": "entityId"
  },
  "issue-safety-directive": {
    "objectType": "SafetyGovernorDirective",
    "primaryKey": "entityId"
  },
  "record-product-yield": {
    "objectType": "ProductYieldRecord",
    "primaryKey": "entityId"
  },
  "acknowledge-directive": {
    "objectType": "SafetyGovernorDirective",
    "primaryKey": "entityId"
  },
  "certify-operator": {
    "objectType": "RefineryOperator",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
