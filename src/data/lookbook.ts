/**
 * MONACO — Fuente única de verdad del lookbook.
 *
 * Para actualizar el catálogo, el WhatsApp o el showroom solo edita este archivo.
 * No hay precios: toda disponibilidad se confirma por WhatsApp.
 */

import { assetUrl } from '../utils/asset'

export type Size = 'S' | 'M' | 'L' | 'XL'
export type StockStatus = 'Drop Activo' | 'Pocas Unidades'
export type CategoryId =
  | 'todos'
  | 'conjuntos'
  | 'camisetas'
  | 'pantalones'
  | 'drops'
export type ProductCategory = Exclude<CategoryId, 'todos'>

export interface Category {
  id: CategoryId
  label: string
  note: string
}

export interface Product {
  id: string
  ref: string
  name: string
  drop: string
  categories: ProductCategory[]
  categoryLabel: string
  status: StockStatus
  sizes: Size[]
  image: string
  imageSmall: string
  imageWidth: number
  imageHeight: number
  imageAlt: string
  objectPosition?: string
  tagline: string
  description: string
  fit: string
  fabric: string
  composition: string
  details: string[]
}

const dropImage = (file: string) => assetUrl(`images/drops/${file}`)

export const SIZES: Size[] = ['S', 'M', 'L', 'XL']

/** Cambia este número para actualizar todos los enlaces de WhatsApp. */
export const WHATSAPP_NUMBER = '573015013176'

export const brand = {
  name: 'MONACO',
  studio: 'MONACO Studio',
  handle: 'monaco_study',
  instagramUrl: 'https://www.instagram.com/monaco_study',
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: '+57 301 501 3176',
  city: 'Copacabana',
  region: 'Antioquia, Colombia',
  address: 'Cra. 52A #41-62',
  addressReference: 'Punto de referencia: Miscelánea El Viejosanti',
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Cra.+52A+%2341-62%2C+Copacabana%2C+Antioquia%2C+Colombia',
  coordinates: '6.3461° N / 75.5100° W',
  season: 'Colección 2026',
  archive: 'Streetwear Archive',
  shipping: 'Envíos nacionales a toda Colombia',
  showroomNote: 'Atención personalizada con cita previa.',
  inquiryCta: 'Consultar disponibilidad y precio por WhatsApp',
} as const

export const categories: Category[] = [
  {
    id: 'todos',
    label: 'Todos',
    note: 'Archivo completo: conjuntos, camisetas y cápsulas de autor.',
  },
  {
    id: 'conjuntos',
    label: 'Conjuntos',
    note: 'Looks completos: camiseta + jogger listos para usar.',
  },
  {
    id: 'camisetas',
    label: 'Oversize / Camisetas',
    note: 'Camisetas de corte amplio y caída relajada.',
  },
  {
    id: 'pantalones',
    label: 'Pantalones / Cargo',
    note: 'Joggers y siluetas relaxed que completan los conjuntos del archivo.',
  },
  {
    id: 'drops',
    label: 'Drops Exclusivos',
    note: 'Cápsulas limitadas: camisetas de archivo y gorras de edición corta.',
  },
]

export const products: Product[] = [
  {
    id: 'mnc-01',
    ref: 'MNC-01',
    name: 'Conjunto MST Bone',
    drop: 'Drop 01 / Essentials',
    categories: ['conjuntos', 'pantalones'],
    categoryLabel: 'Conjunto completo',
    status: 'Drop Activo',
    sizes: SIZES,
    image: dropImage('mnc-01.webp'),
    imageSmall: dropImage('mnc-01-sm.webp'),
    imageWidth: 1222,
    imageHeight: 1364,
    imageAlt:
      'Camiseta blanca con estampado MST en tono arena y jogger oliva sobre piso de madera clara',
    objectPosition: '50% 50%',
    tagline: 'Blanco hueso, oliva y una actitud que no pide permiso.',
    description:
      'Camiseta blanca de corte relajado con print frontal MST en tono arena, combinada con jogger oliva de caída limpia y cintura elástica. Un uniforme diario para la calle, el estudio o la noche.',
    fit: 'Relajado: camiseta recta y jogger de caída suave.',
    fabric: 'Algodón de tacto suave y felpa ligera con acabado mate.',
    composition: 'Camiseta MST + jogger oliva.',
    details: [
      'Print frontal en contraste tono arena',
      'Cintura elástica con cordón y puños ribeteados',
      'Paleta neutra lista para combinar',
    ],
  },
  {
    id: 'mnc-02',
    ref: 'MNC-02',
    name: 'Conjunto Trefoil Storm',
    drop: 'Drop 02 / Concrete',
    categories: ['conjuntos', 'pantalones'],
    categoryLabel: 'Conjunto completo',
    status: 'Pocas Unidades',
    sizes: SIZES,
    image: dropImage('mnc-02.webp'),
    imageSmall: dropImage('mnc-02-sm.webp'),
    imageWidth: 1346,
    imageHeight: 1520,
    imageAlt:
      'Camiseta gris humo con gráfico frontal y jogger negro sobre superficie de concreto claro',
    objectPosition: '50% 50%',
    tagline: 'Gris humo sobre negro: la fórmula del archivo urbano.',
    description:
      'Camiseta gris humo de silueta oversize con gráfico frontal de alto contraste y jogger negro de corte tapered. Caída amplia, contraste medido y una energía que domina sin esfuerzo.',
    fit: 'Oversize: hombros caídos y jogger tapered.',
    fabric: 'Algodón de peso medio y felpa suave con acabado lavado.',
    composition: 'Camiseta gráfica + jogger negro.',
    details: [
      'Estampado frontal negro sobre gris humo',
      'Jogger con cintura elástica y puño ajustado',
      'Paleta neutra fácil de combinar',
    ],
  },
  {
    id: 'mnc-03',
    ref: 'MNC-03',
    name: 'Conjunto Archive Cream',
    drop: 'Drop 03 / Off White',
    categories: ['conjuntos', 'pantalones'],
    categoryLabel: 'Conjunto completo',
    status: 'Drop Activo',
    sizes: SIZES,
    image: dropImage('mnc-03.webp'),
    imageSmall: dropImage('mnc-03-sm.webp'),
    imageWidth: 1240,
    imageHeight: 1446,
    imageAlt:
      'Camiseta crema con estampado gráfico al pecho y jogger negro sobre concreto gris',
    objectPosition: '50% 50%',
    tagline: 'Crema, negro y un print que rompe la calma.',
    description:
      'Camiseta crema de fit relajado con estampado gráfico al pecho y jogger negro de caída recta. La mezcla exacta entre suavidad y filo streetwear para armar tu uniforme sin pensarlo dos veces.',
    fit: 'Relajado: camiseta amplia y jogger de caída recta.',
    fabric: 'Algodón suave con acabado mate y felpa liviana.',
    composition: 'Camiseta gráfica + jogger negro.',
    details: [
      'Print gráfico de contraste en el pecho',
      'Jogger negro con cintura elástica',
      'Look versátil de día o de noche',
    ],
  },
  {
    id: 'mnc-04',
    ref: 'MNC-04',
    name: 'Box Tee & Cap Onyx',
    drop: 'Drop 04 / Monochrome Box',
    categories: ['camisetas', 'drops'],
    categoryLabel: 'Camiseta + gorra',
    status: 'Pocas Unidades',
    sizes: SIZES,
    image: dropImage('mnc-04.webp'),
    imageSmall: dropImage('mnc-04-sm.webp'),
    imageWidth: 1400,
    imageHeight: 1408,
    imageAlt:
      'Camiseta negra oversize con recuadro box logo blanco y gorra negra a juego sobre piso claro',
    objectPosition: '50% 45%',
    tagline: 'Negro absoluto, logo blanco y gorra a juego.',
    description:
      'Camiseta negra de corte amplio con emblema box logo blanco al pecho y gorra negra de seis paneles. Un dúo monocromo de presencia inmediata, pensado para quienes saben que menos es más.',
    fit: 'Oversize: silueta amplia y manga relajada.',
    fabric: 'Algodón de peso medio con caída estructurada; gorra en sarga.',
    composition: 'Camiseta box logo + gorra negra a juego.',
    details: [
      'Box logo blanco de alto contraste',
      'Gorra negra con bordado frontal',
      'Gorra de ajuste regulable',
    ],
  },
  {
    id: 'mnc-05',
    ref: 'MNC-05',
    name: 'Red Emblem Look',
    drop: 'Drop 04 / Monochrome Box',
    categories: ['camisetas', 'drops'],
    categoryLabel: 'Camiseta + gorras',
    status: 'Drop Activo',
    sizes: SIZES,
    image: dropImage('mnc-05.webp'),
    imageSmall: dropImage('mnc-05-sm.webp'),
    imageWidth: 1400,
    imageHeight: 1414,
    imageAlt:
      'Camiseta negra oversize con emblema rojo al pecho y dos gorras trucker en blanco y negro sobre concreto',
    objectPosition: '50% 45%',
    tagline: 'Negro total con un pulso rojo al pecho.',
    description:
      'Camiseta negra oversize con emblema rojo en el pecho, estilizada con gorras trucker en blanco y negro. Un look de archivo que mezcla lo minimalista con el detalle justo.',
    fit: 'Oversize: corte amplio y hombros relajados.',
    fabric: 'Algodón de tacto suave y caída fluida; gorras en sarga y malla.',
    composition: 'Camiseta emblema rojo + gorras de contraste.',
    details: [
      'Emblema rojo en el pecho',
      'Gorras trucker en dos tonos',
      'Piezas combinables por separado',
    ],
  },
  {
    id: 'mnc-06',
    ref: 'MNC-06',
    name: 'Gorra Script Onyx',
    drop: 'Drop 05 / Night Script',
    categories: ['drops'],
    categoryLabel: 'Gorra edición corta',
    status: 'Pocas Unidades',
    sizes: SIZES,
    image: dropImage('mnc-06.webp'),
    imageSmall: dropImage('mnc-06-sm.webp'),
    imageWidth: 1028,
    imageHeight: 1436,
    imageAlt:
      'Gorra negra con bordado script blanco al frente y detalles tono sobre tono, sostenida a mano',
    objectPosition: '50% 58%',
    tagline: 'Negro sobre negro, con firma blanca.',
    description:
      'Gorra negra de silueta estructurada con bordado script blanco al frente y detalles tono sobre tono. La pieza que cierra cualquier outfit con una sola intención.',
    fit: 'Ajuste regulable: visera curva.',
    fabric: 'Sarga estructurada con bordado de alto relieve.',
    composition: 'Gorra negra con visera curva.',
    details: [
      'Bordado frontal en blanco',
      'Detalles monocromos en el cuerpo',
      'Cierre ajustable trasero',
    ],
  },
  {
    id: 'mnc-07',
    ref: 'MNC-07',
    name: 'Gorra Arch Duo',
    drop: 'Drop 05 / Night Script',
    categories: ['drops'],
    categoryLabel: 'Gorra edición corta',
    status: 'Drop Activo',
    sizes: SIZES,
    image: dropImage('mnc-07.webp'),
    imageSmall: dropImage('mnc-07-sm.webp'),
    imageWidth: 1030,
    imageHeight: 1310,
    imageAlt:
      'Par de gorras de visera plana en blanco con negro y gris con negro, con bordado frontal en contraste',
    objectPosition: '50% 68%',
    tagline: 'Dos tonos, una misma silueta que firma el look.',
    description:
      'Dúo de gorras de visera plana en blanco con negro y gris con negro, con bordado frontal en contraste y silueta estructurada. Elige tu favorita o combínalas para elevar un look básico.',
    fit: 'Ajuste regulable: visera plana.',
    fabric: 'Sarga estructurada con bordados en contraste.',
    composition: 'Gorra bicolor: blanco/negro o gris/negro.',
    details: [
      'Bordado frontal en hilo claro',
      'Visera plana con pespunte blanco',
      'Dos combinaciones de color disponibles',
    ],
  },
  {
    id: 'mnc-08',
    ref: 'MNC-08',
    name: 'Gorra Monogram Ice',
    drop: 'Drop 06 / Ice Monogram',
    categories: ['drops'],
    categoryLabel: 'Gorra edición corta',
    status: 'Pocas Unidades',
    sizes: SIZES,
    image: dropImage('mnc-08.webp'),
    imageSmall: dropImage('mnc-08-sm.webp'),
    imageWidth: 1028,
    imageHeight: 1406,
    imageAlt:
      'Gorra negra de visera blanca con monograma bordado en hilo claro, sostenida a mano',
    objectPosition: '50% 62%',
    tagline: 'Copa negra, visera blanca, monograma que firma.',
    description:
      'Gorra de visera plana con copa negra, visera blanca y monograma bordado en hilo claro. Un contraste limpio y directo que aterriza el ADN gótico de MONACO en tu día a día.',
    fit: 'Ajuste regulable: visera plana.',
    fabric: 'Sarga estructurada con bordado frontal en relieve.',
    composition: 'Gorra negra con visera blanca.',
    details: [
      'Monograma bordado en hilo claro',
      'Visera blanca de alto contraste',
      'Cierre ajustable trasero',
    ],
  },
]

export function getCategory(id: CategoryId): Category {
  return categories.find((category) => category.id === id) ?? categories[0]
}

export function filterProducts(categoryId: CategoryId): Product[] {
  if (categoryId === 'todos') return products
  return products.filter((product) => product.categories.includes(categoryId))
}

export function getProductImageSrcSet(product: Product): string {
  return `${product.imageSmall} 720w, ${product.image} 1400w`
}

export function formatRef(ref: string): string {
  return `REF. ${ref}`
}

export function padIndex(value: number): string {
  return String(value).padStart(2, '0')
}
