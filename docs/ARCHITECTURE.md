# Software Catalog — Architecture

## 1. Product scope

Software Catalog is a bilingual, owner-managed catalog and technical portfolio for independently developed digital products.

The application presents a curated public selection from a larger local product inventory. The public selection is configured in `data/catalog.ts`; records in `data/products.ts` are not automatically public merely because they exist in the inventory.

The current release is a catalog/portfolio. It does not implement external seller accounts, a shopping cart, checkout, payment processing, or a remote content-management system.

## 2. Application structure

The application is organized into four responsibility areas:

1. **Presentation — `app/` and `components/`**: Next.js route segments and layouts, catalog and product pages, and reusable layout, theme, product, media, and showcase components.
2. **Application logic — `lib/`**: localization, localized product-content resolution, catalog search and operations, and product catalog validation.
3. **Domain contracts — `types/`**: product, locale, lifecycle, media, and resource TypeScript contracts.
4. **Content and configuration — `data/` and optional `public/`**: product records, categories, translations, public catalog selection, and static assets when required.

Components should consume typed data rather than duplicate product-specific facts in presentation code. Product-specific interactive demonstrations remain optional presentation modules.

## 3. Routing and layouts

The application has two layout entry points:

- `app/(root)/layout.tsx` provides the root layout for the non-localized route group.
- `app/[locale]/layout.tsx` handles localized routes, validates the locale through `isLocale`, and generates static locale parameters for `es` and `en`.

The localized layout loads the global stylesheet, applies the theme provider, and initializes the theme before the page is displayed. The theme preference is read from local storage when available; otherwise the browser's color-scheme preference is used.

Localized catalog routes use `/es` and `/en`. Product detail routes follow `/[locale]/products/[slug]`.

## 4. Content flow

`data/products.ts` → typed product records → `data/catalog.ts` public selection → catalog/search and locale helpers → catalog cards and product detail routes → optional product showcase components.

`data/catalog.ts` defines `publishedProductSlugs`, derives `publishedProducts`, and exposes `getProductBySlug`. Public product resolution therefore uses the curated selection rather than the complete source inventory.

## 5. Catalog exploration

Catalog search and filtering are separated from product data. The search operation is implemented in `lib/catalog/search-products.ts`; interactive control state belongs to the catalog explorer interface.

The catalog configuration in `data/catalog.ts` determines which product slugs are public and featured. Category definitions are maintained separately in `data/categories.ts`.

## 6. Product detail pages

The dynamic product route composes modular components from `components/products/detail/`. Media galleries and resource collections are optional. When product records do not provide those elements, the interface should communicate that information is pending rather than fabricate assets or links.

Showcase components are optional and should not be treated as required fields in every product record.

## 7. Validation

`lib/catalog/validate-products.ts` exports `validateProductCatalog` and `assertValidProductCatalog`. `data/products.ts` invokes the assertion for the product inventory.

The validator checks structural properties such as required and unique identifiers, slug format and uniqueness, allowed category and lifecycle values, default localized content, media/resource/evidence structure, and URL syntax.

Structural errors are treated as errors and can stop catalog loading/build execution. Editorial gaps are reported as warnings and do not necessarily prevent rendering.

The validator does **not** make network requests to confirm external URLs, check that local media files exist on disk, run end-to-end or manual product tests, or prove that historical product descriptions still match the latest source project.

A successful structural validation must not be described as independent functional verification of every catalog product.

## 8. Release constraints

- Spanish and English localized routes.
- Locally maintained, typed product content.
- Curated public product selection.
- Independent technical and commercial lifecycle states.
- No required remote database or CMS.
- No external seller accounts, cart, checkout, or payment processing.
- Claims should distinguish verified evidence from historical information and pending work.

## 9. Extension principles

Prefer additive, backward-compatible changes to the product contract. Introduce a component or module when it owns reusable behavior, meaningful complexity, or a clear domain responsibility. Avoid abstractions without a concrete use case.

Keep content, domain contracts, application logic, and presentation responsibilities separate. Do not add a new product to the public selection until its content and publication status have been reviewed.
