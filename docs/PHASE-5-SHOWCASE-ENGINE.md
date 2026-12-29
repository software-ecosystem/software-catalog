# Fase 5.2 — Showcase Engine

## Objetivo

Desacoplar la selección de presentaciones especiales de la implementación de cada showcase. Cada producto puede tener una experiencia visual independiente, mientras que la ruta de detalle mantiene una única interfaz de integración.

## Arquitectura

- `ProductShowcase.tsx`: punto de entrada. Recibe el producto y el idioma, consulta el registro y renderiza el componente correspondiente.
- `showcase-registry.ts`: registro central que relaciona `product.slug` con un componente de showcase.
- `ShowcaseFrame.tsx`: marco visual compartido para título, subtítulo, distintivo y contenido.
- `ArcadiaShowcase.tsx`: primera implementación específica, conservada sin cambios.

## Cómo registrar un showcase nuevo

1. Crear un componente independiente en `components/products/showcase/`.
2. El componente debe aceptar `{ locale: Locale }`.
3. Importarlo en `showcase-registry.ts`.
4. Añadir una entrada usando el `slug` exacto del producto.

Ejemplo:

```tsx
import NewProductShowcase from "@/components/products/showcase/NewProductShowcase";

// Dentro de showcaseRegistry:
"new-product-slug": NewProductShowcase,
```

No es necesario modificar `app/[locale]/products/[slug]/page.tsx` ni añadir condiciones a `ProductShowcase.tsx`.

## Decisiones

- Se conserva el modelo `Product`; no todos los productos necesitan showcase.
- Los productos no registrados no muestran una sección vacía.
- Los showcases permanecen como componentes independientes.
- Se mantiene `ShowcaseFrame` como pieza visual compartida, pero no se obliga a cada showcase a utilizarlo.
- El registro usa `product.slug`, que ya identifica las rutas de producto.

## Validación

Ejecutar:

```powershell
npm run lint
npm run build
```

Comprobar en navegador:

- `/es/products/arcadia-academia`: debe conservar su showcase ilustrativo.
- `/en/products/arcadia-academia`: debe conservar el idioma inglés.
- Una ficha de producto sin entrada en el registro: no debe mostrar un bloque de showcase vacío.

## Alcance y límites

Esta fase organiza la selección y composición de showcases. No crea nuevas presentaciones visuales ni convierte el showcase ilustrativo de ARCADIA en una captura real del producto.
