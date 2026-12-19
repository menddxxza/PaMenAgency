import { useLocation } from 'react-router-dom'

/**
 * Pami en la cabecera de cada pestaña (diciembre de 2026).
 *
 * La pose se elige por la ruta, así ninguna página tiene que acordarse de
 * pasarla. Las páginas legales y las que no están en la lista van sin Pami.
 */
/**
 * `recorte`: PNG/WebP sin fondo (las poses de la hoja de personaje, recortadas
 * con rembg). Una imagen con fondo llevaría un fundido en los bordes.
 * `medio`: la pose está cortada por la cintura y se funde por abajo.
 */
type Pose = { src: string; ancho: number; alto: number; alt: string; recorte?: boolean; medio?: boolean }

const POSES: Record<string, Pose> = {
  portatil: { src: '/pami/pose-portatil.webp', ancho: 654, alto: 1400, alt: 'Pami trabajando con un portátil', recorte: true },
  movil: { src: '/pami/pose-movil.webp', ancho: 1005, alto: 1303, alt: 'Pami sentado mirando el móvil', recorte: true },
  brazos: { src: '/pami/pose-brazos-cruzados.webp', ancho: 575, alto: 1400, alt: 'Pami con los brazos cruzados', recorte: true },
  pulgar: { src: '/pami/pose-pulgar.webp', ancho: 862, alto: 1400, alt: 'Pami guiñando un ojo con el pulgar hacia arriba', recorte: true, medio: true },
  senalando: { src: '/pami/pose-senalando.webp', ancho: 553, alto: 1400, alt: 'Pami señalando', recorte: true },
  cascos: { src: '/pami/pose-cascos.webp', ancho: 812, alto: 1260, alt: 'Pami con cascos, sentado y concentrado', recorte: true },
  sorpresa: { src: '/pami/pose-sorpresa.webp', ancho: 793, alto: 1400, alt: 'Pami sorprendido, con las manos en la cara', recorte: true, medio: true },
  proceso: { src: '/pami/pose-libreta.webp', ancho: 634, alto: 1400, alt: 'Pami tomando notas en una libreta', recorte: true },
  precios: { src: '/pami/pose-gafas.webp', ancho: 588, alto: 1400, alt: 'Pami con gafas de sol y los brazos cruzados', recorte: true },
}

const POR_RUTA: [string, keyof typeof POSES][] = [
  ['/servicios', 'portatil'],
  ['/herramientas', 'movil'],
  ['/nosotros', 'brazos'],
  ['/contacto', 'pulgar'],
  ['/referidos', 'pulgar'],
  ['/metodologia', 'proceso'],
  ['/sectores', 'senalando'],
  ['/soluciones', 'senalando'],
  ['/escenarios', 'senalando'],
  ['/conocimiento', 'cascos'],
  ['/ia-para-todos', 'cascos'],
  ['/novedades', 'cascos'],
  ['/faq', 'sorpresa'],
  ['/grietas-de-la-ia', 'sorpresa'],
  ['/diagnostico', 'precios'],
  ['/auditoria-ia', 'precios'],
  ['/calculadora', 'precios'],
]

export function usePosePami(): Pose | null {
  const { pathname } = useLocation()
  const encontrada = POR_RUTA.find(([ruta]) => pathname === ruta || pathname.startsWith(ruta + '/'))
  return encontrada ? POSES[encontrada[1]] : null
}

export function PamiCabecera({ pose }: { pose: Pose }) {
  return (
    <figure className="pami-cab">
      <span className="pami-cab__halo" aria-hidden="true" />
      <img
        src={pose.src}
        width={pose.ancho}
        height={pose.alto}
        alt={pose.alt}
        decoding="async"
        className={[
          'pami-cab__img',
          pose.recorte ? 'pami-cab__img--recorte' : 'pami-cab__img--fondo',
          pose.medio ? 'pami-cab__img--medio' : '',
        ]
          .join(' ')
          .trim()}
      />
    </figure>
  )
}
