export const REPO_FULL_NAME = "cloud-itonami/app-itonami-fleamarket" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-fleamarket-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fleamarketc2ccatalogue" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiFleamarket" as const;
export const ONTOLOGY_DISPLAY_NAME = "FleaMarket Public Catalogue" as const;
export const ONTOLOGY_SUMMARY = "C2C flea-market ontology modelling listings, bids, sellers, and catalogue coverage as governed AT PDS records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fleamarket-c2c-catalogue-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Listing": "entityId",
  "Bid": "entityId",
  "Seller": "entityId",
  "Bidder": "entityId",
  "CatalogueCoverage": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-listing": {
    "objectType": "Listing",
    "primaryKey": "entityId"
  },
  "close-listing": {
    "objectType": "Listing",
    "primaryKey": "entityId"
  },
  "create-bid": {
    "objectType": "Bid",
    "primaryKey": "entityId"
  },
  "resolve-bid": {
    "objectType": "Bid",
    "primaryKey": "entityId"
  },
  "compute-coverage": {
    "objectType": "CatalogueCoverage",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
