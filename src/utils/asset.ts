/**
 * Resuelve la ruta pública de un asset respetando el `base` de Vite.
 * Permite desplegar en la raíz (Vercel) o en un subdirectorio (GitHub Pages).
 */
export function assetUrl(path: string): string {
  const cleanPath = path.replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${cleanPath}`
}
