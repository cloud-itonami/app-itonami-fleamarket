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
  description: "Common governed interface for cloud-itonami/app-itonami-fleamarket under ADR-2608130100 and ADR-0093.",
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

export const objListing = defineObject({
  apiName: "Listing",
  displayName: "Listing",
  pluralDisplayName: "Listings",
  description: "A C2C flea-market listing (shuppin) published as an AT PDS record with decimal-string pricing in micros.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    description: str(),
    priceMicros: str(),
    currencyCode: str(),
    status: str(),
    closedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBid = defineObject({
  apiName: "Bid",
  displayName: "Bid",
  pluralDisplayName: "Bids",
  description: "An offer (nyuusha) placed against an open listing, stored as an AT PDS record with FK to listing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    listingRef: str(),
    bidderDid: str(),
    amountMicros: str(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeller = defineObject({
  apiName: "Seller",
  displayName: "Seller",
  pluralDisplayName: "Sellers",
  description: "A party who publishes listings on the flea-market catalogue.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    did: str(),
    joinedAt: ts(),
    verified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBidder = defineObject({
  apiName: "Bidder",
  displayName: "Bidder",
  pluralDisplayName: "Bidders",
  description: "A party who places bids on open listings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    did: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogueCoverage = defineObject({
  apiName: "CatalogueCoverage",
  displayName: "Catalogue Coverage",
  pluralDisplayName: "Catalogue Coverages",
  description: "Aggregated statistics snapshot of the public catalogue computed by the coverage function.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    totalListings: int(),
    openListings: int(),
    totalBids: int(),
    resolvedBids: int(),
    snapshotAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkListingHasBid = defineLink({
  apiName: "listingHasBid",
  one: {
    object: objListing,
    metadata: {
      apiName: "bids",
      displayName: "bids",
      pluralDisplayName: "bids",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBid,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSellerPublishesListing = defineLink({
  apiName: "sellerPublishesListing",
  one: {
    object: objSeller,
    metadata: {
      apiName: "listings",
      displayName: "listings",
      pluralDisplayName: "listings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objListing,
    metadata: {
      apiName: "seller",
      displayName: "seller",
      pluralDisplayName: "seller",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBidderPlacesBid = defineLink({
  apiName: "bidderPlacesBid",
  one: {
    object: objBidder,
    metadata: {
      apiName: "placedBids",
      displayName: "placedBids",
      pluralDisplayName: "placedBids",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBid,
    metadata: {
      apiName: "bidder",
      displayName: "bidder",
      pluralDisplayName: "bidder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogueContainsListing = defineLink({
  apiName: "catalogueContainsListing",
  one: {
    object: objCatalogueCoverage,
    metadata: {
      apiName: "cataloguedListings",
      displayName: "cataloguedListings",
      pluralDisplayName: "cataloguedListings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objListing,
    metadata: {
      apiName: "coverageSnapshot",
      displayName: "coverageSnapshot",
      pluralDisplayName: "coverageSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateListing = defineCreateObjectAction({
  objectType: objListing,
  apiName: "create-listing",
  displayName: "Create Listing",
  description: "Publish a new listing record to the AT PDS catalogue with open status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    description: reqStr(),
    priceMicros: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseListing = defineCreateObjectAction({
  objectType: objListing,
  apiName: "close-listing",
  displayName: "Close Listing",
  description: "Transition a listing from open to closed, preventing further bids.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    description: reqStr(),
    priceMicros: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateBid = defineCreateObjectAction({
  objectType: objBid,
  apiName: "create-bid",
  displayName: "Create Bid",
  description: "Place a bid against an open listing, enforcing FK constraint to open status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    listingRef: reqStr(),
    bidderDid: reqStr(),
    amountMicros: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveBid = defineCreateObjectAction({
  objectType: objBid,
  apiName: "resolve-bid",
  displayName: "Resolve Bid",
  description: "Accept or reject a pending bid, updating listing status accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    listingRef: reqStr(),
    bidderDid: reqStr(),
    amountMicros: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeCoverage = defineCreateObjectAction({
  objectType: objCatalogueCoverage,
  apiName: "compute-coverage",
  displayName: "Compute Coverage",
  description: "Generate a coverage snapshot aggregating listing and bid counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    totalListings: reqInt(),
    openListings: reqInt(),
    totalBids: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
