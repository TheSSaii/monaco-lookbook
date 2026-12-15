import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  categories,
  filterProducts,
  products,
  SIZES,
  type CategoryId,
  type Size,
} from './data/lookbook'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Lookbook } from './components/Lookbook'
import { Manifesto } from './components/Manifesto'
import { Marquee } from './components/Marquee'
import { MobileDock } from './components/MobileDock'
import { MobileMenu } from './components/MobileMenu'
import { ProductModal } from './components/ProductModal'
import { Showroom } from './components/Showroom'

function parseCategory(value: string | null): CategoryId {
  return categories.some((category) => category.id === value)
    ? (value as CategoryId)
    : 'todos'
}

function parseSize(value: string | null): Size | null {
  return SIZES.includes(value as Size) ? (value as Size) : null
}

export default function App() {
  const [search, setSearch] = useState(() => window.location.search)
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedSizes, setSelectedSizes] = useState<Record<string, Size>>({})

  useEffect(() => {
    const handlePopState = () => setSearch(window.location.search)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const params = useMemo(() => new URLSearchParams(search), [search])
  const activeCategory = parseCategory(params.get('categoria'))
  const activeProductId = params.get('prenda')
  const urlSize = parseSize(params.get('talla'))
  const activeProduct = products.find((product) => product.id === activeProductId) ?? null

  const effectiveSizes = useMemo(() => {
    if (!activeProduct || !urlSize) return selectedSizes
    return { ...selectedSizes, [activeProduct.id]: urlSize }
  }, [activeProduct, selectedSizes, urlSize])

  const commitParams = useCallback(
    (updates: Record<string, string | null>) => {
      const next = new URLSearchParams(window.location.search)
      for (const [key, value] of Object.entries(updates)) {
        if (value === null || value === '') {
          next.delete(key)
        } else {
          next.set(key, value)
        }
      }
      const query = next.toString()
      const nextUrl = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`
      window.history.replaceState(null, '', nextUrl)
      setSearch(query ? `?${query}` : '')
    },
    [],
  )

  const listedProducts = useMemo(() => filterProducts(activeCategory), [activeCategory])

  const modalProducts = useMemo(() => {
    if (!activeProduct) return listedProducts
    return listedProducts.some((product) => product.id === activeProduct.id)
      ? listedProducts
      : products
  }, [activeProduct, listedProducts])

  const activeIndex = activeProduct
    ? modalProducts.findIndex((product) => product.id === activeProduct.id)
    : -1

  const handleCategoryChange = (category: CategoryId) => {
    commitParams({
      categoria: category === 'todos' ? null : category,
      prenda: null,
      talla: null,
    })
  }

  const handleSelectSizeOnCard = (productId: string, size: Size) => {
    setSelectedSizes((current) => ({ ...current, [productId]: size }))
    if (activeProduct?.id === productId) {
      commitParams({ talla: size })
    }
  }

  const handleOpenProduct = (productId: string) => {
    setMenuOpen(false)
    const size = effectiveSizes[productId] ?? 'M'
    commitParams({ prenda: productId, talla: size })
  }

  const handleCloseProduct = useCallback(() => {
    if (activeProduct) {
      const closingSize = effectiveSizes[activeProduct.id] ?? 'M'
      setSelectedSizes((current) =>
        current[activeProduct.id] === closingSize
          ? current
          : { ...current, [activeProduct.id]: closingSize },
      )
    }
    commitParams({ prenda: null, talla: null })
  }, [activeProduct, commitParams, effectiveSizes])

  const handleModalSizeChange = (size: Size) => {
    if (!activeProduct) return
    setSelectedSizes((current) => ({ ...current, [activeProduct.id]: size }))
    commitParams({ talla: size })
  }

  const navigateModal = useCallback(
    (direction: 1 | -1) => {
      if (!activeProduct || modalProducts.length === 0) return
      const nextIndex = (activeIndex + direction + modalProducts.length) % modalProducts.length
      const nextProduct = modalProducts[nextIndex]
      commitParams({
        prenda: nextProduct.id,
        talla: effectiveSizes[nextProduct.id] ?? 'M',
      })
    },
    [activeProduct, activeIndex, commitParams, effectiveSizes, modalProducts],
  )

  const handlePrevProduct = useCallback(() => navigateModal(-1), [navigateModal])
  const handleNextProduct = useCallback(() => navigateModal(1), [navigateModal])

  const overlayOpen = Boolean(activeProduct) || menuOpen

  return (
    <>
      <div id="top" inert={overlayOpen ? true : undefined}>
        <a href="#contenido" className="skip-link">
          Saltar al lookbook
        </a>

        <Header onOpenMenu={() => setMenuOpen(true)} />

        <main id="contenido" tabIndex={-1}>
          <Hero />
          <Marquee />
          <Manifesto />
          <Lookbook
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
            selectedSizes={effectiveSizes}
            onSelectSize={handleSelectSizeOnCard}
            onOpenProduct={handleOpenProduct}
          />
          <Showroom onOpenProduct={handleOpenProduct} />
        </main>

        <Footer />
        {!overlayOpen && <MobileDock />}
      </div>

      {activeProduct && (
        <ProductModal
          product={activeProduct}
          currentIndex={Math.max(activeIndex, 0)}
          total={modalProducts.length}
          selectedSize={effectiveSizes[activeProduct.id] ?? 'M'}
          onChangeSize={handleModalSizeChange}
          onClose={handleCloseProduct}
          onPrev={handlePrevProduct}
          onNext={handleNextProduct}
        />
      )}

      {menuOpen && !activeProduct && <MobileMenu onClose={() => setMenuOpen(false)} />}
    </>
  )
}
