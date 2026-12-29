import type { Locale } from "@/types/locale";
import type { DevelopmentStatus, CommercialStatus, ProductCategory } from "@/types/product";
import type { CategoryTranslationKey } from "@/data/categories";

type TranslationSchema = {
  brand: { name: string; abbreviation: string };
  navigation: { home: string; services: string; catalog: string; about: string; contact: string; explore: string; language: string; back: string };
  hero: { eyebrow: string; title: string; description: string; catalogAction: string; servicesAction: string };
  categories: { title: string; description: string; items: Record<CategoryTranslationKey, string> };
  catalog: {
  eyebrow: string;
  title: string;
  description: string;
  details: string;
  version: string;
  inventoryNote: string;
  allProducts: string;
  resultsLabel: string;
  emptyCategory: string;
  searchLabel: string;
  searchPlaceholder: string;
  developmentFilter: string;
  commercialFilter: string;
  allStatuses: string;
  sortLabel: string;
  sortFeatured: string;
  sortNameAsc: string;
  sortNameDesc: string;
  clearFilters: string;
  featured: string;
  };
  status: Record<DevelopmentStatus, string>;
  commercialStatus: Record<CommercialStatus, string>;
  categoryLabels: Record<ProductCategory, string>;
  product: {
    contentOnlyIn: string;
    languageNames: Record<Locale, string>;
    overview: string;
    capabilities: string;
    technical: string;
    architecture: string;
    evidence: string;
    limitations: string;
    useCases: string;
    nextSteps: string;
    technologies: string;
    compatibility: string;
    development: string;
    commercial: string;
    pending: string;
    home: string;
    gallery: string;
    resources: string;
    noMedia: string;
    noResources: string;
    demo: string;
    documentation: string;
    repository: string;
    requirements: string;
    problemSolved: string;
    targetAudience: string;
  };
  footer: { description: string; rights: string };
};

export const translations = {
  es: {
    brand: { name: "NETWORK DEVELOPMENT TEAM", abbreviation: "NDT" },
    navigation: { home: "Inicio", services: "Servicios", catalog: "Catálogo", about: "Nosotros", contact: "Contacto", explore: "Explorar catálogo", language: "Idioma", back: "Volver al catálogo" },
    hero: {
      eyebrow: "PRODUCTOS DIGITALES Y DESARROLLO",
      title: "Tecnología útil. Ideas convertidas en soluciones.",
      description: "Desarrollamos productos digitales y soluciones tecnológicas orientadas a resolver problemas reales.",
      catalogAction: "Explorar catálogo", servicesAction: "Nuestras soluciones",
    },
    categories: {
      title: "Nuestras soluciones",
      description: "Explora las diferentes categorías de software y herramientas digitales.",
      items: { webApps: "Aplicaciones web", desktopSoftware: "Software de escritorio", digitalTools: "Herramientas digitales", codeTemplates: "Código y plantillas" },
    },
    catalog: {
      eyebrow: "INVENTARIO DE PRODUCTOS", title: "Soluciones digitales",
      description: "Aplicaciones, herramientas y productos en distintas etapas de desarrollo.",
      details: "Explorar ficha", version: "Versión", inventoryNote: "Los estados reflejan el nivel de madurez documentado, no una promesa de disponibilidad comercial.",
      allProducts: "Todos los productos",
      resultsLabel: "productos encontrados",
      emptyCategory: "No hay productos que coincidan con los filtros seleccionados.",
      searchLabel: "Buscar productos", searchPlaceholder: "Nombre, descripción o tecnología...",
      developmentFilter: "Estado técnico", commercialFilter: "Disponibilidad comercial",
      allStatuses: "Todos", sortLabel: "Ordenar", sortFeatured: "Destacados primero",
      sortNameAsc: "Nombre: A–Z", sortNameDesc: "Nombre: Z–A", clearFilters: "Limpiar filtros", featured: "Destacado",
    },
    status: { concept: "Concepto", prototype: "Prototipo", "in-development": "En desarrollo", stable: "Estable", archived: "Archivado" },
    commercialStatus: { "not-available": "No disponible", "available-on-request": "Consultar disponibilidad", available: "Disponible", unavailable: "No comercializado" },
    categoryLabels: { "web-app": "Aplicación web", "desktop-software": "Software de escritorio", "digital-tools": "Herramienta digital", "code-templates": "Código y plantillas" },
    product: {
      contentOnlyIn: "Contenido disponible únicamente en", languageNames: { es: "español", en: "inglés" },
      overview: "Descripción general", capabilities: "Capacidades documentadas", technical: "Información técnica",
      architecture: "Arquitectura conocida", evidence: "Evidencia disponible", limitations: "Limitaciones y pendientes",
      useCases: "Casos de uso potenciales", nextSteps: "Siguiente evolución", technologies: "Tecnologías",
      compatibility: "Compatibilidad", development: "Estado técnico", commercial: "Estado comercial",
      pending: "Pendiente de verificación", home: "Inicio",
      gallery: "Galería y demostraciones visuales", resources: "Recursos del producto",
      noMedia: "Todavía no hay imágenes publicadas para este producto.",
      noResources: "Todavía no hay recursos públicos asociados a este producto.",
      demo: "Demostración", documentation: "Documentación", repository: "Repositorio",
      requirements: "Requisitos", problemSolved: "Problema que aborda", targetAudience: "Público objetivo",
    },
    footer: { description: "Desarrollo de software y productos digitales.", rights: "Todos los derechos reservados." },
  },
  en: {
    brand: { name: "NETWORK DEVELOPMENT TEAM", abbreviation: "NDT" },
    navigation: { home: "Home", services: "Services", catalog: "Catalog", about: "About", contact: "Contact", explore: "Explore catalog", language: "Language", back: "Back to catalog" },
    hero: {
      eyebrow: "DIGITAL PRODUCTS & DEVELOPMENT",
      title: "Useful technology. Ideas turned into solutions.",
      description: "We develop digital products and technological solutions designed to solve real-world problems.",
      catalogAction: "Explore catalog", servicesAction: "Our solutions",
    },
    categories: {
      title: "Our solutions", description: "Explore different categories of software and digital tools.",
      items: { webApps: "Web applications", desktopSoftware: "Desktop software", digitalTools: "Digital tools", codeTemplates: "Code and templates" },
    },
    catalog: {
      eyebrow: "PRODUCT INVENTORY", title: "Digital solutions",
      description: "Applications, tools and products at different stages of development.",
      details: "Explore profile", version: "Version", inventoryNote: "Statuses reflect documented maturity, not a promise of commercial availability.",
      allProducts: "All products",
      resultsLabel: "products found",
      emptyCategory: "No products match the selected filters.",
      searchLabel: "Search products", searchPlaceholder: "Name, description or technology...",
      developmentFilter: "Development status", commercialFilter: "Commercial availability",
      allStatuses: "All", sortLabel: "Sort", sortFeatured: "Featured first",
      sortNameAsc: "Name: A–Z", sortNameDesc: "Name: Z–A", clearFilters: "Clear filters", featured: "Featured",
    },
    status: { concept: "Concept", prototype: "Prototype", "in-development": "In development", stable: "Stable", archived: "Archived" },
    commercialStatus: { "not-available": "Not available", "available-on-request": "Contact for availability", available: "Available", unavailable: "Not commercialized" },
    categoryLabels: { "web-app": "Web application", "desktop-software": "Desktop software", "digital-tools": "Digital tool", "code-templates": "Code and templates" },
    product: {
      contentOnlyIn: "Content available only in", languageNames: { es: "Spanish", en: "English" },
      overview: "Overview", capabilities: "Documented capabilities", technical: "Technical information",
      architecture: "Known architecture", evidence: "Available evidence", limitations: "Limitations and open questions",
      useCases: "Potential use cases", nextSteps: "Next evolution", technologies: "Technologies",
      compatibility: "Compatibility", development: "Technical status", commercial: "Commercial status",
      pending: "Pending verification", home: "Home",
      gallery: "Gallery and visual demonstrations", resources: "Product resources",
      noMedia: "There are no published images for this product yet.",
      noResources: "There are no public resources associated with this product yet.",
      demo: "Demo", documentation: "Documentation", repository: "Repository",
      requirements: "Requirements", problemSolved: "Problem addressed", targetAudience: "Target audience",
    },
    footer: { description: "Software development and digital products.", rights: "All rights reserved." },
  },
} satisfies Record<Locale, TranslationSchema>;

export type TranslationDictionary = typeof translations.es;
