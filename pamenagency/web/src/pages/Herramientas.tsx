import { Antetitulo, Bloque, CabeceraPestana, EnlaceFlecha, LlamadaFinal, escalon } from '@/components/pestanas/Bloques'
import { herramientas, precioAnual, proximamente, type Herramienta } from '@/content/herramientas'
import { site } from '@/content/site'
import { Check, EntradaHerramienta, Ilustracion } from '@/components/sections/HerramientaPiezas'
import { PackHerramientas } from '@/components/sections/PackHerramientas'
import { PlanesHerramienta } from '@/components/sections/PlanesHerramienta'
import { breadcrumbJsonLd, useSeo } from '@/lib/seo'

/** Pestaña Herramientas: las aplicaciones de pago que se usan dentro de la web. */
export default function Herramientas() {
  useSeo({
    title: 'Herramientas de IA',
    description:
      'Herramientas de PaMenAgency listas para usar: el lector de facturas con IA, el asistente que responde con los documentos de tu empresa, el gestor de incidencias y los presupuestos con IA para reformas e instalaciones. Pruébalas gratis.',
    path: '/herramientas',
    jsonLd: [
      breadcrumbJsonLd([
        { name: 'Inicio', path: '/' },
        { name: 'Herramientas', path: '/herramientas' },
      ]),
      ...herramientas.map((h) => ({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: `${h.nombre} · ${site.name}`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: `${site.url}${h.ruta}`,
        offers: h.planes.flatMap((p) =>
          [
            [p.nombre, p.precio],
            [`${p.nombre}, pago anual`, precioAnual(p.precio)],
          ].map(([name, precio]) => ({
            '@type': 'Offer',
            name,
            price: String(precio),
            priceCurrency: 'EUR',
            description: p.ventajas.join(' · '),
          })),
        ),
      })),
    ],
  })

  return (
    <>
      <CabeceraPestana
        antetitulo="Herramientas"
        titulo={
          <>
            IA lista para usar, <em>hoy</em>.
          </>
        }
        entradilla="Desde el navegador, sin instalar nada. Pruebas gratis y pagas solo si te sirve."
      />

      {herramientas.map((h) => <BloqueHerramienta key={h.slug} h={h} />)}

      <PackHerramientas />

      {proximamente.length > 0 && (
      <Bloque>
          <div className="pt-centrado pm-reveal">
            <Antetitulo>Próximamente</Antetitulo>
            <h2 className="pt-h2">
              Vienen <em>más</em>.
            </h2>
          </div>
          <div className="pt-herr-pronto-lista">
            {proximamente.map((h, i) => (
              <article key={h.nombre} className="pt-herr-pronto-item pm-reveal" style={escalon(i + 1, 90)}>
                <span className="pt-herr-chip pt-herr-chip--tenue">Próximamente</span>
                <h3>{h.nombre}</h3>
                <p>{h.texto}</p>
              </article>
            ))}
          </div>
        </Bloque>
      )}

      <LlamadaFinal
        titulo={
          <>
            ¿Necesitas algo <em>a medida</em>?
          </>
        }
        texto="Lo automatizamos para tu empresa. El diagnóstico es gratis."
        principal={{ label: 'Cuéntanos tu caso', to: '/contacto' }}
        secundaria={{ label: 'Ver servicios', to: '/servicios' }}
      />
    </>
  )
}


/** La tarjeta de una herramienta y, debajo, sus planes. */
function BloqueHerramienta({ h }: { h: Herramienta }) {
  return (
    <>
      <Bloque id={h.slug}>
        <article className="pt-herr-tarjeta pm-reveal">
          <div className="pt-herr-tarjeta__texto">
            <span className="pt-herr-chip">
              <span className="pt-herr-chip__punto" aria-hidden="true" /> Nuevo
            </span>
            <h2 className="pt-h2">{h.nombre}</h2>
            <p className="pt-herr-frase">{h.frase}</p>
            <p className="pt-text">{h.descripcion}</p>
            <ul className="pt-herr-puntos">
              {h.puntos.map((p) => (
                <li key={p}>
                  <Check />
                  {p}
                </li>
              ))}
            </ul>
            <EntradaHerramienta ruta={h.ruta} />
            <p className="pt-herr-prueba">{h.prueba}</p>
            <EnlaceFlecha to={`/herramientas/${h.slug}`}>Ver cómo funciona, en vídeo</EnlaceFlecha>
          </div>
          <Ilustracion slug={h.slug} />
        </article>
      </Bloque>

      <PlanesHerramienta h={h} />
    </>
  )
}
