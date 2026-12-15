import { useEffect, useRef } from 'react'
import {
  brand,
  formatRef,
  getProductImageSrcSet,
  padIndex,
  type Product,
  type Size,
} from '../data/lookbook'
import { useModalA11y } from '../hooks/useModalA11y'
import { buildProductInquiryUrl } from '../utils/whatsapp'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  WhatsAppIcon,
} from './Icons'

interface ProductModalProps {
  product: Product
  currentIndex: number
  total: number
  selectedSize: Size
  onChangeSize: (size: Size) => void
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export function ProductModal({
  product,
  currentIndex,
  total,
  selectedSize,
  onChangeSize,
  onClose,
  onPrev,
  onNext,
}: ProductModalProps) {
  const dialogRef = useModalA11y<HTMLDivElement>(true, onClose)
  const panelRef = useRef<HTMLDivElement>(null)
  const detailScrollRef = useRef<HTMLDivElement>(null)
  const inquiryUrl = buildProductInquiryUrl(product, selectedSize)

  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 })
    detailScrollRef.current?.scrollTo({ top: 0 })
  }, [product.id, panelRef])

  useEffect(() => {
    const handleArrowKeys = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onPrev()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNext()
      }
    }

    window.addEventListener('keydown', handleArrowKeys)
    return () => window.removeEventListener('keydown', handleArrowKeys)
  }, [onNext, onPrev])

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      aria-describedby="product-modal-description"
      tabIndex={-1}
      className="modal-root"
    >
      <div
        className="modal-backdrop"
        aria-hidden="true"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      />

      {/* En móvil el cierre queda fijo al viewport para seguir visible al hacer scroll. */}
      <button
        type="button"
        className="modal-close-mobile"
        onClick={onClose}
        aria-label="Cerrar vista de pasarela"
        data-autofocus
      >
        <CloseIcon className="h-5 w-5" />
      </button>

      <div ref={panelRef} className="modal-panel">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Cerrar vista de pasarela"
          data-autofocus
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <div className="modal-visual">
          <div className="modal-image-wrap">
            <img
              src={product.image}
              srcSet={getProductImageSrcSet(product)}
              sizes="(min-width: 1024px) 55vw, 100vw"
              width={product.imageWidth}
              height={product.imageHeight}
              alt={product.imageAlt}
              fetchPriority="high"
              decoding="async"
              className="modal-image"
              style={{ objectPosition: product.objectPosition ?? '50% 50%' }}
            />

            <div
              className="pointer-events-none absolute left-4 top-4 z-10 flex flex-col items-start gap-2 sm:left-6 sm:top-6 lg:left-8 lg:top-8"
              aria-hidden="true"
            >
              <span className="glass-chip">Vista de pasarela</span>
              <span className="glass-chip">{formatRef(product.ref)}</span>
            </div>

            <div
              className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6 lg:inset-x-8 lg:bottom-8"
              aria-hidden="true"
            >
              <span className="glass-chip">
                <span
                  className={
                    product.status === 'Pocas Unidades'
                      ? 'status-dot status-dot--low'
                      : 'status-dot'
                  }
                />
                {product.status}
              </span>
              <span className="glass-chip hidden sm:inline-flex">
                {product.categoryLabel}
              </span>
            </div>
          </div>
        </div>

        <div className="modal-detail">
          <div ref={detailScrollRef} className="modal-detail-scroll">
            <div className="p-6 pb-8 sm:p-8 lg:p-8 lg:pb-7 xl:px-10 xl:py-8">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pr-11 md:pr-12">
                <p className="section-label">{product.drop}</p>
                <div className="flex items-center gap-2">
                  <span className="mr-1 text-[11px] font-medium tabular-nums tracking-[0.2em] text-silver">
                    {padIndex(currentIndex + 1)} / {padIndex(total)}
                  </span>
                  <button
                    type="button"
                    className="nav-chip"
                    onClick={onPrev}
                    aria-label="Ver prenda anterior"
                  >
                    <ArrowLeftIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    className="nav-chip"
                    onClick={onNext}
                    aria-label="Ver siguiente prenda"
                  >
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="glass-chip">
                  <span
                    className={
                      product.status === 'Pocas Unidades'
                        ? 'status-dot status-dot--low'
                        : 'status-dot'
                    }
                  />
                  {product.status}
                </span>
                <span className="glass-chip text-silver">{product.categoryLabel}</span>
                <span className="glass-chip text-silver">{formatRef(product.ref)}</span>
              </div>

              <h2
                id="product-modal-title"
                className="mt-5 text-balance font-display text-[clamp(1.95rem,4.2vw,2.65rem)] font-semibold uppercase leading-[1.04] tracking-[0.005em] text-white"
              >
                {product.name}
              </h2>

              <p
                id="product-modal-description"
                className="mt-4 max-w-[54ch] text-pretty text-[15px] leading-relaxed text-silver lg:text-[14.5px]"
              >
                {product.description}
              </p>

              <dl className="mt-6 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-3">
                <div className="spec-cell">
                  <dt>Fit</dt>
                  <dd>{product.fit}</dd>
                </div>
                <div className="spec-cell">
                  <dt>Tela</dt>
                  <dd>{product.fabric}</dd>
                </div>
                <div className="spec-cell">
                  <dt>Composición</dt>
                  <dd>{product.composition}</dd>
                </div>
              </dl>

              <div className="mt-6">
                <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
                  <h3 className="section-label text-white">Selecciona tu talla</h3>
                  <span className="text-[11px] leading-relaxed text-silver">
                    ¿Entre tallas? Te asesoramos por WhatsApp.
                  </span>
                </div>
                <div
                  role="group"
                  aria-label={`Talla para ${product.name}`}
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {product.sizes.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className="size-btn size-btn--lg"
                      aria-pressed={selectedSize === option}
                      aria-label={`Talla ${option}`}
                      onClick={() => onChangeSize(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <ul
                aria-label="Detalles de la pieza"
                className="mt-6 space-y-2 border-t border-white/10 pt-5"
              >
                {product.details.map((detail) => (
                  <li key={detail} className="flex gap-3 text-sm leading-relaxed text-silver">
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-1 w-1 shrink-0 rotate-45 bg-white/70"
                    />
                    {detail}
                  </li>
                ))}
              </ul>

              <p className="sr-only" aria-live="polite">
                Mostrando {product.name}, talla {selectedSize} seleccionada.
              </p>
            </div>
          </div>

          <div className="modal-cta p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:p-6 lg:px-8 lg:py-5 xl:px-10 xl:py-6">
            <a
              href={inquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="chrome-button min-h-[3.6rem] w-full px-4 py-3.5 text-center text-[11px] font-semibold uppercase leading-[1.5] tracking-[0.11em] sm:text-xs sm:tracking-[0.13em]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span className="text-balance">{brand.inquiryCta}</span>
              <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
            </a>
            <p className="mt-3 text-center text-[11px] leading-relaxed text-silver">
              Talla seleccionada: <span className="font-medium text-white">{selectedSize}</span>
              <span aria-hidden="true"> · </span>
              Respuesta directa por WhatsApp
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
