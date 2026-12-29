# Catalog Validation — Software Catalog

## Purpose

The catalog validator checks structural integrity without treating missing editorial information as a programming error. It is intentionally dependency-free and runs against the typed product records.

## Current integration

`data/products.ts` calls `assertValidProductCatalog(products)` after defining the records. Structural errors therefore fail fast when the catalog module is loaded, including during a production build. Warnings do not block the application.

## Error checks

- Missing or duplicate product IDs.
- Missing, malformed or duplicate slugs.
- Unsupported category, development status or commercial status.
- Missing declared default-language content or required default-language text.
- Invalid media paths and resource URLs.
- Missing or duplicate IDs in media, resources and structured evidence.
- Invalid evidence dates.

## Warning checks

- Missing secondary-language translation.
- Missing cover image.
- Empty feature list.
- Missing technical version, architecture, technologies or compatibility.
- Missing media alternative text.
- No public product resources.
- Stable status without recorded evidence.

Warnings identify incomplete catalog content; they do not claim the product is defective. For example, an empty cover image can be acceptable while a product is awaiting its visual assets.

## URL policy

- Local public assets use root-relative paths, such as `/images/products/example/cover.webp`.
- External resources must use `http://` or `https://`.
- Protocol-relative URLs, `javascript:`, `data:` and arbitrary schemes are rejected.

## How to add a product

1. Add the record to `data/products.ts` using the `Product` type.
2. Use a unique ID and URL-safe slug.
3. Provide required default-language content.
4. Use only supported category and lifecycle values.
5. Add real asset paths and approved resource URLs when available.
6. Leave optional information empty or omit it when it is not confirmed; the validator will report applicable warnings.
7. Run `npm run lint` and `npm run build`.

## Current limitations

The validator checks URL and path syntax, not whether remote links respond or local files physically exist. It does not verify that product claims are true. Those checks require repository inspection, browser testing or human review and belong to product-level verification.
