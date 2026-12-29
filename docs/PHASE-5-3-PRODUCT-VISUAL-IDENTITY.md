# Fase 5.3 — Product Visual Identity

## Objetivo

Dar coherencia visual a las tarjetas y fichas del catálogo, reutilizando `product.media.accent` y `product.media.coverImage`.

## Archivos

- `components/products/media/ProductVisualPanel.tsx`: panel visual compartido. Si existe portada, la muestra; si no, genera un fondo abstracto a partir del acento del producto.
- `components/home/ProductCard.tsx`: utiliza el panel compartido en la cabecera de la tarjeta.
- `components/products/detail/ProductHeader.tsx`: incorpora el panel visual en la columna lateral de la ficha.

## Datos reutilizados

No se modifica `types/product.ts` ni `data/products.ts`.

- `media.accent`: acepta un color hexadecimal de seis dígitos. Si el valor no es válido, se utiliza `#0f766e`.
- `media.coverImage`: ruta pública opcional a una portada real.

## Convención de recursos

Guardar portadas en `public/images/products/<product-slug>/cover.webp` y referenciarlas desde `media.coverImage` cuando el archivo exista.

El fondo abstracto es identidad gráfica, no una captura ni evidencia de una interfaz implementada.

## Alcance

- Tarjeta y ficha comparten recurso visual y acento.
- Se mantiene contenido, navegación, estados y estructura de datos.
- Los showcases conservan su composición independiente.
- No se añaden colores ni estados ficticios a los productos.

## Verificación

```powershell
npm run lint
npm run build
```

Comprobar una tarjeta y ficha sin portada, y luego una con portada local real.
