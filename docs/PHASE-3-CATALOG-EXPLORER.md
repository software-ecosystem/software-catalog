# Fase 3 — Explorador profesional del catálogo

## Alcance

Esta fase amplía el explorador existente sin introducir una base de datos ni dependencias nuevas.

## Funcionalidades

- Búsqueda por nombre, tagline, descripción, funcionalidades, tecnologías, compatibilidad, etiquetas, identificador y slug.
- Búsqueda sin distinción de mayúsculas ni acentos.
- Filtro por categoría, estado de desarrollo y estado comercial.
- Ordenamiento por productos destacados y nombre ascendente/descendente.
- Conteo de resultados, estado vacío y restablecimiento de filtros.
- Interfaz ES/EN.

## Arquitectura

- `lib/catalog/search-products.ts`: búsqueda pura, sin estado de interfaz.
- `components/home/CatalogExplorer.tsx`: estado y composición de filtros.
- `components/home/CategoryList.tsx`: selección de categoría.
- `components/home/CatalogSection.tsx`: resultados y estado vacío.
- `components/home/ProductCard.tsx`: representación de resultados.
- `data/catalog.ts`: slugs destacados.
- `data/translations.ts`: etiquetas bilingües.

## Comportamiento

Los filtros se combinan mediante AND. El orden "Destacados primero" coloca los slugs declarados en `catalogConfig.featuredProductSlugs` antes de los demás; los empates se ordenan alfabéticamente por nombre localizado.

## Fuera de alcance

Persistencia de filtros en URL, paginación, búsqueda remota, CMS y analítica.

## Validación manual recomendada

1. Buscar por nombre en español e inglés.
2. Buscar una tecnología presente en un producto.
3. Buscar una palabra con y sin tilde.
4. Combinar categoría y estado técnico.
5. Combinar búsqueda y disponibilidad comercial.
6. Cambiar entre los tres modos de ordenamiento.
7. Limpiar filtros y comprobar que se restaura el catálogo.
8. Introducir una búsqueda sin coincidencias.
9. Repetir en `/es` y `/en`.
10. Comprobar navegación desde cada tarjeta a su ficha.
