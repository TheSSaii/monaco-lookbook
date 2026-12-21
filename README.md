# MONACO — Lookbook Editorial 2026

> **Propuesta no oficial.** Demo de portafolio sin afiliación con la marca; se retira a solicitud del negocio.

![Vista previa del lookbook de MONACO](docs/preview.jpg)

Catálogo interactivo y lookbook editorial de **MONACO Studio** (`@monaco_study`), diseñado con estética Dark Luxury Streetwear / Chrome Gothic. Sin precios visibles: cada pieza se consulta directo por WhatsApp con talla y referencia precargadas.

- **Stack:** Vite + React 19 + TypeScript + Tailwind CSS v4.
- **Tipografías:** Cinzel Variable (display) + Space Grotesk Variable (detalle), autoalojadas con Fontsource.
- **Demo publicada (gratis, sin vencimiento):** <https://thessaii.github.io/monaco-lookbook/>
- **Repositorio:** <https://github.com/TheSSaii/monaco-lookbook>
- **Deploy alternativo:** listo también para Vercel (`vercel.json` incluido).

## Comandos

```bash
npm install
npm run dev       # desarrollo en http://localhost:5173
npm run lint      # oxlint
npm run build     # tsc -b + vite build
npm run preview   # previsualizar dist/
```

## Dónde editar el contenido

Todo el negocio vive en **`src/data/lookbook.ts`**:

| Qué | Dónde |
| --- | --- |
| Número de WhatsApp | `WHATSAPP_NUMBER` (actualmente `573015013176`) y `brand.whatsappDisplay` |
| Perfil de marca, Instagram, dirección y mapa | `brand` |
| Categorías de los filtros | `categories` |
| Prendas, tallas, estado, fotos y descripciones | `products` |
| Textos de WhatsApp | `src/utils/whatsapp.ts` |

Los enlaces de WhatsApp se construyen con `buildWhatsAppUrl(phone, message)`. El mensaje de cada prenda es:

> Hola MONACO, me interesa la prenda **[Nombre] ([Ref])** en talla **[Talla]** que vi en su catálogo web. ¿Está disponible?

El estado activo (filtro, prenda abierta, talla y foco del modal) se sincroniza con la URL:

- `?categoria=conjuntos`
- `?prenda=mnc-04&talla=L`

## Imágenes

- `public/images/logo-monaco.webp` y `.png`: emblema cromado con transparencia.
- `public/images/drops/mnc-01.webp` … `mnc-08.webp`: fotos optimizadas en WebP (versión card `-sm` + alta calidad).
- `public/og-image.jpg`, `favicon.png`, `apple-touch-icon.png`.
- `source-media/`: material original sin publicar (logo TIFF + capturas PNG). Para regenerar los derivados:

```bash
python3 scripts/process-images.py   # requiere Pillow
```

## Experiencia

- Hero full-screen con emblema cromado, halo y titular editorial.
- Cinta animada con pausa accesible y respeto por `prefers-reduced-motion`.
- Grilla asimétrica 12 columnas con filtros suaves y selector rápido de talla `S / M / L / XL`.
- Modal “Vista de pasarela” con foto, fit/tela, selector de talla, navegación con flechas y CTA de WhatsApp.
- Sección de showroom en Copacabana, Antioquia + feed visual de Instagram.
- Dock inferior flotante en móvil con WhatsApp directo e Instagram, y menú móvil accesible.

## Despliegue

### GitHub Pages (demo actual, gratis y sin fecha de vencimiento)

El workflow `.github/workflows/deploy.yml` compila y publica en cada push a `main`. Para GitHub Pages la app se compila con `VITE_BASE_PATH=/monaco-lookbook/` y `src/utils/asset.ts` resuelve las imágenes del catálogo respetando esa base.

- URL: <https://thessaii.github.io/monaco-lookbook/>
- Para redesplegar manualmente: `git push origin main` o ejecutar el workflow “Deploy demo a GitHub Pages” desde la pestaña Actions.
- Si cambias el nombre del repositorio, actualiza `VITE_BASE_PATH` en el workflow y las URLs absolutas de `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image` y JSON-LD).

### Vercel (opcional)

1. Importa el repositorio en Vercel (framework **Vite**, build `npm run build`, output `dist`) sin definir `VITE_BASE_PATH` (usa la raíz `/`).
2. Si lo publicas en un dominio propio, actualiza en `index.html` el `canonical`, `og:url`, `og:image`, `twitter:image` y el JSON-LD con ese dominio.
3. Confirma que el número de WhatsApp siga activo y que la dirección del showroom coincida con la bio de Instagram.
4. Verifica el sitio en móvil real antes de compartirlo en historias y bio.
