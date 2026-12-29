# Product Model — Software Catalog

## 1. Purpose

This document describes the product data contract used by the catalog and its product detail pages. Product records are maintained in `data/products.ts` and typed through `types/product.ts`.

The model supports a hybrid catalog and technical portfolio: commercial presentation and technical documentation share one product record, while product-specific showcases remain optional presentation components.

## 2. Main product fields

| Field | Required in the current contract | Purpose |
|---|---:|---|
| `id` | Yes | Stable internal identifier. |
| `slug` | Yes | URL identifier. |
| `category` | Yes | Product category from the supported category union. |
| `tags` | Optional | Additional searchable labels. |
| `content` | Yes | Localized product copy. |
| `technical` | Yes | Version, technologies, compatibility, architecture, and evidence. |
| `lifecycle` | Yes | Independent development and commercial states. |
| `media` | Yes | Cover and visual accent; gallery data may be optional. |
| `resources` | Yes | Legacy shortcut URLs and optional resource collection. |
| `limitations` | Yes | Known limitations or explicit pending work. |
| `useCases` | Yes | Supported use cases. |
| `nextSteps` | Yes | Planned or outstanding work. |

The exact TypeScript definitions in `types/product.ts` are authoritative if this document and the code ever diverge.

## 3. Localized content

Product content declares a `defaultLocale` and localized content for `es` and/or `en`. The second language may be absent from an individual record; missing translations are treated as editorial incompleteness rather than silently invented content.

The `getProductContent` helper resolves content for the requested locale and supports fallback behavior. Optional fields such as `problemSolved` and `targetAudience` should only be populated when the product's purpose and audience are supported by available information.

## 4. Technical information

Technical maturity and commercial availability are independent. Do not infer one from the other.

- **`version`:** use a verified version or an explicit pending value.
- **`technologies`:** list technologies actually used by the current implementation, not planned technologies.
- **`compatibility`:** record tested or documented environments.
- **`architecture`:** distinguish current implementation from historical information.
- **`evidence`:** retain concise evidence strings for compatibility with existing records.
- **`requirements`:** optional runtime or environment requirements.
- **`evidenceDetails`:** optional structured evidence with a type, description, and, when available, a reference and verification date.

Do not convert an intention, old test, or historical note into a claim about the current implementation without checking the relevant source.



## 5. Media

`coverImage` remains the existing cover path. Optional `gallery` entries support the media types declared by the TypeScript contract, including cover, screenshot, diagram, and gallery media.

A media `src` should point to a local public asset or an explicitly approved external asset. Alternative text should describe the image meaningfully.

### Suggested local convention

Product media should be organized under `public/images/products/`, with a dedicated directory for each product:

```text
public/
└── images/
    └── products/
        └── <product-slug>/
            ├── cover.webp
            └── gallery/
                ├── screenshot-01.webp
                └── diagram-01.webp
```

Example cover reference:

```ts
coverImage: "/images/products/arcadia-academia/cover.webp"
```

Example gallery entry:

```ts
{
  id: "dashboard-overview",
  src: "/images/products/arcadia-academia/gallery/screenshot-01.webp",
  alt: "Product dashboard overview",
  type: "screenshot",
}
```

Only configure a media reference when the corresponding asset exists and is approved for public presentation. Do not use placeholder graphics as evidence of implemented product functionality.

The current structural validator checks media data and path syntax. It does not confirm that a local asset exists on disk.


## 6. Resources

Legacy `demoUrl`, `documentationUrl`, and `repositoryUrl` fields remain supported. New resources can use the optional `items` collection with a stable `id`, readable `label`, `url`, `type`, and optional `description`.

Only add links that exist and are intended to be public. A syntactically valid URL is not proof that the destination is reachable.

## 7. Lifecycle vocabulary

### Development status

- `concept`: concept or scope definition.
- `prototype`: experimental implementation or prototype.
- `in-development`: active implementation.
- `stable`: stable version with supporting verification.
- `archived`: no longer actively developed.

### Commercial status

- `not-available`: not offered commercially.
- `available-on-request`: availability is handled by contact.
- `available`: offered for acquisition or use under the owner's terms.
- `unavailable`: explicitly unavailable.

A stable product may still be commercially unavailable. A prototype may have a documented use case without being offered commercially.

## 8. Implemented structural validation

The runtime validator is implemented in `lib/catalog/validate-products.ts`. It exports `validateProductCatalog` and `assertValidProductCatalog`; the product data module invokes the assertion after declaring the product array.

The validator checks, among other structural rules: empty-catalog warning; required and unique product IDs; required, format-valid, and unique slugs; supported category and lifecycle status values; valid default locale and required content for that locale; required localized content fields; missing secondary-language content as a warning; product feature arrays and empty-feature warnings; technical metadata gaps such as version, technologies, and compatibility; cover path presence and URL/root-relative path syntax; media and resource identifiers and required fields; evidence identifiers, descriptions, types, and ISO verification dates; warnings for stable products without supporting evidence; and warnings when no public resources are listed.

Structural errors are distinguished from editorial warnings. Warnings identify missing or incomplete catalog information and do not automatically mean that the product is broken.

## 9. Validation boundaries

The validator does not perform external network requests, confirm that remote URLs respond, inspect the contents of source repositories, check local media-file existence, or execute product workflows.

Therefore, a structurally valid catalog is not proof that every product works; a valid URL string is not proof of a reachable resource; a configured media path is not proof that the file exists; and an evidence record is only as strong as the source and verification it describes.

Use separate manual, automated, and source-repository checks when stronger product-level assurance is required.

## 10. Product onboarding checklist

1. Choose a unique `id` and `slug`.
2. Select an existing category.
3. Add localized content and preserve the declared default language.
4. Record only confirmed technologies, compatibility, and requirements.
5. Set development and commercial status independently.
6. Add a cover and optional gallery assets with useful alternative text.
7. Add only existing, approved resource URLs.
8. Record limitations, use cases, and next steps.
9. Add structured evidence when a claim can be traced to a test, document, repository, or manual review.
10. Review the product in both `/es` and `/en`, including fallback behavior.
11. Add its slug to `publishedProductSlugs` only after a separate publication review.
