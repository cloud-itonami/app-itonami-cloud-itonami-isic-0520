export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0520" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-052-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ligniteminingopscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0520" as const;
export const ONTOLOGY_DISPLAY_NAME = "Lignite Mining Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Back-office ontology for ISIC Rev.4 0520 (Mining of Lignite) covering production logging, maintenance scheduling, safety-concern flagging, and governed decision workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/lignite-mining-ops-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LigniteProductionRecord": "entityId",
  "MaintenanceSchedule": "entityId",
  "SafetyConcernFlag": "entityId",
  "GovernanceDecision": "entityId",
  "MiningPhase": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-record": {
    "objectType": "LigniteProductionRecord",
    "primaryKey": "entityId"
  },
  "approve-maintenance-schedule": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "commit-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "hold-mining-phase": {
    "objectType": "MiningPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
