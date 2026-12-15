import { padIndex, products } from '../data/lookbook'

export function Manifesto() {
  const dropCount = new Set(products.map((product) => product.drop)).size

  return (
    <section
      id="manifiesto"
      aria-labelledby="manifesto-title"
      className="relative overflow-hidden border-b border-white/[0.07] bg-ink py-20 md:py-28 lg:py-36"
    >
      <span
        aria-hidden="true"
        className="text-outline pointer-events-none absolute -top-3 right-0 translate-x-[10%] select-none whitespace-nowrap font-display text-[22vw] font-bold uppercase leading-none tracking-[-0.04em] opacity-40"
      >
        Archivo
      </span>

      <div className="container-editorial relative">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="eyebrow">El archivo MONACO</p>
            <h2
              id="manifesto-title"
              className="mt-6 font-display text-[clamp(2.35rem,5.4vw,5.3rem)] font-semibold uppercase leading-[0.98] tracking-[-0.01em] md:mt-8"
            >
              <span className="block text-white">No vestimos</span>
              <span className="text-chrome block">tendencias.</span>
              <span className="mt-2 block text-white/35 md:mt-3">
                Construimos presencia.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-md text-pretty text-[15px] leading-relaxed text-silver md:text-base">
              MONACO es un archivo vivo de streetwear nacido en Copacabana,
              Antioquia. Curamos siluetas oversize, joggers de caída limpia y
              cápsulas de edición corta para quienes entienden el outfit como
              una forma de presencia.
            </p>
            <p className="mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-silver md:text-base">
              Aquí no hay carrito ni precios a la vista: cada pieza se consulta
              directo con nosotros para confirmar talla, disponibilidad y envío.
            </p>

            <dl className="mt-9 grid grid-cols-3 divide-x divide-white/10 border-y border-white/10">
              <div className="py-5 pr-3">
                <dt className="section-label text-[9.5px]">Piezas</dt>
                <dd className="text-chrome mt-2 font-display text-3xl font-semibold leading-none tabular-nums md:text-4xl">
                  {padIndex(products.length)}
                </dd>
              </div>
              <div className="px-3 py-5 md:px-4">
                <dt className="section-label text-[9.5px]">Drops</dt>
                <dd className="text-chrome mt-2 font-display text-3xl font-semibold leading-none tabular-nums md:text-4xl">
                  {padIndex(dropCount)}
                </dd>
              </div>
              <div className="py-5 pl-3 md:pl-4">
                <dt className="section-label text-[9.5px]">Tallas</dt>
                <dd className="text-chrome mt-2 font-display text-2xl font-semibold leading-none sm:text-3xl md:text-[2.1rem]">
                  S–XL
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
