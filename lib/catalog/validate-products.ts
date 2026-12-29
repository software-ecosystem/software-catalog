import type {
  CommercialStatus,
  DevelopmentStatus,
  Product,
  ProductCategory,
} from "@/types/product";

export type CatalogDiagnosticSeverity = "error" | "warning";

export type CatalogDiagnostic = {
  severity: CatalogDiagnosticSeverity;
  code: string;
  productId?: string;
  path: string;
  message: string;
};

export type CatalogValidationResult = {
  valid: boolean;
  diagnostics: CatalogDiagnostic[];
  errorCount: number;
  warningCount: number;
};

const PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  "web-app",
  "desktop-software",
  "digital-tools",
  "code-templates",
];

const DEVELOPMENT_STATUSES: readonly DevelopmentStatus[] = [
  "concept",
  "prototype",
  "in-development",
  "stable",
  "archived",
];

const COMMERCIAL_STATUSES: readonly CommercialStatus[] = [
  "not-available",
  "available-on-request",
  "available",
  "unavailable",
];

const MEDIA_TYPES = ["cover", "screenshot", "diagram", "gallery"] as const;
const RESOURCE_TYPES = ["demo", "documentation", "repository", "download", "external"] as const;
const EVIDENCE_TYPES = ["test", "document", "repository", "manual-review"] as const;

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const LOCAL_PATH_PATTERN = /^\/(?!\/)[^\\]*$/;

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidUrlOrLocalPath(value: string): boolean {
  if (LOCAL_PATH_PATTERN.test(value)) return true;

  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(value)) return false;
  return !Number.isNaN(Date.parse(value));
}

/**
 * Validates catalog structure and reports incomplete content separately.
 * Warnings are editorial follow-ups; errors indicate invalid catalog data.
 */
export function validateProductCatalog(
  products: readonly Product[],
): CatalogValidationResult {
  const diagnostics: CatalogDiagnostic[] = [];
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();

  const add = (
    severity: CatalogDiagnosticSeverity,
    code: string,
    path: string,
    message: string,
    productId?: string,
  ) => {
    diagnostics.push({ severity, code, path, message, productId });
  };

  if (products.length === 0) {
    add("warning", "CATALOG_EMPTY", "products", "The catalog has no product records.");
  }

  products.forEach((product, index) => {
    const base = `products[${index}]`;
    const productId = isNonEmptyString(product?.id) ? product.id : undefined;

    if (!isNonEmptyString(product?.id)) {
      add("error", "PRODUCT_ID_REQUIRED", `${base}.id`, "Product ID is required.");
    } else if (seenIds.has(product.id)) {
      add("error", "PRODUCT_ID_DUPLICATE", `${base}.id`, `Duplicate product ID: ${product.id}.`, product.id);
    } else {
      seenIds.add(product.id);
    }

    if (!isNonEmptyString(product?.slug)) {
      add("error", "PRODUCT_SLUG_REQUIRED", `${base}.slug`, "Product slug is required.", productId);
    } else {
      if (!SLUG_PATTERN.test(product.slug)) {
        add("error", "PRODUCT_SLUG_INVALID", `${base}.slug`, "Slug must use lowercase letters, numbers and single hyphens.", productId);
      }
      if (seenSlugs.has(product.slug)) {
        add("error", "PRODUCT_SLUG_DUPLICATE", `${base}.slug`, `Duplicate product slug: ${product.slug}.`, productId);
      } else {
        seenSlugs.add(product.slug);
      }
    }

    if (!PRODUCT_CATEGORIES.includes(product.category)) {
      add("error", "PRODUCT_CATEGORY_INVALID", `${base}.category`, "Product category is not supported.", productId);
    }

    if (!DEVELOPMENT_STATUSES.includes(product.lifecycle?.developmentStatus)) {
      add("error", "DEVELOPMENT_STATUS_INVALID", `${base}.lifecycle.developmentStatus`, "Development status is not supported.", productId);
    }

    if (!COMMERCIAL_STATUSES.includes(product.lifecycle?.commercialStatus)) {
      add("error", "COMMERCIAL_STATUS_INVALID", `${base}.lifecycle.commercialStatus`, "Commercial status is not supported.", productId);
    }

    const content = product.content;
    if (!content || (content.defaultLocale !== "es" && content.defaultLocale !== "en")) {
      add("error", "DEFAULT_LOCALE_INVALID", `${base}.content.defaultLocale`, "Default locale must be es or en.", productId);
    } else {
      const defaultContent = content[content.defaultLocale];
      if (!defaultContent) {
        add("error", "DEFAULT_CONTENT_MISSING", `${base}.content.${content.defaultLocale}`, "The declared default language content is missing.", productId);
      } else {
        for (const field of ["name", "tagline", "shortDescription", "description"] as const) {
          if (!isNonEmptyString(defaultContent[field])) {
            add("error", "CONTENT_FIELD_REQUIRED", `${base}.content.${content.defaultLocale}.${field}`, `Required content field '${field}' is empty.`, productId);
          }
        }
        if (!Array.isArray(defaultContent.features)) {
          add("error", "FEATURES_INVALID", `${base}.content.${content.defaultLocale}.features`, "Features must be an array.", productId);
        } else if (defaultContent.features.length === 0) {
          add("warning", "FEATURES_EMPTY", `${base}.content.${content.defaultLocale}.features`, "No product features have been documented.", productId);
        }
      }

      const secondaryLocale = content.defaultLocale === "es" ? "en" : "es";
      if (!content[secondaryLocale]) {
        add("warning", "TRANSLATION_MISSING", `${base}.content.${secondaryLocale}`, `Translation to '${secondaryLocale}' is missing; the UI may use the default language fallback.`, productId);
      }
    }

    if (!isNonEmptyString(product.technical?.version)) {
      add("warning", "VERSION_PENDING", `${base}.technical.version`, "Version is empty or not documented.", productId);
    }
    if (!isNonEmptyString(product.technical?.architecture)) {
      add("warning", "ARCHITECTURE_PENDING", `${base}.technical.architecture`, "Technical architecture is not documented.", productId);
    }
    if (!Array.isArray(product.technical?.technologies) || product.technical.technologies.length === 0) {
      add("warning", "TECHNOLOGIES_PENDING", `${base}.technical.technologies`, "No confirmed technologies are listed.", productId);
    }
    if (!Array.isArray(product.technical?.compatibility) || product.technical.compatibility.length === 0) {
      add("warning", "COMPATIBILITY_PENDING", `${base}.technical.compatibility`, "Compatibility has not been documented.", productId);
    }

    if (!isNonEmptyString(product.media?.coverImage)) {
      add("warning", "COVER_MISSING", `${base}.media.coverImage`, "No cover image is configured.", productId);
    } else if (!isValidUrlOrLocalPath(product.media.coverImage)) {
      add("error", "COVER_PATH_INVALID", `${base}.media.coverImage`, "Cover must be an HTTP(S) URL or a root-relative public path.", productId);
    }

    const media = product.media?.gallery ?? [];
    const mediaIds = new Set<string>();
    media.forEach((item, mediaIndex) => {
      const path = `${base}.media.gallery[${mediaIndex}]`;
      if (!isNonEmptyString(item.id)) {
        add("error", "MEDIA_ID_REQUIRED", `${path}.id`, "Media ID is required.", productId);
      } else if (mediaIds.has(item.id)) {
        add("error", "MEDIA_ID_DUPLICATE", `${path}.id`, `Duplicate media ID: ${item.id}.`, productId);
      } else {
        mediaIds.add(item.id);
      }
      if (!isNonEmptyString(item.src) || !isValidUrlOrLocalPath(item.src)) {
        add("error", "MEDIA_SOURCE_INVALID", `${path}.src`, "Media source must be a valid HTTP(S) URL or root-relative public path.", productId);
      }
      if (!MEDIA_TYPES.includes(item.type)) {
        add("error", "MEDIA_TYPE_INVALID", `${path}.type`, "Media type is not supported.", productId);
      }
      if (!isNonEmptyString(item.alt)) {
        add("warning", "MEDIA_ALT_MISSING", `${path}.alt`, "Media should have descriptive alternative text.", productId);
      }
    });

    const resources = product.resources?.items ?? [];
    const resourceIds = new Set<string>();
    resources.forEach((resource, resourceIndex) => {
      const path = `${base}.resources.items[${resourceIndex}]`;
      if (!isNonEmptyString(resource.id)) {
        add("error", "RESOURCE_ID_REQUIRED", `${path}.id`, "Resource ID is required.", productId);
      } else if (resourceIds.has(resource.id)) {
        add("error", "RESOURCE_ID_DUPLICATE", `${path}.id`, `Duplicate resource ID: ${resource.id}.`, productId);
      } else {
        resourceIds.add(resource.id);
      }
      if (!isNonEmptyString(resource.label)) {
        add("error", "RESOURCE_LABEL_REQUIRED", `${path}.label`, "Resource label is required.", productId);
      }
      if (!isNonEmptyString(resource.url) || !isValidUrlOrLocalPath(resource.url)) {
        add("error", "RESOURCE_URL_INVALID", `${path}.url`, "Resource URL must be HTTP(S) or a root-relative local path.", productId);
      }
      if (!RESOURCE_TYPES.includes(resource.type)) {
        add("error", "RESOURCE_TYPE_INVALID", `${path}.type`, "Resource type is not supported.", productId);
      }
    });

    const legacyResources = [
      ["demoUrl", product.resources?.demoUrl],
      ["documentationUrl", product.resources?.documentationUrl],
      ["repositoryUrl", product.resources?.repositoryUrl],
    ] as const;
    legacyResources.forEach(([field, value]) => {
      if (value !== undefined && (!isNonEmptyString(value) || !isValidUrlOrLocalPath(value))) {
        add("error", "LEGACY_RESOURCE_URL_INVALID", `${base}.resources.${field}`, `${field} must be a valid HTTP(S) URL or root-relative local path.`, productId);
      }
    });

    const evidence = product.technical?.evidenceDetails ?? [];
    const evidenceIds = new Set<string>();
    evidence.forEach((item, evidenceIndex) => {
      const path = `${base}.technical.evidenceDetails[${evidenceIndex}]`;
      if (!isNonEmptyString(item.id)) {
        add("error", "EVIDENCE_ID_REQUIRED", `${path}.id`, "Evidence ID is required.", productId);
      } else if (evidenceIds.has(item.id)) {
        add("error", "EVIDENCE_ID_DUPLICATE", `${path}.id`, `Duplicate evidence ID: ${item.id}.`, productId);
      } else {
        evidenceIds.add(item.id);
      }
      if (!isNonEmptyString(item.description)) {
        add("error", "EVIDENCE_DESCRIPTION_REQUIRED", `${path}.description`, "Evidence description is required.", productId);
      }
      if (!EVIDENCE_TYPES.includes(item.type)) {
        add("error", "EVIDENCE_TYPE_INVALID", `${path}.type`, "Evidence type is not supported.", productId);
      }
      if (item.verifiedAt && !isValidIsoDate(item.verifiedAt)) {
        add("error", "EVIDENCE_DATE_INVALID", `${path}.verifiedAt`, "Verification date must be a valid ISO date.", productId);
      }
    });

    if (product.lifecycle?.developmentStatus === "stable" &&
      (product.technical?.evidence?.length ?? 0) === 0 && evidence.length === 0) {
      add("warning", "STABLE_WITHOUT_EVIDENCE", `${base}.lifecycle.developmentStatus`, "Stable status has no supporting evidence recorded.", productId);
    }

    if ((product.resources?.items?.length ?? 0) === 0 &&
      !product.resources?.demoUrl &&
      !product.resources?.documentationUrl &&
      !product.resources?.repositoryUrl) {
      add("warning", "RESOURCES_MISSING", `${base}.resources`, "No public resources are currently listed.", productId);
    }
  });

  const errorCount = diagnostics.filter((item) => item.severity === "error").length;
  const warningCount = diagnostics.length - errorCount;

  return {
    valid: errorCount === 0,
    diagnostics,
    errorCount,
    warningCount,
  };
}

/** Throws only for structural errors; incomplete editorial information stays a warning. */
export function assertValidProductCatalog(products: readonly Product[]): void {
  const result = validateProductCatalog(products);
  if (!result.valid) {
    const summary = result.diagnostics
      .filter((item) => item.severity === "error")
      .map((item) => `${item.code} at ${item.path}: ${item.message}`)
      .join("\n");

    throw new Error(`Software Catalog contains invalid product data:\n${summary}`);
  }
}
