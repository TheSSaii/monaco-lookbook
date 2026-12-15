import { useEffect, useState } from 'react'
import { brand } from '../data/lookbook'
import { whatsappUrls } from '../utils/whatsapp'
import { InstagramIcon, MenuIcon, WhatsAppIcon } from './Icons'
import { assetUrl } from '../utils/asset'

interface HeaderProps {
  onOpenMenu: () => void
}

export function Header({ onOpenMenu }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50" data-scrolled={scrolled}>
      <div className="container-editorial flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <a href="#top" className="flex shrink-0 items-center gap-3">
          <img
            src={assetUrl('images/logo-monaco.webp')}
            alt="MONACO"
            width={1199}
            height={711}
            className="h-8 w-auto drop-shadow-[0_0_12px_rgba(255,255,255,0.18)] md:h-9"
          />
          <span aria-hidden="true" className="hidden h-4 w-px bg-white/20 sm:block" />
          <span className="hidden text-[10px] font-medium uppercase tracking-[0.28em] text-silver lg:inline">
            Archive 2026
          </span>
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-9 md:flex lg:gap-12">
          <a href="#manifiesto" className="nav-link">
            Archivo
          </a>
          <a href="#lookbook" className="nav-link">
            Lookbook
          </a>
          <a href="#showroom" className="nav-link">
            Showroom
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir Instagram de MONACO (@monaco_study)"
            className="hidden h-10 w-10 items-center justify-center border border-white/15 bg-white/[0.03] text-white transition-colors duration-300 hover:border-white/60 hover:bg-white/[0.08] md:inline-flex"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
          <a
            href={whatsappUrls.general}
            target="_blank"
            rel="noopener noreferrer"
            className="chrome-button hidden h-10 px-5 text-[10.5px] font-semibold uppercase tracking-[0.18em] md:inline-flex"
          >
            Hablemos
            <WhatsAppIcon className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Abrir menú de navegación"
            className="inline-flex h-10 items-center gap-2.5 border border-white/15 bg-white/[0.03] px-3.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:border-white/50 hover:bg-white/[0.08] md:hidden"
          >
            Menú
            <MenuIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  )
}
