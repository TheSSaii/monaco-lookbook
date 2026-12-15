import { brand } from '../data/lookbook'
import { whatsappUrls } from '../utils/whatsapp'
import { useModalA11y } from '../hooks/useModalA11y'
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  InstagramIcon,
  WhatsAppIcon,
} from './Icons'

interface MobileMenuProps {
  onClose: () => void
}

const sectionLinks = [
  { label: 'Lookbook 2026', href: '#lookbook' },
  { label: 'El archivo', href: '#manifiesto' },
  { label: 'Showroom', href: '#showroom' },
] as const

export function MobileMenu({ onClose }: MobileMenuProps) {
  const menuRef = useModalA11y<HTMLDivElement>(true, onClose)

  return (
    <div
      ref={menuRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación"
      tabIndex={-1}
      className="mobile-menu"
    >
      <div className="container-editorial flex h-16 shrink-0 items-center justify-between gap-4 border-b border-white/10">
        <span className="flex items-center gap-3">
          <img
            src="/images/logo-monaco.webp"
            alt="MONACO"
            width={1199}
            height={711}
            className="h-8 w-auto drop-shadow-[0_0_12px_rgba(255,255,255,0.18)]"
          />
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar menú de navegación"
          data-autofocus
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </div>

      <div className="container-editorial flex flex-1 flex-col justify-center py-10">
        <p className="section-label">Navegación</p>
        <nav aria-label="Secciones y redes de MONACO" className="mt-5">
          {sectionLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="mobile-menu-link"
            >
              {link.label}
              <ArrowRightIcon className="h-5 w-5 shrink-0 text-white/40" />
            </a>
          ))}
          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="mobile-menu-link"
          >
            <span className="inline-flex items-center gap-3">
              <InstagramIcon className="h-6 w-6 shrink-0 text-white/70" />
              Instagram
            </span>
            <ArrowUpRightIcon className="h-5 w-5 shrink-0 text-white/40" />
          </a>
          <a
            href={whatsappUrls.catalog}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="mobile-menu-link"
          >
            <span className="inline-flex items-center gap-3">
              <WhatsAppIcon className="h-6 w-6 shrink-0 text-white/70" />
              WhatsApp
            </span>
            <ArrowUpRightIcon className="h-5 w-5 shrink-0 text-white/40" />
          </a>
        </nav>

        <div className="mt-10 flex flex-col gap-1.5 text-xs leading-relaxed text-silver">
          <p>@{brand.handle} · {brand.whatsappDisplay}</p>
          <p>
            {brand.city}, {brand.region} · {brand.shipping}
          </p>
        </div>
      </div>
    </div>
  )
}
