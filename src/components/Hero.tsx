import type { CSSProperties } from 'react'
import { brand } from '../data/lookbook'
import { whatsappUrls } from '../utils/whatsapp'
import { ArrowDownIcon, InstagramIcon, MapPinIcon, WhatsAppIcon } from './Icons'
import { assetUrl } from '../utils/asset'

function delay(ms: number): CSSProperties {
  return { '--delay': `${ms}ms` } as CSSProperties
}

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="hero-section flex min-h-[100svh] flex-col"
    >
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="hero-beam" aria-hidden="true" />

      <div className="hero-container container-editorial relative z-10 flex flex-1 flex-col pb-[4.75rem] pt-20 md:pb-0">
        <div
          className="hero-top hero-anim flex items-center justify-between gap-4 border-b border-white/[0.08] pb-3.5 text-[10px] font-medium uppercase tracking-[0.2em] text-silver md:pb-4 md:text-[11px] md:tracking-[0.24em]"
          style={delay(30)}
        >
          <span className="inline-flex items-center gap-2">
            <MapPinIcon className="h-3.5 w-3.5 shrink-0" />
            {brand.city}, Antioquia
          </span>
          <span className="hidden text-right sm:inline">
            Archivo 01 / {brand.season}
          </span>
          <span className="sm:hidden">2026</span>
        </div>

        <div className="hero-center flex flex-1 flex-col items-center justify-center py-5 text-center md:py-6">
          <p
            className="hero-eyebrow hero-anim inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-white/70 md:text-[11px] md:tracking-[0.32em]"
            style={delay(90)}
          >
            <span aria-hidden="true" className="hidden h-px w-8 bg-white/35 sm:block" />
            Moda urbana / Edición limitada
            <span aria-hidden="true" className="hidden h-px w-8 bg-white/35 sm:block" />
          </p>

          <div className="hero-stage mt-1 md:mt-2">
            <span className="hero-halo" aria-hidden="true" />
            <span className="hero-orbit" aria-hidden="true" />
            <span className="hero-orbit-mark" aria-hidden="true" />
            <img
              src={assetUrl('images/logo-monaco.webp')}
              alt="Emblema alado cromado de MONACO"
              width={1199}
              height={711}
              fetchPriority="high"
              decoding="async"
              className="hero-logo hero-emblem-enter"
            />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <h1
              id="hero-title"
              className="hero-title hero-anim text-chrome mt-1 text-[clamp(1.9rem,5.4vw,5rem)] md:mt-2 md:text-[clamp(2.05rem,5.4vw,5rem)]"
              style={delay(220)}
            >
              Colección 2026
            </h1>

            <p
              className="hero-subtitle hero-anim mt-4 flex items-center gap-3.5 text-[0.64rem] font-medium uppercase tracking-[0.34em] text-white/80 sm:gap-5 md:mt-5 md:text-xs md:tracking-[0.48em]"
              style={delay(320)}
            >
              <span aria-hidden="true" className="h-px w-6 bg-white/30 sm:w-9" />
              Streetwear Archive
              <span aria-hidden="true" className="h-px w-6 bg-white/30 sm:w-9" />
            </p>

            <p
              className="hero-copy hero-anim mt-5 max-w-[34rem] text-pretty text-[13.5px] leading-relaxed text-silver md:mt-6 md:text-[15px]"
              style={delay(400)}
            >
              Piezas de archivo, caída oversize y ediciones cortas. Consulta
              disponibilidad y recibe asesoría de outfit directo por WhatsApp.
            </p>

            <div
              className="hero-actions hero-anim mt-7 grid w-full max-w-md grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-3 md:mt-8"
              style={delay(480)}
            >
              <a
                href="#lookbook"
                className="chrome-button col-span-2 h-12 px-7 text-[11px] font-semibold uppercase tracking-[0.18em] sm:col-auto md:h-[3.15rem] md:px-8 md:text-xs"
              >
                Explorar lookbook
                <ArrowDownIcon className="h-4 w-4" />
              </a>
              <a
                href={whatsappUrls.general}
                target="_blank"
                rel="noopener noreferrer"
                className="ghost-button h-12 px-4 text-[10.5px] font-medium uppercase tracking-[0.14em] sm:px-5 sm:text-[11px] md:h-[3.15rem] md:px-6 md:text-xs md:tracking-[0.16em]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                WhatsApp
              </a>
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ghost-button h-12 px-4 text-[10.5px] font-medium uppercase tracking-[0.1em] sm:px-5 sm:text-[11px] md:h-[3.15rem] md:px-6 md:text-xs md:tracking-[0.12em]"
              >
                <InstagramIcon className="h-4 w-4 shrink-0" />@{brand.handle}
              </a>
            </div>
          </div>
        </div>

        <div
          className="hero-bottom-meta hero-anim hidden items-center justify-between gap-4 border-t border-white/[0.08] pb-5 pt-3.5 text-[10px] font-medium uppercase tracking-[0.18em] text-silver md:flex md:pb-7 md:pt-4 md:tracking-[0.22em]"
          style={delay(620)}
        >
          <p className="max-w-[15rem] leading-relaxed sm:max-w-none">
            <span className="hidden sm:inline">
              Catálogo editorial / Disponibilidad por WhatsApp
            </span>
            <span className="sm:hidden">Edición 2026</span>
          </p>
          <a
            href="#manifiesto"
            className="group inline-flex shrink-0 items-center gap-2.5 text-white/80 transition-colors duration-300 hover:text-white"
          >
            Descubre el archivo
            <ArrowDownIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
