# MONACO — lookbook y catálogo

> Propuesta no oficial. Demo de portafolio sin afiliación con la marca; se retira a solicitud del negocio.

![Vista previa del lookbook de MONACO](docs/preview.jpg)

Lookbook y catálogo interactivo para MONACO Studio (@monaco_study). Las piezas no muestran precio: cada consulta abre WhatsApp con la referencia y la talla seleccionada.

- Demo: <https://thessaii.github.io/monaco-lookbook/>
- Stack: React 19, TypeScript, Vite y Tailwind CSS 4 (oxlint para lint)
- Repositorio: <https://github.com/TheSSaii/monaco-lookbook>

## Cómo correrlo

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

## Arquitectura

- `src/data/lookbook.ts`: marca, contacto, categorías, productos y tallas. El número de WhatsApp (`WHATSAPP_NUMBER`) y el resto del negocio salen de aquí.
- `src/utils/whatsapp.ts`: mensaje por prenda con nombre, referencia y talla.
- `src/utils/asset.ts`: resuelve las imágenes con el `base path` de GitHub Pages.
- `src/hooks/useModalA11y.ts`: foco, Escape y scroll bloqueado en el modal de producto.
- `public/images/`: logo, fotos de prendas en WebP (card y alta calidad) y portada Open Graph.

## Decisiones clave

- El estado de la vista se sincroniza con la URL (`?categoria=conjuntos`, `?prenda=mnc-04&talla=L`), útil para compartir una prenda puntual.
- Los filtros, el modal y el menú móvil se manejan con foco accesible y cierre con Escape.
- La cinta animada se detiene con `prefers-reduced-motion`.
- Las tipografías (Cinzel Variable y Space Grotesk Variable) van autoalojadas con Fontsource.
- `.github/workflows/deploy.yml` publica en GitHub Pages con `VITE_BASE_PATH=/monaco-lookbook/`. Para Vercel o dominio propio, compila sin esa variable y actualiza `canonical`, `og:url` y `og:image` en `index.html`.
- `scripts/process-images.py` regenera las versiones WebP a partir de `source-media/` (requiere Pillow).
