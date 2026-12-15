import { brand } from '../data/lookbook'
import { whatsappUrls } from '../utils/whatsapp'
import { InstagramIcon, WhatsAppIcon } from './Icons'

export function MobileDock() {
  return (
    <nav className="mobile-dock md:hidden" aria-label="Acceso rápido a WhatsApp e Instagram">
      <div className="mobile-dock-inner grid grid-cols-[minmax(0,1.38fr)_minmax(0,0.95fr)] gap-1.5">
        <a
          href={whatsappUrls.catalog}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp directo: abrir chat con MONACO"
          className="dock-whatsapp chrome-button h-[3.25rem] min-w-0 px-3 text-[10.5px] font-semibold uppercase tracking-[0.11em]"
        >
          <WhatsAppIcon className="h-[1.15rem] w-[1.15rem] shrink-0" />
          <span className="truncate">WhatsApp directo</span>
        </a>
        <a
          href={brand.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram: abrir perfil de MONACO (@monaco_study)"
          className="dock-instagram inline-flex h-[3.25rem] min-w-0 items-center justify-center gap-2 rounded-[2px] border border-white/15 bg-white/[0.04] px-3 text-[10.5px] font-medium uppercase tracking-[0.11em] text-white transition-colors duration-300 hover:border-white/55 hover:bg-white/[0.08]"
        >
          <InstagramIcon className="h-[1.1rem] w-[1.1rem] shrink-0" />
          <span className="truncate">Instagram</span>
        </a>
      </div>
    </nav>
  )
}
