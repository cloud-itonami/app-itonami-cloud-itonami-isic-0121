export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0121" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-012-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.vineyardoperationscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0121" as const;
export const ONTOLOGY_DISPLAY_NAME = "Vineyard Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for grape-growing vineyard operations covering block records, field-operation scheduling, supply procurement, and governor-gated decision auditing under ISIC Rev. 4 0121." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/vineyard-operations-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VineyardBlock": "entityId",
  "FieldOperation": "entityId",
  "SupplyProcurement": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId",
  "VineyardOperator": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-vineyard-block": {
    "objectType": "VineyardBlock",
    "primaryKey": "entityId"
  },
  "schedule-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "initiate-supply-procurement": {
    "objectType": "SupplyProcurement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
