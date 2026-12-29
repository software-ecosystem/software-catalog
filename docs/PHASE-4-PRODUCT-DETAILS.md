# Fase 4 — fichas modulares de producto

## Objetivo
Separar la ficha dinámica de producto en componentes independientes y presentar
información completa cuando exista, sin inventar datos ni ocultar que faltan.

## Componentes
- `ProductHeader`: identidad, categoría, estados, versión y contenido localizado.
- `ProductOverview`: descripción y campos opcionales de problema y público.
- `ProductTechnicalInfo`: tecnologías, compatibilidad, arquitectura y requisitos.
- `ProductGallery`: portada y galería; muestra un estado pendiente cuando no hay medios.
- `ProductResources`: recursos extensibles y campos URL heredados.
- `ProductListSection`: capacidades, evidencias textuales, casos de uso, limitaciones y próximos pasos.
- `ProductShowcase`: conserva el showcase específico existente como módulo opcional.

## Compatibilidad
Se conservan `coverImage`, `demoUrl`, `documentationUrl` y `repositoryUrl`.
Los nuevos recursos de `resources.items` se combinan con los campos heredados,
evitando duplicar URLs. No se agregan imágenes ni recursos ficticios.

## Validación manual
1. Abrir `/es/products/arcadia-academia` y su versión `/en`.
2. Comprobar estados técnico y comercial.
3. Verificar los estados vacíos de galería y recursos.
4. Comprobar que los enlaces declarados se presentan correctamente.
5. Revisar un producto sin showcase.
6. Comprobar 404 para un slug inexistente.
7. Revisar anchura móvil y escritorio.
8. Ejecutar `npm run lint` y `npm run build`.

## Límites
No incorpora CMS, edición, subida de archivos, base de datos ni analítica.
Tampoco verifica si los enlaces externos están activos.
