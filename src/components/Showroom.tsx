import { brand, getProductImageSrcSet, products } from '../data/lookbook'
import { assetUrl } from '../utils/asset'
import { whatsappUrls } from '../utils/whatsapp'
import {
  ArrowUpRightIcon,
  ExpandIcon,
  InstagramIcon,
  MapPinIcon,
  WhatsAppIcon,
} from './Icons'

interface ShowroomProps {
  onOpenProduct: (productId: string) => void
}

const feedIds = ['mnc-04', 'mnc-06', 'mnc-01', 'mnc-08', 'mnc-05', 'mnc-02']
const feedProducts = feedIds
  .map((id) => products.find((product) => product.id === id))
  .filter((product): product is NonNullable<typeof product> => Boolean(product))

export function Showroom({ onOpenProduct }: ShowroomProps) {
  return (
    <section
      id="showroom"
      aria-labelledby="showroom-title"
      className="relative overflow-hidden border-t border-white/10 bg-[#070708] py-20 md:py-28 lg:py-36"
    >
      <span
        aria-hidden="true"
        className="text-outline pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[21vw] font-bold uppercase leading-none tracking-[-0.04em] opacity-30"
      >
        Showroom
      </span>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[34rem] w-[34rem] rounded-full bg-white/[0.035] blur-[120px]"
      />

      <div className="container-editorial relative">
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="eyebrow">Punto físico / Showroom</p>
            <h2
              id="showroom-title"
              className="mt-5 font-display text-[clamp(2.4rem,5.8vw,5.6rem)] font-semibold uppercase leading-[0.96] tracking-[-0.01em] md:mt-6"
            >
              <span className="block text-white">Visita nuestro</span>
              <span className="text-chrome block">showroom.</span>
            </h2>
          </div>
          <p className="max-w-md text-pretty text-[15px] leading-relaxed text-silver md:text-base lg:col-span-4 lg:col-start-9 lg:pb-1.5">
            Queremos que te pruebes las piezas, sientas la caída y armes tu
            outfit con calma. Agenda tu visita y te recibimos con asesoría
            personalizada.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-12 lg:gap-6">
          {/* Tarjeta de ubicación */}
          <div className="chrome-edge relative flex flex-col overflow-hidden rounded-[2px] bg-[#0B0B0D] lg:col-span-7">
            <div aria-hidden="true" className="showroom-grid-bg absolute inset-0" />

            <svg
              aria-hidden="true"
              viewBox="0 0 640 640"
              fill="none"
              className="pointer-events-none absolute -right-28 top-1/2 hidden h-[118%] w-auto -translate-y-1/2 xl:block xl:-right-24"
            >
              <g stroke="white" strokeOpacity="0.11" strokeWidth="1">
                <path d="M-20 150 L210 150 L340 280 L680 280" />
                <path d="M110 -20 L110 230 L270 390 L270 680" />
                <path d="M430 -20 L430 190 L570 330 L570 680" />
                <path d="M-20 500 L240 500 L390 350" />
                <path d="M40 660 L250 450 L250 90" />
                <path d="M330 660 L480 510 L480 60" />
                <circle cx="400" cy="330" r="54" />
                <circle cx="400" cy="330" r="108" strokeDasharray="3 8" />
                <circle cx="400" cy="330" r="190" />
                <path d="M400 70 V590" strokeDasharray="2 7" />
                <path d="M140 330 H660" strokeDasharray="2 7" />
              </g>
              <g stroke="white" strokeOpacity="0.45" strokeWidth="1">
                <path d="M400 288 V372" />
                <path d="M358 330 H442" />
              </g>
              <g transform="translate(400 330)">
                <circle r="22" stroke="white" strokeOpacity="0.45" />
                <circle r="11" stroke="white" strokeOpacity="0.85" />
                <path
                  d="M0 -34 L4.5 -4.5 L34 0 L4.5 4.5 L0 34 L-4.5 4.5 L-34 0 L-4.5 -4.5 Z"
                  fill="white"
                  fillOpacity="0.9"
                />
              </g>
            </svg>

            <div aria-hidden="true" className="showroom-map-fade absolute inset-0" />

            <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-8 lg:p-10">
              <div className="flex items-center justify-between gap-4">
                <span className="glass-chip">
                  <MapPinIcon className="h-3.5 w-3.5" />
                  Showroom MONACO
                </span>
                <span className="section-label hidden text-[10px] tracking-[0.2em] sm:inline">
                  {brand.coordinates}
                </span>
              </div>

              <div className="mt-10 max-w-[27rem] md:mt-14 xl:max-w-[29rem]">
                <h3 className="font-display text-[clamp(2rem,4vw,3.65rem)] font-semibold uppercase leading-[0.98] tracking-[-0.005em] text-white">
                  Copacabana,
                  <br />
                  <span className="text-chrome">Antioquia.</span>
                </h3>

                <div className="mt-6 flex items-start gap-3.5 md:mt-7">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 bg-black/40 text-white">
                    <MapPinIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-base font-medium text-white md:text-lg">
                      {brand.address}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-silver">
                      {brand.addressReference}. {brand.showroomNote}
                    </p>
                  </div>
                </div>

                <p className="mt-6 max-w-[46ch] text-pretty text-sm leading-relaxed text-silver md:text-[15px]">
                  Escríbenos antes de venir. Coordinamos tu visita para que te
                  pruebes las piezas con calma y salgas con el outfit resuelto.
                </p>
              </div>

              <dl className="mt-9 grid grid-cols-3 divide-x divide-white/10 border-y border-white/10 md:mt-11">
                <div className="py-4 pr-3">
                  <dt className="section-label text-[9px] tracking-[0.2em]">Atención</dt>
                  <dd className="mt-1.5 text-[13px] leading-snug text-white/90">
                    Con cita previa
                  </dd>
                </div>
                <div className="px-3 py-4 md:px-4">
                  <dt className="section-label text-[9px] tracking-[0.2em]">Asesoría</dt>
                  <dd className="mt-1.5 text-[13px] leading-snug text-white/90">
                    De outfit 1 a 1
                  </dd>
                </div>
                <div className="py-4 pl-3 md:pl-4">
                  <dt className="section-label text-[9px] tracking-[0.2em]">Envíos</dt>
                  <dd className="mt-1.5 text-[13px] leading-snug text-white/90">
                    A toda Colombia
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <a
                  href={whatsappUrls.showroom}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chrome-button h-12 whitespace-nowrap px-5 text-[10.5px] font-semibold uppercase tracking-[0.13em] xl:px-6 xl:text-[11px] xl:tracking-[0.15em]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  Agendar visita por WhatsApp
                </a>
                <a
                  href={brand.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ghost-button h-12 whitespace-nowrap px-5 text-[10.5px] font-medium uppercase tracking-[0.13em] xl:px-6 xl:text-[11px] xl:tracking-[0.15em]"
                >
                  Cómo llegar
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Tarjeta de Instagram */}
          <div className="chrome-edge relative flex flex-col overflow-hidden rounded-[2px] bg-[#0E0E10] p-5 sm:p-6 lg:col-span-5 lg:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-white/[0.055] blur-[70px]"
            />

            <div className="relative flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black">
                  <img
                    src={assetUrl('images/logo-monaco.webp')}
                    alt=""
                    width={1199}
                    height={711}
                    loading="lazy"
                    decoding="async"
                    className="h-5 w-auto"
                  />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">
                    {brand.name}
                  </p>
                  <p className="truncate text-xs text-silver">@{brand.handle}</p>
                </div>
              </div>
              <InstagramIcon className="h-5 w-5 shrink-0 text-white/65" />
            </div>

            <div className="relative mt-5">
              <h3 className="font-display text-2xl font-semibold uppercase leading-[1.08] text-white md:text-[1.7rem]">
                El feed del <span className="text-chrome">estudio</span>
              </h3>
              <p className="mt-2.5 max-w-sm text-pretty text-sm leading-relaxed text-silver">
                Drops, combinaciones y novedades directo desde Instagram. Toca
                una foto para abrir la pieza.
              </p>
            </div>

            <div className="relative mt-5 grid grid-cols-3 gap-1.5">
              {feedProducts.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  className="feed-tile group/tile"
                  onClick={() => onOpenProduct(product.id)}
                  aria-label={`Ver ${product.name} desde el feed de Instagram`}
                >
                  <img
                    src={product.imageSmall}
                    srcSet={getProductImageSrcSet(product)}
                    sizes="(min-width: 1024px) 11vw, 30vw"
                    width={product.imageWidth}
                    height={product.imageHeight}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: product.objectPosition ?? '50% 50%' }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 z-10 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/60 text-white backdrop-blur-md">
                      <ExpandIcon className="h-3.5 w-3.5" />
                    </span>
                  </span>
                </button>
              ))}
            </div>

            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Seguir a @${brand.handle} en Instagram (se abre en una pestaña nueva)`}
              className="ghost-button relative mt-5 h-12 w-full px-5 text-[11px] font-medium uppercase tracking-[0.15em]"
            >
              <InstagramIcon className="h-4 w-4 shrink-0" />
              Seguir a @{brand.handle}
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
