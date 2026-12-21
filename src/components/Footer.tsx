import { brand } from '../data/lookbook'
import { whatsappUrls } from '../utils/whatsapp'
import { ArrowUpRightIcon, InstagramIcon, WhatsAppIcon } from './Icons'
import { assetUrl } from '../utils/asset'

const exploreLinks = [
  { label: 'El archivo', href: '#manifiesto' },
  { label: 'Lookbook 2026', href: '#lookbook' },
  { label: 'Showroom', href: '#showroom' },
] as const

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink pb-28 pt-14 md:pb-10 md:pt-16">
      <div className="container-editorial">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <a href="#top" className="inline-flex items-center gap-4">
              <img
                src={assetUrl('images/logo-monaco.webp')}
                alt="MONACO"
                width={1199}
                height={711}
                loading="lazy"
                decoding="async"
                className="h-12 w-auto drop-shadow-[0_0_16px_rgba(255,255,255,0.16)] md:h-14"
              />
              <span aria-hidden="true" className="h-8 w-px bg-white/15" />
              <span className="font-display text-[11px] font-semibold uppercase leading-relaxed tracking-[0.28em] text-silver">
                Streetwear
                <br />
                Archive
              </span>
            </a>
            <p className="mt-5 max-w-sm text-pretty text-sm leading-relaxed text-silver">
              Archivo editorial de streetwear nacido en Copacabana, Antioquia.
              Piezas de edición corta, asesoría de outfit y envíos a toda Colombia.
            </p>
            <p className="section-label mt-5 text-[10px] tracking-[0.2em]">
              {brand.season} / {brand.archive}
            </p>
          </div>

          <nav aria-label="Explorar" className="lg:col-span-3 lg:col-start-7">
            <h2 className="section-label text-[10px] tracking-[0.22em] text-white">
              Explorar
            </h2>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-8 items-center text-sm text-silver transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-1.5 text-sm text-silver transition-colors duration-300 hover:text-white"
                >
                  Instagram
                  <ArrowUpRightIcon className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="section-label text-[10px] tracking-[0.22em] text-white">
              Contacto
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-silver">
              <li>
                <a
                  href={whatsappUrls.catalog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-2.5 transition-colors duration-300 hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  {brand.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-2.5 transition-colors duration-300 hover:text-white"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0" />@{brand.handle}
                </a>
              </li>
              <li className="flex items-start gap-2.5 leading-relaxed">
                <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-white/50" />
                <span>
                  {brand.address}
                  <br />
                  {brand.city}, {brand.region}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-10 text-[11px] leading-relaxed text-white/50">
          Propuesta no oficial, sin afiliación con la marca; se retira a solicitud del negocio.
        </p>

        <div className="mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-6 text-[11px] leading-relaxed text-silver sm:flex-row sm:items-center sm:justify-between md:mt-8">
          <p>© {year} MONACO Studio. Todos los derechos reservados.</p>
          <p className="text-white/55">
            Catálogo editorial sin precios en web. Disponibilidad por WhatsApp.
          </p>
        </div>
      </div>
    </footer>
  )
}
