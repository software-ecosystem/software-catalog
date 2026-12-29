
# Software Catalog

**Bilingual catalog and technical portfolio of independently developed digital products.**

Software Catalog is an owner-managed catalog built with Next.js, React, and TypeScript. It presents selected products while keeping technical maturity and commercial availability as separate attributes.

**Current public selection:** ARCADIA Academia, LabNote, and Chispa Desktop. The source inventory contains additional product records that are not currently included in the public catalog.

## Features

- Spanish and English routes (`/es` and `/en`).
- Typed, locally maintained product records.
- Public product selection configured in `data/catalog.ts`.
- Product detail pages at `/[locale]/products/[slug]`.
- Catalog exploration with localized search and filters.
- Separate technical and commercial lifecycle states.
- Light and dark theme support.
- Structural catalog validation with editorial warnings.

## Requirements

- Node.js compatible with the project's Next.js version.
- npm.
- Git for repository workflows.

Exact dependency versions are recorded in `package-lock.json`.

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```

These commands check linting, TypeScript types, and the production build. They do not independently verify the behavior or current state of every product listed in the catalog.

## Project structure

```text
app/          Next.js routes and layouts
components/   Reusable interface components
data/         Product records, categories, translations, catalog configuration
docs/         Architecture and product-model documentation
lib/          Catalog operations, localization, validation and content helpers
types/        TypeScript domain contracts
```

The `public/` directory is optional and is used for static assets when required. It is not included in the current repository snapshot.

## Catalog content

- Product records: `data/products.ts`
- Public product selection: `data/catalog.ts`
- Categories: `data/categories.ts`
- Product contract: `types/product.ts`
- Structural validator: `lib/catalog/validate-products.ts`

Only slugs listed in `publishedProductSlugs` are exposed through the public product lookup and product routes. An entry in the source inventory is not, by itself, a published product.

## Scope and limitations

The current project is a catalog and portfolio. It does not implement external seller accounts, a shopping cart, checkout, payment processing, or a remote CMS.

Product descriptions may include historical or pending information. Consult each product's limitations and evidence before treating a claim as independently verified.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Product model](docs/PRODUCT-MODEL.md)
- [Historical validation snapshot](docs/CURRENT-CATALOG-VALIDATION.md)

## License

No open-source license is declared in this repository at this time. Unless a license is added, the source should not be assumed to grant permission for reuse, redistribution, or commercial exploitation.
