/**
 * Domain model for Software Catalog.
 *
 * Existing product records remain compatible: the new descriptive fields are
 * optional until their information has been verified and documented.
 */

export type ProductCategory =
  | "web-app"
  | "desktop-software"
  | "digital-tools"
  | "code-templates";

export type DevelopmentStatus =
  | "concept"
  | "prototype"
  | "in-development"
  | "stable"
  | "archived";

export type CommercialStatus =
  | "not-available"
  | "available-on-request"
  | "available"
  | "unavailable";

export type ProductContent = {
  name: string;
  tagline: string;
  shortDescription: string;
  description: string;
  features: string[];
  /** Optional explanation of the problem addressed by the product. */
  problemSolved?: string;
  /** Optional audience description; do not infer this without evidence. */
  targetAudience?: string;
};

export type ProductLocalizedContent =
  | { defaultLocale: "es"; es: ProductContent; en?: ProductContent }
  | { defaultLocale: "en"; en: ProductContent; es?: ProductContent };

export type ProductEvidenceType =
  | "test"
  | "document"
  | "repository"
  | "manual-review";

/** A traceable source supporting a product claim or implementation status. */
export type ProductEvidence = {
  id: string;
  description: string;
  type: ProductEvidenceType;
  reference?: string;
  verifiedAt?: string;
};

export type ProductMediaType = "cover" | "screenshot" | "diagram" | "gallery";

export type ProductMedia = {
  id: string;
  src: string;
  alt: string;
  type: ProductMediaType;
};

export type ProductResourceType =
  | "demo"
  | "documentation"
  | "repository"
  | "download"
  | "external";

export type ProductResource = {
  id: string;
  label: string;
  url: string;
  type: ProductResourceType;
  description?: string;
};

export type ProductTechnicalInfo = {
  version: string;
  technologies: string[];
  compatibility: string[];
  architecture: string;
  /** Legacy concise evidence strings, retained for compatibility. */
  evidence: string[];
  /** Optional environment or runtime requirements. */
  requirements?: string[];
  /** Structured evidence can be introduced progressively. */
  evidenceDetails?: ProductEvidence[];
};

export type ProductLifecycle = {
  developmentStatus: DevelopmentStatus;
  commercialStatus: CommercialStatus;
};

export type ProductMediaCollection = {
  /** Existing cover field is retained for current product records. */
  coverImage: string;
  accent: string;
  gallery?: ProductMedia[];
};

export type ProductResources = {
  /** Legacy shortcut fields, retained for existing records. */
  demoUrl?: string;
  documentationUrl?: string;
  repositoryUrl?: string;
  /** Extensible resource list for complete product detail pages. */
  items?: ProductResource[];
};

export type Product = {
  id: string;
  slug: string;
  category: ProductCategory;
  /** Optional searchable labels. */
  tags?: string[];
  content: ProductLocalizedContent;
  technical: ProductTechnicalInfo;
  lifecycle: ProductLifecycle;
  media: ProductMediaCollection;
  resources: ProductResources;
  limitations: string[];
  useCases: string[];
  nextSteps: string[];
};
