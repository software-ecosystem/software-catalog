# Fase 5.1 — Sistema de medios

## Objetivo

Establecer componentes reutilizables para mostrar portadas y galerías de productos sin inventar recursos ni alterar el modelo de dominio existente.

## Archivos

- `components/products/media/ProductCover.tsx`: presentación de una imagen con texto alternativo.
- `components/products/media/MediaPlaceholder.tsx`: estado vacío cuando un producto todavía no tiene recursos visuales.
- `components/products/detail/ProductGallery.tsx`: composición de portada y galería usando los componentes compartidos.

## Modelo de datos conservado

Se reutilizan los campos existentes:

- `product.media.coverImage`
- `product.media.gallery`
- `product.media.accent`

No se modifican `types/product.ts` ni los registros de `data/products.ts`.

## Convención recomendada para recursos

Guardar los recursos en:

`public/images/products/<product-slug>/`

Ejemplo:

```text
public/
└── images/
    └── products/
        ├── arcadia-academia/
        │   ├── cover.webp
        │   ├── dashboard.webp
        │   └── activities.webp
        └── chispa-desktop/
            └── cover.webp
```

Referenciar desde los datos con rutas públicas:

```ts
media: {
  coverImage: "/images/products/arcadia-academia/cover.webp",
  accent: "#0f766e",
  gallery: [
    {
      id: "dashboard",
      src: "/images/products/arcadia-academia/dashboard.webp",
      alt: "Captura real del panel principal",
      type: "screenshot",
    },
  ],
}
```

El ejemplo es una plantilla; no añadir rutas hasta que los archivos existan.

## Clasificación editorial

- `screenshot`: captura real de una versión ejecutable.
- `cover`: portada o identidad visual.
- `diagram`: diagrama explicativo.
- `gallery`: recurso visual adicional.

Una representación ilustrativa debe identificarse expresamente y no presentarse como evidencia de funcionalidad real.

## Validación

Después de integrar los archivos:

1. `npm run lint`
2. `npm run build`
3. Abrir una ficha con `coverImage` vacío y comprobar el placeholder.
4. Añadir temporalmente una imagen local real y comprobar la portada.
5. Comprobar una ficha con galería y otra sin galería.

## Limitaciones conocidas

- Esta fase no genera ni aporta imágenes reales.
- No incorpora lightbox, zoom, carga desde CMS ni optimización automática.
- El componente usa `<img>` para mantener compatibilidad con rutas locales y fuentes externas sin configurar `next/image`. Si el catálogo crece, conviene migrar a `next/image` con una política explícita de dominios y tamaños.
- El manejador de error oculta una imagen rota, pero no sustituye la revisión de rutas durante la carga de contenido.
