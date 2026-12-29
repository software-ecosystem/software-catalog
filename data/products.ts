import type { Product } from "@/types/product";
import { assertValidProductCatalog } from "@/lib/catalog/validate-products";

export const products: Product[] = [
  {
    id: "ARC-001",
    slug: "arcadia-academia",
    category: "web-app",
    content: {
      defaultLocale: "es", es: {
        name: "ARCADIA Academia",
        tagline: "Entorno autónomo para organizar aprendizaje y conocimiento.",
        shortDescription: "Prototipo funcional documentado. Dashboard y actividades; datos locales con fallback e integración de lectura con Notion documentada.",
        description: "Prototipo funcional documentado. Dashboard y actividades; datos locales con fallback e integración de lectura con Notion documentada.",
        features: ["Dashboard y organización de actividades", "servidor local", "almacenamiento local", "integración Notion read-only documentada."],
      },
      en: {
        name: "ARCADIA Academia",
        tagline: "An independent environment for organizing learning and knowledge.",
        shortDescription: "Documented functional prototype featuring a dashboard and learning activities, local data with fallback support, and documented read-only Notion integration.",
        description: "ARCADIA Academia is a learning and knowledge organization environment. Its documented prototype includes a dashboard, activity organization, local data storage with fallback support, and a read-only Notion integration documented as part of its architecture.",
        features: ["Dashboard and learning activity organization", "Local server", "Local storage", "Documented read-only Notion integration",
        ],
      },
    },
    technical: {
      version: "Por verificar",
      technologies: ["HTML", "CSS", "JavaScript", "Node.js", "JSON", "localStorage"],
      compatibility: [],
      architecture: "La integración histórica con Atlas no debe considerarse dependencia del producto.",
      evidence: ["Información consolidada a partir del inventario y antecedentes disponibles; requiere validación sobre la versión vigente."],
    },
    lifecycle: { developmentStatus: "prototype", commercialStatus: "not-available" },
    media: { coverImage: "", accent: "#0f766e" },
    resources: {},
    limitations: ["Validar instalación standalone, flujos completos y experiencia visual."],
    useCases: ["Aprendizaje personal; organización de actividades académicas."],
    nextSteps: ["Consolidar versión autónoma y pruebas funcionales."],
  },
  {
    id: "ATL-001",
    slug: "worlds-atlas-005",
    category: "web-app",
    content: {
      defaultLocale: "es", es: {
        name: "Worlds Atlas 005",
        tagline: "Seis espacios interactivos para explorar ideas y practicar procesos.",
        shortDescription: "Prototipo estático con seis mundos y persistencia local por mundo. La terminal educativa simula comandos; no ejecuta comandos del sistema.",
        description: "Prototipo estático con seis mundos y persistencia local por mundo. La terminal educativa simula comandos; no ejecuta comandos del sistema.",
        features: ["Seis experiencias temáticas independientes con almacenamiento local."],
      }
    },
    technical: {
      version: "Por verificar",
      technologies: ["HTML", "CSS", "JavaScript", "localStorage"],
      compatibility: [],
      architecture: "Existe una contradicción documental sobre la integración histórica con ARCADIA; separar los productos y tratar esa conexión como opcional.",
      evidence: ["Información consolidada a partir del inventario y antecedentes disponibles; requiere validación sobre la versión vigente."],
    },
    lifecycle: { developmentStatus: "prototype", commercialStatus: "not-available" },
    media: { coverImage: "", accent: "#0f766e" },
    resources: {},
    limitations: ["Revisión visual y pruebas manuales completas pendientes."],
    useCases: ["Exploración creativa; aprendizaje guiado; ideación y reflexión."],
    nextSteps: ["Aclarar integración opcional y validar cada mundo en navegador."],
  },
  {
    id: "NEX-001",
    slug: "nexus",
    category: "web-app",
    content: {
      defaultLocale: "es", es: {
        name: "NEXUS",
        tagline: "Entorno digital personal para proyectos, estudio e investigación.",
        shortDescription: "Históricamente documentado con dashboard, canvas 2D, espacios de trabajo e importación/exportación JSON. El estado actual del repositorio debe veri…",
        description: "Históricamente documentado con dashboard, canvas 2D, espacios de trabajo e importación/exportación JSON. El estado actual del repositorio debe verificarse.",
        features: ["Se documentaron módulos de trabajo, almacenamiento local y grafo de conocimiento en versiones previas."],
      }
    },
    technical: {
      version: "Por verificar",
      technologies: ["Rust (registro histórico; versión actual por verificar)", "Frontend web (registro histórico; stack actual por verificar)"],
      compatibility: [],
      architecture: "Las pruebas y versiones citadas son evidencia histórica, no una validación del estado actual.",
      evidence: ["Información consolidada a partir del inventario y antecedentes disponibles; requiere validación sobre la versión vigente."],
    },
    lifecycle: { developmentStatus: "prototype", commercialStatus: "not-available" },
    media: { coverImage: "", accent: "#0f766e" },
    resources: {},
    limitations: ["Recuperar el repositorio vigente y repetir pruebas sobre la versión actual."],
    useCases: ["Gestión personal de proyectos, estudio e investigación."],
    nextSteps: ["Localizar fuente vigente y auditar estado reproducible."],
  },
  {
    id: "HOS-001",
    slug: "home-os",
    category: "web-app",
    content: {
      defaultLocale: "es", es: {
        name: "Home OS",
        tagline: "Concepto de entorno operativo personal.",
        shortDescription: "Producto identificado en el inventario, pero sin especificación funcional y técnica vigente suficientemente confirmada.",
        description: "Producto identificado en el inventario, pero sin especificación funcional y técnica vigente suficientemente confirmada.",
        features: ["Arquitectura y módulos actuales pendientes de documentación."],
      }
    },
    technical: {
      version: "Por verificar",
      technologies: [],
      compatibility: [],
      architecture: "No fusionar con ARCADIA OS, Home o Unified hasta resolver su relación.",
      evidence: ["Información consolidada a partir del inventario y antecedentes disponibles; requiere validación sobre la versión vigente."],
    },
    lifecycle: { developmentStatus: "concept", commercialStatus: "not-available" },
    media: { coverImage: "", accent: "#0f766e" },
    resources: {},
    limitations: ["Definir identidad, alcance, arquitectura y relación con proyectos históricos."],
    useCases: ["Entorno personal de organización y operación digital."],
    nextSteps: ["Recuperar documentación y definir un MVP verificable."],
  },
  {
    id: "PRD-002",
    slug: "labnote",
    category: "web-app",

    content: {
      defaultLocale: "es",
      es: {
        name: "LabNote",
        tagline: "Espacio para estructurar conocimiento, procesos y resultados.",
        shortDescription:
          "Producto en fase de diseño. Se definió como laboratorio práctico independiente para desarrollar un producto tipado; no se confirma una versión funcional.",
        description:
          "Producto en fase de diseño. Se definió como laboratorio práctico independiente para desarrollar un producto tipado; no se confirma una versión funcional.",
        features: [
          "Modelo funcional y arquitectura de implementación pendientes de concretar.",
        ],
      },
      en: {
        name: "LabNote",
        tagline: "A workspace for structuring knowledge, processes, and results.",
        shortDescription: "Product in the design phase. Defined as an independent practical laboratory for developing a typed product; no functional release has been confirmed.",
        description: "LabNote is an independent product concept focused on structuring knowledge, processes, notes, and results. Its functional model and implementation architecture are still being defined. It is not currently presented as a completed or operational application.",
        features: ["Functional model and implementation architecture pending definition",
        ],
      },
    },

    technical: {
      version: "Por verificar",
      technologies: [],
      compatibility: [],
      architecture: "No asumir que ya utiliza Next.js o TypeScript en una aplicación funcional.",
      evidence: ["Información consolidada a partir del inventario y antecedentes disponibles; requiere validación sobre la versión vigente."],
    },
    lifecycle: { developmentStatus: "concept", commercialStatus: "not-available" },
    media: { coverImage: "", accent: "#0f766e" },
    resources: {},
    limitations: ["Definir MVP, entidades, flujos y criterios de aceptación."],
    useCases: ["Documentación de experimentos, notas y resultados."],
    nextSteps: ["Diseñar modelo de dominio y primer flujo vertical."],
  },
  {
    id: "PRD-003",
    slug: "creative-desktop",
    category: "desktop-software",
    content: {
      defaultLocale: "es", es: {
        name: "Creative Desktop",
        tagline: "Laboratorio experimental de creación en escritorio.",
        shortDescription: "Proyecto independiente de Chispa Desktop. La arquitectura y las capacidades implementadas requieren recuperación de documentación.",
        description: "Proyecto independiente de Chispa Desktop. La arquitectura y las capacidades implementadas requieren recuperación de documentación.",
        features: ["Por verificar"],
      }
    },
    technical: {
      version: "Por verificar",
      technologies: [],
      compatibility: [],
      architecture: "No fusionar con Chispa Desktop ni atribuirle funcionalidades no documentadas.",
      evidence: ["Información consolidada a partir del inventario y antecedentes disponibles; requiere validación sobre la versión vigente."],
    },
    lifecycle: { developmentStatus: "concept", commercialStatus: "not-available" },
    media: { coverImage: "", accent: "#0f766e" },
    resources: {},
    limitations: ["Recuperar archivos fuente y definir capacidades existentes."],
    useCases: ["Creación y experimentación en escritorio; alcance por definir."],
    nextSteps: ["Localizar versión fuente y documentar su estado."],
  },
  {
    id: "PRD-004",
    slug: "chispa-desktop",
    category: "desktop-software",

    content: {
      defaultLocale: "es",
      es: {
        name: "Chispa Desktop",
        tagline: "Mascota digital interactiva para escritorio.",
        shortDescription:
          "Existe referencia histórica a versión 0.2, con personaje y movimiento; también se registraron problemas de movilidad y ventanas bloqueadas.",
        description:
          "Existe referencia histórica a versión 0.2, con personaje y movimiento; también se registraron problemas de movilidad y ventanas bloqueadas.",
        features: [
          "Aplicación de escritorio interactiva",
          "Detalles del runtime por verificar.",
        ],
      },
      en: {
        name: "Chispa Desktop",
        tagline: "An interactive digital pet for desktop environments.",
        shortDescription: "Historical reference to version 0.2, featuring a character and movement. Mobility issues and blocked windows were also reported.",
        description: "Chispa Desktop is an experimental interactive desktop pet. Historical records refer to version 0.2, which included a character and movement. Issues involving restricted mobility and blocked windows were also documented; their current status has not yet been verified.",
        features: ["Interactive desktop application", "Runtime and technical implementation details pending verification",
        ],
      },
    },

    technical: {
      version: "Por verificar",
      technologies: ["Por verificar"],
      compatibility: [],
      architecture: "No asumir que los problemas históricos están resueltos.",
      evidence: ["Información consolidada a partir del inventario y antecedentes disponibles; requiere validación sobre la versión vigente."],
    },
    lifecycle: { developmentStatus: "prototype", commercialStatus: "not-available" },
    media: { coverImage: "", accent: "#0f766e" },
    resources: {},
    limitations: ["Revisar movilidad, ventanas, animaciones y comportamiento adaptativo."],
    useCases: ["Compañía digital ligera y experiencia interactiva de escritorio."],
    nextSteps: ["Reproducir errores y estabilizar el movimiento."],
  },
  {
    id: "PRD-005",
    slug: "intuition-library",
    category: "web-app",
    content: {
      defaultLocale: "es", es: {
        name: "Intuition Library",
        tagline: "Biblioteca digital para organizar información y conocimiento.",
        shortDescription: "Concepto independiente de Knowledge & AI Lab. No hay capacidades implementadas confirmadas en el inventario disponible.",
        description: "Concepto independiente de Knowledge & AI Lab. No hay capacidades implementadas confirmadas en el inventario disponible.",
        features: ["Por definir"],
      }
    },
    technical: {
      version: "Por verificar",
      technologies: [],
      compatibility: [],
      architecture: "No atribuir búsqueda inteligente, IA o sincronización sin evidencia.",
      evidence: ["Información consolidada a partir del inventario y antecedentes disponibles; requiere validación sobre la versión vigente."],
    },
    lifecycle: { developmentStatus: "concept", commercialStatus: "not-available" },
    media: { coverImage: "", accent: "#0f766e" },
    resources: {},
    limitations: ["Definir usuario, modelo de información y operaciones principales."],
    useCases: ["Organización y consulta de conocimiento personal."],
    nextSteps: ["Definir MVP y modelo de contenido."],
  },
  {
    id: "PRD-006",
    slug: "worklog",
    category: "web-app",
    content: {
      defaultLocale: "es", es: {
        name: "Worklog",
        tagline: "Gestor ligero de proyectos y trabajo.",
        shortDescription: "Candidato de producto para practicar TypeScript y diseño de interfaces; permanece en fase conceptual.",
        description: "Candidato de producto para practicar TypeScript y diseño de interfaces; permanece en fase conceptual.",
        features: ["Por definir"],
      }
    },
    technical: {
      version: "Por verificar",
      technologies: [],
      compatibility: [],
      architecture: "No presentar como gestor funcional ya implementado.",
      evidence: ["Información consolidada a partir del inventario y antecedentes disponibles; requiere validación sobre la versión vigente."],
    },
    lifecycle: { developmentStatus: "concept", commercialStatus: "not-available" },
    media: { coverImage: "", accent: "#0f766e" },
    resources: {},
    limitations: ["Definir tareas, proyectos, estados, actividad y métricas mínimas."],
    useCases: ["Seguimiento de trabajo personal y proyectos pequeños."],
    nextSteps: ["Diseñar entidades y flujo de gestión de tareas."],
  },
  {
    id: "PRD-007",
    slug: "stockpilot",
    category: "web-app",
    content: {
      defaultLocale: "es", es: {
        name: "StockPilot",
        tagline: "Herramienta para inventario y consistencia operativa.",
        shortDescription: "Concepto orientado a operaciones y datos consistentes; no hay implementación confirmada.",
        description: "Concepto orientado a operaciones y datos consistentes; no hay implementación confirmada.",
        features: ["Por definir"],
      }
    },
    technical: {
      version: "Por verificar",
      technologies: [],
      compatibility: [],
      architecture: "No asumir integraciones, alertas o control de stock implementados.",
      evidence: ["Información consolidada a partir del inventario y antecedentes disponibles; requiere validación sobre la versión vigente."],
    },
    lifecycle: { developmentStatus: "concept", commercialStatus: "not-available" },
    media: { coverImage: "", accent: "#0f766e" },
    resources: {},
    limitations: ["Definir movimientos, existencias, validaciones y trazabilidad."],
    useCases: ["Inventario básico y control operativo."],
    nextSteps: ["Modelar entidades y reglas de consistencia."],
  },
  {
    id: "PRD-008",
    slug: "learntrack",
    category: "web-app",
    content: {
      defaultLocale: "es", es: {
        name: "LearnTrack",
        tagline: "Seguimiento educativo basado en estructuras y resultados.",
        shortDescription: "Concepto para organizar procesos de aprendizaje y resultados evaluables; no hay implementación confirmada.",
        description: "Concepto para organizar procesos de aprendizaje y resultados evaluables; no hay implementación confirmada.",
        features: ["Por definir"],
      }
    },
    technical: {
      version: "Por verificar",
      technologies: [],
      compatibility: [],
      architecture: "No asumir analítica educativa o evaluaciones automatizadas existentes.",
      evidence: ["Información consolidada a partir del inventario y antecedentes disponibles; requiere validación sobre la versión vigente."],
    },
    lifecycle: { developmentStatus: "concept", commercialStatus: "not-available" },
    media: { coverImage: "", accent: "#0f766e" },
    resources: {},
    limitations: ["Definir objetivos, actividades, evidencias y progreso."],
    useCases: ["Seguimiento de aprendizaje y planes de estudio."],
    nextSteps: ["Diseñar modelo de aprendizaje y métricas."],
  },
  {
    id: "PRD-009",
    slug: "focus-beacon",
    category: "digital-tools",
    content: {
      defaultLocale: "es", es: {
        name: "Focus Beacon",
        tagline: "Herramienta de apoyo al enfoque y la productividad.",
        shortDescription: "Proyecto experimental pausado. Los detalles funcionales y la versión actual están pendientes de recuperar.",
        description: "Proyecto experimental pausado. Los detalles funcionales y la versión actual están pendientes de recuperar.",
        features: ["Por verificar"],
      }
    },
    technical: {
      version: "Por verificar",
      technologies: [],
      compatibility: [],
      architecture: "No atribuir temporizadores, bloqueos ni analítica sin inspeccionar la fuente.",
      evidence: ["Información consolidada a partir del inventario y antecedentes disponibles; requiere validación sobre la versión vigente."],
    },
    lifecycle: { developmentStatus: "prototype", commercialStatus: "not-available" },
    media: { coverImage: "", accent: "#0f766e" },
    resources: {},
    limitations: ["Recuperar alcance, estado y comportamiento actual."],
    useCases: ["Apoyo a sesiones de concentración; alcance por validar."],
    nextSteps: ["Revisar prototipo y decidir continuidad."],
  },
];

// Fail fast when structural catalog data is invalid; incomplete editorial data remains a warning.
assertValidProductCatalog(products);
