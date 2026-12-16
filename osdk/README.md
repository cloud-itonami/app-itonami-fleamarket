<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-fleamarket — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-fleamarket-v1`
- **Display Name**: Flea Market C2C Catalogue
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `fleamarketC2cCatalogueToRepositoryAnchor` -> `gov.RepositoryAnchor`, `fleamarketC2cCatalogueToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `Listing` (PK: `entityId`) — A C2C flea-market listing record representing an item offered for sale or auction.
- `Bid` (PK: `entityId`) — A bid record placed by a bidder on an open listing.
- `Seller` (PK: `entityId`) — A registered seller who creates listings on the flea-market catalogue.
- `Bidder` (PK: `entityId`) — A registered bidder who places bids on listings.
- `CatalogueCoverage` (PK: `entityId`) — Aggregated coverage statistics computed across listings and bids.
