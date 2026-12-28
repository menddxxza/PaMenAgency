import { Link, Navigate, useParams } from 'react-router-dom'
import { Antetitulo, Bloque, CabeceraPestana, LlamadaFinal, escalon } from '@/components/pestanas/Bloques'
import { Check, EntradaHerramienta } from '@/components/sections/HerramientaPiezas'
import { PackHerramientas } from '@/components/sections/PackHerramientas'
import { PlanesHerramienta } from '@/components/sections/PlanesHerramienta'
import { herramientas, type Herramienta } from '@/content/herramientas'
import { site } from '@/content/site'
import { breadcrumbJsonLd, useSeo } from '@/lib/seo'

/** Página de una herramienta: vídeo, tres pasos, lo que se ve dentro y planes. */
export default function HerramientaDetalle() {
  const { slug } = useParams()
  const h = herramientas.find((x) => x.slug === slug)
  if (!h) return <Navigate to="/herramientas" replace />
  return <Contenido key={h.slug} h={h} />
}

function Contenido({ h }: { h: Herramienta }) {
  const path = `/herramientas/${h.slug}`
  const video = `/videos/${h.slug}.mp4`
  const portada = `/videos/${h.slug}.webp`
  useSeo({
    title: h.nombre,
    description: `${h.descripcion} ${h.prueba}`,
    path,
    jsonLd: [
      breadcrumbJsonLd([
        { name: 'Inicio', path: '/' },
        { name: 'Herramientas', path: '/herramientas' },
        { name: h.nombre, path },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: `${h.nombre} · ${site.name}`,
        description: h.descripcion,
        thumbnailUrl: `${site.url}${portada}`,
        contentUrl: `${site.url}${video}`,
        uploadDate: h.video.publicado ?? '2026-12-26T12:00:00+01:00',
        duration: `PT${h.video.segundos}S`,
      },
    ],
  })

  return (
    <>
      <CabeceraPestana antetitulo={h.nombre} titulo={<em>{h.frase}</em>} entradilla={h.descripcion}>
        <EntradaHerramienta ruta={h.ruta} />
        <p className="pt-herr-prueba">{h.prueba}</p>
      </CabeceraPestana>

      <Bloque>
        <div className={`pt-herr-como${h.video.horizontal ? ' pt-herr-como--ancho' : ''}`}>
          <div>
            <video
              className="pt-herr-video pm-reveal"
              controls
              playsInline
              preload="none"
              poster={portada}
              width={h.video.horizontal ? 1280 : 720}
              height={h.video.horizontal ? 720 : 1280}
              aria-label={`Vídeo: ${h.nombre}, ${h.video.segundos} segundos`}
            >
              <source src={video} type="video/mp4" />
            </video>
            {h.video.musica && (
              <p className="pt-herr-credito">
                Música:{' '}
                <a href={h.video.musica.enlace} target="_blank" rel="noopener noreferrer">
                  «{h.video.musica.titulo}»
                </a>
                , de {h.video.musica.autor} (
                <a href="https://creativecommons.org/licenses/by/3.0/deed.es" target="_blank" rel="noopener noreferrer">
                  CC BY 3.0
                </a>
                ). Editada para el vídeo.
              </p>
            )}
          </div>
          <div>
            <div className="pm-reveal">
              <Antetitulo>Cómo funciona</Antetitulo>
              <h2 className="pt-h2">
                Tres pasos y <em>listo</em>.
              </h2>
            </div>
            <ol className="pt-herr-pasos">
              {h.pasos.map(([titulo, texto], i) => (
                <li key={titulo} className="pm-reveal" style={escalon(i + 1, 90)}>
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Bloque>

      <Bloque>
        <div className="pt-centrado pm-reveal">
          <Antetitulo>Lo que ves dentro</Antetitulo>
          <h2 className="pt-h2">
            {h.ver.titulo[0]}
            <em>{h.ver.titulo[1]}</em>
            {h.ver.titulo[2]}
          </h2>
          <p className="pt-text">{h.ver.texto}</p>
        </div>
        <ul className="pt-herr-puntos pt-herr-ver pm-reveal">
          {h.ver.puntos.map((p) => (
            <li key={p}>
              <Check />
              {p}
            </li>
          ))}
        </ul>
      </Bloque>

      <PlanesHerramienta h={h} />
      <PackHerramientas />

      <Bloque estrecho>
        <p className="pt-herr-datos pm-reveal">
          Para probarla no te pedimos ningún dato, y la prueba se borra sola en menos de 48 horas.{' '}
          <Link className="pt-herr-enlace" to="/legal/privacidad">
            Qué hacemos con tus datos
          </Link>
        </p>
      </Bloque>

      <LlamadaFinal
        titulo={
          <>
            ¿La quieres <em>a tu medida</em>?
          </>
        }
        texto="La adaptamos a cómo trabaja tu empresa. El diagnóstico es gratis."
        principal={{ label: 'Cuéntanos tu caso', to: '/contacto' }}
        secundaria={{ label: 'Ver las otras herramientas', to: '/herramientas' }}
      />
    </>
  )
}
