import type { CSSProperties } from 'react'
import {
  categories,
  filterProducts,
  formatRef,
  getCategory,
  getProductImageSrcSet,
  type CategoryId,
  type Product,
  type Size,
} from '../data/lookbook'
import { whatsappUrls } from '../utils/whatsapp'
import { ArrowUpRightIcon, ExpandIcon, WhatsAppIcon } from './Icons'

interface LookbookProps {
  activeCategory: CategoryId
  onCategoryChange: (category: CategoryId) => void
  selectedSizes: Record<string, Size>
  onSelectSize: (productId: string, size: Size) => void
  onOpenProduct: (productId: string) => void
}

interface ProductCardProps {
  product: Product
  index: number
  size: Size
  onSelectSize: (productId: string, size: Size) => void
  onOpenProduct: (productId: string) => void
}

function ProductCard({
  product,
  index,
  size,
  onSelectSize,
  onOpenProduct,
}: ProductCardProps) {
  return (
    <article
      className="editorial-card min-w-0"
      style={{ '--i': index } as CSSProperties}
      aria-labelledby={`product-title-${product.id}`}
    >
      <div className="card-media">
        <button
          type="button"
          className="card-open"
          onClick={() => onOpenProduct(product.id)}
          aria-label={`Abrir vista de pasarela de ${product.name}, ${formatRef(product.ref)}`}
        >
          <img
            src={product.image}
            srcSet={getProductImageSrcSet(product)}
            sizes="(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 100vw"
            width={product.imageWidth}
            height={product.imageHeight}
            alt={product.imageAlt}
            loading={index < 2 ? 'eager' : 'lazy'}
            decoding="async"
            className="card-image"
            style={{ objectPosition: product.objectPosition ?? '50% 50%' }}
          />
          <span className="card-inner-frame" aria-hidden="true" />
          <span className="card-hover-label" aria-hidden="true">
            Vista de pasarela
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </span>
          <span className="card-expand" aria-hidden="true">
            <ExpandIcon className="h-4 w-4" />
          </span>
        </button>

        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-2 p-3 md:p-4"
          aria-hidden="true"
        >
          <span className="glass-chip">{formatRef(product.ref)}</span>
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
        </div>
      </div>

      <div className="mt-4 md:mt-5">
        <p className="section-label text-[10px] tracking-[0.22em]">{product.drop}</p>
        <h3
          id={`product-title-${product.id}`}
          className="mt-2 font-display text-[1.4rem] font-semibold uppercase leading-[1.15] tracking-[0.01em] text-white md:text-[1.6rem] xl:text-[1.8rem]"
        >
          <button
            type="button"
            className="card-title-link"
            onClick={() => onOpenProduct(product.id)}
          >
            {product.name}
          </button>
        </h3>
        <p className="mt-2.5 max-w-[48ch] text-pretty text-sm leading-relaxed text-silver">
          {product.tagline}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-white/10 pt-4">
          <div className="flex items-center gap-2.5">
            <span className="section-label text-[9.5px] tracking-[0.2em]">Talla</span>
            <div
              role="group"
              aria-label={`Elegir talla para ${product.name}`}
              className="flex items-center gap-1.5"
            >
              {product.sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  className="size-btn"
                  aria-pressed={size === option}
                  aria-label={`Talla ${option} para ${product.name}`}
                  onClick={() => onSelectSize(product.id, option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="detail-link"
            onClick={() => onOpenProduct(product.id)}
            aria-label={`Ver detalle de ${product.name}`}
          >
            Ver detalle
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  )
}

export function Lookbook({
  activeCategory,
  onCategoryChange,
  selectedSizes,
  onSelectSize,
  onOpenProduct,
}: LookbookProps) {
  const filtered = filterProducts(activeCategory)
  const activeCategoryData = getCategory(activeCategory)

  return (
    <section
      id="lookbook"
      aria-labelledby="lookbook-title"
      className="relative bg-ink pb-20 pt-20 md:pb-28 md:pt-28 lg:pb-36 lg:pt-32"
    >
      <div className="container-editorial">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div>
            <p className="eyebrow">El archivo / Edición 01</p>
            <h2
              id="lookbook-title"
              className="mt-5 font-display text-[clamp(2.6rem,6.6vw,6.4rem)] font-semibold uppercase leading-[0.92] tracking-[-0.02em] md:mt-6"
            >
              <span className="text-chrome">Lookbook</span>{' '}
              <span className="text-white/90">2026</span>
            </h2>
          </div>
          <p className="max-w-md text-pretty text-[15px] leading-relaxed text-silver md:text-base lg:pb-1.5">
            Ocho piezas curadas para armar tu uniforme. Toca cualquier foto para
            abrir la <span className="text-white">vista de pasarela</span>, elige
            tu talla y consulta disponibilidad al instante.
          </p>
        </div>
      </div>

      <div className="filter-bar mt-9 md:mt-12">
        <div className="container-editorial">
          <div
            className="filter-scroll py-2"
            role="group"
            aria-label="Filtrar lookbook por categoría"
          >
            {categories.map((category) => {
              const count = filterProducts(category.id).length
              const isActive = category.id === activeCategory
              return (
                <button
                  key={category.id}
                  type="button"
                  className="filter-tab"
                  aria-pressed={isActive}
                  onClick={() => onCategoryChange(category.id)}
                >
                  {category.label}
                  <span className="filter-count">
                    {String(count).padStart(2, '0')}
                  </span>
                  <span className="sr-only">
                    {count === 1 ? ' pieza' : ' piezas'}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="container-editorial">
        <div className="mt-6 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 md:mt-8">
          <p className="text-sm leading-relaxed text-silver">
            <span className="text-white">{activeCategoryData.label}</span>
            {' — '}
            {activeCategoryData.note}
          </p>
          <p
            className="section-label shrink-0 text-[10px] tracking-[0.2em]"
            aria-live="polite"
            aria-atomic="true"
          >
            {String(filtered.length).padStart(2, '0')}{' '}
            {filtered.length === 1 ? 'pieza' : 'piezas'}
          </p>
        </div>

        {filtered.length > 0 ? (
          <div key={activeCategory} className="editorial-grid grid-enter mt-8 md:mt-10">
            {filtered.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                size={selectedSizes[product.id] ?? 'M'}
                onSelectSize={onSelectSize}
                onOpenProduct={onOpenProduct}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 border border-white/10 bg-carbon p-8 text-center">
            <p className="text-sm text-silver">
              Aún no hay piezas en esta categoría. Escríbenos para conocer el próximo drop.
            </p>
          </div>
        )}

        <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center md:mt-20">
          <p className="max-w-xl text-pretty text-sm leading-relaxed text-silver">
            ¿Dudas con tu talla o quieres armar un look completo? Escríbenos y
            recibe asesoría de outfit sin compromiso.
          </p>
          <a
            href={whatsappUrls.general}
            target="_blank"
            rel="noopener noreferrer"
            className="ghost-button h-12 shrink-0 px-6 text-[11px] font-medium uppercase tracking-[0.16em]"
          >
            Asesoría de outfit
            <WhatsAppIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
