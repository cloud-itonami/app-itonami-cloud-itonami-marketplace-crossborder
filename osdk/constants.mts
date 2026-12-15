export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-marketplace-crossborder" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-marketpl-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marketplacecrossborderdispute" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiMarketplaceCro" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cross-Border Landed Cost & Dispute Intake" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking what an item really costs to land across a border and what to do when the buyer says it went wrong, with no automated party filing a declaration or deciding a dispute." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/marketplace-crossborder-dispute-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LandedCostEstimate": "estimateId",
  "TariffRateRow": "rateRowId",
  "HsProposal": "proposalId",
  "DisputeRecord": "disputeId",
  "BorderOperation": "operationId",
  "SellerCredential": "credentialId"
} as const;
export const ACTION_BINDINGS = {
  "compute-landed-cost": {
    "objectType": "LandedCostEstimate",
    "primaryKey": "estimateId"
  },
  "submit-hs-proposal": {
    "objectType": "HsProposal",
    "primaryKey": "proposalId"
  },
  "open-dispute": {
    "objectType": "DisputeRecord",
    "primaryKey": "disputeId"
  },
  "verify-tariff-rate": {
    "objectType": "TariffRateRow",
    "primaryKey": "rateRowId"
  },
  "advance-border-phase": {
    "objectType": "BorderOperation",
    "primaryKey": "operationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
