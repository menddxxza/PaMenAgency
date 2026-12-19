import type { CSSProperties } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { organizationJsonLd, useSeo } from '@/lib/seo'
import { useParallax, useRevealRoot } from '@/lib/motion'
import { faqs } from '@/content/faq'
import { enlaceWhatsApp, site } from '@/content/site'
import { services } from '@/content/services'
import { founder } from '@/content/founder'
import { perfilGoogle, resenas } from '@/content/resenas'
import { planesMantenimiento } from '@/content/mantenimiento'
import { facturas } from '@/content/herramientas'
import { DiagnosticTool } from '@/components/sections/DiagnosticTool'
import { WorkdayCompare } from '@/components/sections/WorkdayCompare'
import FlowingMenu, { type FlowingMenuItem } from '@/components/reactbits/FlowingMenu'
import { SimboloServicio } from '@/components/three/SimboloServicio'
import { BlackFridayTarjeta } from '@/components/sections/BlackFridayPromo'
import { bfActivo } from '@/content/blackfriday'
import { IconoWhatsApp } from '@/components/ui/IconoWhatsApp'
import '@/styles/portada.css'

/**
 * Portada (diciembre de 2026), con el diseño de la maqueta de Pami:
 * negro cálido, seda burdeos, oro champán y crema, titulares Playfair con la
 * palabra clave en cursiva dorada. Pami presenta cada bloque con una pose
 * distinta. Todo el texto es contenido real de la agencia: nada de casos,
 * cifras ni reseñas inventadas.
 */

/** Los cuatro servicios por los que suele empezar quien llega a la web. */
const DESTACADOS = ['automatizacion-de-procesos', 'procesamiento-de-documentos', 'asistente-de-ia-empresarial', 'integracion-de-sistemas']

/** Las preguntas que se ven en la portada (y que van en los datos estructurados). */
const PREGUNTAS = faqs.slice(0, 4)

const MARQUESINA = ['Citas', 'WhatsApp', 'Facturas', 'Presupuestos', 'Recordatorios', 'Documentos']

/** Las mismas tareas de la marquesina, con qué son y a quién ayudan (breve, a petición de Pablo). */
const TAREAS = [
  {
    nombre: 'Citas',
    consta: 'Tus clientes reservan, cambian o cancelan su cita sin llamarte, y la agenda se ordena sola.',
    para: 'clínicas, centros de estética, peluquerías, fisios y cualquier negocio que trabaje con cita.',
  },
  {
    nombre: 'WhatsApp',
    consta: 'Respuestas automáticas a las preguntas de siempre (horario, precios, dónde estáis), también fuera de hora.',
    para: 'negocios que reciben muchos mensajes y no pueden estar pendientes del móvil.',
  },
  {
    nombre: 'Facturas',
    consta: 'La IA lee las facturas que te llegan, comprueba que cuadran y las deja listas para tu gestoría.',
    para: 'autónomos, comercios y asesorías que pasan facturas a mano.',
  },
  {
    nombre: 'Presupuestos',
    consta: 'Cuentas el trabajo con texto, voz o fotos y sale el presupuesto con tus propios precios.',
    para: 'reformas, instalaciones y talleres que pierden tardes haciendo presupuestos.',
  },
  {
    nombre: 'Recordatorios',
    consta: 'Avisos automáticos antes de cada cita y seguimiento a los clientes que hace tiempo que no vuelven.',
    para: 'negocios con citas que sufren ausencias y huecos vacíos.',
  },
  {
    nombre: 'Documentos',
    consta: 'Contratos, albaranes y archivos ordenados, y preguntas a tus documentos que se responden al momento.',
    para: 'asesorías, oficinas y despachos que pierden tiempo buscando papeles.',
  },
]

const PASOS = [
  {
    titulo: 'Diagnóstico gratis',
    texto: 'Media hora para ver qué tareas te quitan tiempo y cuáles merece la pena automatizar primero.',
  },
  {
    titulo: 'Propuesta con precio cerrado',
    texto: 'Te digo qué haría, cuánto cuesta y cuánto tarda. Lo sabes antes de empezar, sin sorpresas.',
  },
  {
    titulo: 'Piloto',
    texto: 'Lo probamos primero en una tarea real de tu negocio, antes de ampliarlo a más.',
  },
  {
    titulo: 'Puesta en marcha y formación',
    texto: 'Lo dejamos funcionando con lo que ya usas y te enseñamos a manejarlo, a ti y a tu equipo.',
  },
]

const WA_CITAS = 'Hola, Pablo. Vengo de la web de PaMenAgency: me interesa la oferta para negocios con citas (recordatorios por WhatsApp, confirmaciones y huecos).'
const WA_PAPELEO = 'Hola, Pablo. Vengo de la web de PaMenAgency: me interesa la oferta de facturas, presupuestos y documentos.'
const WA_CASO = 'Hola, Pablo. Vengo de la web de PaMenAgency y quiero hablar del mantenimiento de una automatización.'

/** Datos estructurados de negocio local (Jerez) para la portada. */
const negocioLocalJsonLd = {
  ...organizationJsonLd,
  '@type': ['ProfessionalService', 'LocalBusiness'],
  description:
    'Automatización e inteligencia artificial para clínicas, asesorías, talleres y negocios de Jerez de la Frontera y de toda España: citas, mensajes de WhatsApp, facturas y presupuestos.',
  telephone: site.phone ?? undefined,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Jerez de la Frontera',
    addressRegion: 'Cádiz',
    addressCountry: 'ES',
  },
  areaServed: [
    { '@type': 'City', name: 'Jerez de la Frontera' },
    { '@type': 'Country', name: 'España' },
  ],
  hasMap: perfilGoogle.url,
  founder: { '@type': 'Person', name: founder.nombre },
}

function Antetitulo({ children, centro = false }: { children: React.ReactNode; centro?: boolean }) {
  return <p className={`pp-eyebrow${centro ? ' pp-eyebrow--centro' : ''}`}>{children}</p>
}

function Flecha() {
  return (
    <span className="pp-flecha" aria-hidden="true">
      →
    </span>
  )
}

export default function Home() {
  useSeo({
    title: 'Automatización e IA para negocios de Jerez y toda España',
    fullTitle: `${site.name} · Automatización e IA para negocios de Jerez y toda España`,
    description:
      'Automatizamos citas, mensajes de WhatsApp, facturas y presupuestos para clínicas, asesorías, talleres y negocios de Jerez y de toda España. Diagnóstico gratuito de 30 minutos.',
    path: '/',
    jsonLd: [
      negocioLocalJsonLd,
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: PREGUNTAS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') },
        })),
      },
      { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url, inLanguage: 'es-ES' },
    ],
  })

  const rootRef = useRevealRoot<HTMLDivElement>()
  const escenaRef = useParallax<HTMLImageElement>(0.06)
  const navigate = useNavigate()
  const abrirServicio = (item: FlowingMenuItem, _i: number, e: React.MouseEvent<HTMLElement>) => {
    if (!item.link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(item.link)
  }
  const destacados = DESTACADOS.map((slug) => services.find((s) => s.slug === slug)).filter(
    (s): s is (typeof services)[number] => Boolean(s),
  )
  const precioServicio = (slug: string) => services.find((s) => s.slug === slug)?.priceFrom.replace(/^Desde /, '').replace(/ €/g, '\u00a0€') ?? ''
  const herramientaDesde = Math.min(...facturas.planes.map((p) => p.precio))

  return (
    <div className="pp" ref={rootRef}>
      {/* ---------------- Portada ---------------- */}
      <section className="pp-hero" aria-labelledby="pp-titulo">
        <img className="pp-hero__fondo" src="/pami/fondo-burdeos.webp" alt="" width={1080} height={1920} />
        <div className="pp-wrap pp-hero__texto">
          <Antetitulo centro>
            <span className="pp-rise">PaMenAgency · Jerez de la Frontera</span>
          </Antetitulo>
          <h1 id="pp-titulo" className="pp-rise pp-d1">
            Automatizamos las tareas que te quitan <em>tiempo</em>.
          </h1>
          <p className="pp-hero__sub pp-rise pp-d2">
            Citas, mensajes, facturas y presupuestos. Para clínicas, asesorías, talleres y negocios de Jerez y de toda
            España.
          </p>
          <div className="pp-hero__botones pp-rise pp-d3">
            <Link className="pp-btn pp-btn--oro" to="/contacto">
              Pedir diagnóstico gratis <Flecha />
            </Link>
            <a className="pp-btn pp-btn--linea" href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer">
              <IconoWhatsApp /> Hablar por WhatsApp
            </a>
          </div>
          <p className="pp-hero__nota pp-rise pp-d4">Diagnóstico gratuito de 30 minutos · Sin compromiso</p>
        </div>
        <div className="pp-hero__escena">
          <picture>
            <source media="(max-width: 700px)" srcSet="/pami/hero-escena-movil.webp" />
            <img
              ref={escenaRef}
              src="/pami/hero-escena.webp"
              width={1600}
              height={900}
              alt="Pami, la mascota de PaMenAgency, en varias poses trabajando alrededor de una mesa sobre seda burdeos"
              {...{ fetchpriority: 'high' }}
            />
          </picture>
        </div>
      </section>

      <div className="pp-marquesina" aria-hidden="true">
        <div className="pp-marquesina__pista">
          {[0, 1].map((n) => (
            <div className="pp-marquesina__set" key={n}>
              {MARQUESINA.map((m, i) => (
                <span key={m} className="pp-marquesina__item">
                  <span className={i % 2 ? 'pp-it' : undefined}>{m}</span>
                  <i />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------------- Las tareas de la marquesina, explicadas ---------------- */}
      <section className="pp-section pp-tinta pp-tareas" aria-labelledby="pp-tareas">
        <div className="pp-wrap">
          <div className="pp-centrado pm-reveal">
            <Antetitulo centro>Tareas</Antetitulo>
            <h2 id="pp-tareas">
              Lo que <em>automatizamos</em>.
            </h2>
            <p className="pp-lead pp-lead--centro">Qué es cada una y a quién le viene bien.</p>
          </div>
          <ul className="pp-tareas__lista">
            {TAREAS.map((t, i) => (
              <li key={t.nombre} className="pp-tarea pm-reveal" style={{ '--reveal-delay': `${(i % 3) * 80}ms` } as CSSProperties}>
                <span className="pp-tarea__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t.nombre}</h3>
                <p>{t.consta}</p>
                <p className="pp-tarea__para">
                  <span>Para</span> {t.para}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Black Friday 2026 (se quita sola tras el cierre). */}
      {bfActivo() && (
        <section className="pp-section pp-tinta">
          <div className="pp-wrap">
            <BlackFridayTarjeta />
          </div>
        </section>
      )}

      {/* ---------------- Ofertas ---------------- */}
      <section className="pp-section pp-crema" id="ofertas" aria-labelledby="pp-ofertas">
        <div className="pp-wrap">
          <div className="pp-dos pp-dos--ofertas">
            <div className="pm-reveal">
              <Antetitulo>Qué hacemos</Antetitulo>
              <h2 id="pp-ofertas">
                Dos ofertas.
                <br />
                <em>Muy concretas.</em>
              </h2>
              <p className="pp-lead">
                Dos soluciones para dos problemas de todos los días: las citas que se pierden y el papeleo que se
                acumula.
              </p>
            </div>
            <figure className="pp-pami pp-pami--ofertas pm-reveal">
              <img src="/pami/pami-ofertas.webp" width={820} height={1093} loading="lazy" decoding="async"
                alt="Pami señalando con las dos manos hacia las ofertas, guiñando un ojo" />
            </figure>
          </div>

          <div className="pp-ofertas">
            <article className="pp-oferta pp-oferta--tinta pm-reveal">
              <p className="pp-oferta__num">Oferta 01</p>
              <h3>
                Para clínicas y negocios <em>con citas</em>
              </h3>
              <p>
                Cada cita a la que no vienen es un hueco perdido. Que el recordatorio, la confirmación y el hueco
                recuperado se hagan solos.
              </p>
              <ul>
                <li>Recordatorios por WhatsApp</li>
                <li>Confirmación y cancelación en un toque</li>
                <li>Lista de espera para los huecos libres</li>
                <li>Recuperación de huecos cancelados</li>
              </ul>
              <div className="pp-oferta__pie">
                <span className="pp-oferta__etiqueta">Diagnóstico gratis</span>
                <a className="pp-oferta__enlace" href={enlaceWhatsApp(WA_CITAS)} target="_blank" rel="noopener noreferrer">
                  Quiero esta <span className="pp-disco" aria-hidden="true">→</span>
                </a>
              </div>
            </article>

            <article className="pp-oferta pp-oferta--burdeos pm-reveal" style={{ transitionDelay: '120ms' }}>
              <p className="pp-oferta__num">Oferta 02</p>
              <h3>
                Para asesorías, talleres y <em>oficinas</em>
              </h3>
              <p>
                Facturas, presupuestos y documentos que se leen, se ordenan y se preparan solos con Atiende AI. Tú
                revisas y apruebas.
              </p>
              <ul>
                <li>Facturas leídas y ordenadas solas</li>
                <li>Presupuestos preparados en minutos</li>
                <li>Documentos siempre localizados</li>
              </ul>
              <div className="pp-oferta__pie">
                <Link className="pp-oferta__etiqueta pp-oferta__etiqueta--enlace" to="/herramientas">
                  Herramientas desde {herramientaDesde} €/mes
                </Link>
                <a className="pp-oferta__enlace" href={enlaceWhatsApp(WA_PAPELEO)} target="_blank" rel="noopener noreferrer">
                  Quiero esta <span className="pp-disco" aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ---------------- Servicios (lista con los símbolos 3D) ---------------- */}
      <section className="pp-section pp-tinta pp-servicios" aria-labelledby="pp-servicios">
        <div className="pp-wrap">
          <div className="pp-centrado pm-reveal">
            <Antetitulo centro>Servicios</Antetitulo>
            <h2 id="pp-servicios">
              Se empieza por <em>uno</em>.
            </h2>
            <p className="pp-lead pp-lead--centro">Los cuatro por los que suele empezar un negocio. Precios sin IVA.</p>
          </div>
          <div className="pp-panel pm-reveal">
            <div className="pt-flowing pt-flowing--inicio pt-flowing--simbolos">
              <FlowingMenu
                items={destacados.map((s) => ({
                  text: s.name,
                  link: `/servicios/${s.slug}`,
                  marquee: s.name,
                  meta: s.priceFrom,
                  icon: <SimboloServicio slug={s.slug} variante="fila" />,
                }))}
                speed={90}
                stretch={0.6}
                magnet={0.35}
                followCursor={0.85}
                direction="alternate"
                duration={0.6}
                bandInset={14}
                bandRadius={80}
                carryContent
                showArrow
                align="left"
                textColor="#F3EAD9"
                bgColor="transparent"
                marqueeBgColor="#C9A45C"
                marqueeTextColor="#0D0906"
                borderColor="rgba(201, 164, 92, 0.22)"
                ariaLabel="Servicios destacados"
                onItemClick={abrirServicio}
              />
            </div>
          </div>
          <p className="pp-secundario pm-reveal">
            También: consultoría de IA desde {precioServicio('consultoria-de-ia')} y formación desde{' '}
            {precioServicio('formacion')}.{' '}
            <Link to="/servicios" className="pp-enlace">
              Ver los {services.length} servicios <Flecha />
            </Link>
          </p>
        </div>
      </section>

      {/* ---------------- Proceso ---------------- */}
      <section className="pp-section pp-proceso" id="proceso" aria-labelledby="pp-proceso">
        <div className="pp-wrap pp-dos pp-dos--proceso">
          <figure className="pp-pami pp-pami--tinta pm-reveal">
            <img src="/pami/pami-proceso.webp" width={820} height={1093} loading="lazy" decoding="async"
              alt="Pami escribiendo concentrado en una libreta negra con un bolígrafo dorado" />
          </figure>
          <div>
            <div className="pm-reveal">
              <Antetitulo>El proceso</Antetitulo>
              <h2 id="pp-proceso">
                Así de <em>simple</em>.
              </h2>
              <p className="pp-lead">Cuatro pasos, con el precio cerrado antes de empezar y sin que tengas que aprender nada nuevo.</p>
            </div>
            <ol className="pp-pasos">
              {PASOS.map((p, i) => (
                <li key={p.titulo} className="pp-paso pm-reveal" style={{ transitionDelay: `${i * 90}ms` }}>
                  <span className="pp-paso__num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{p.titulo}</h3>
                    <p>{p.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------------- Precios ---------------- */}
      <section className="pp-section pp-precios" id="precios" aria-labelledby="pp-precios">
        <img className="pp-precios__fondo" src="/pami/fondo-burdeos.webp" alt="" width={1080} height={1920} loading="lazy" />
        <div className="pp-wrap">
          <div className="pp-dos pp-dos--precios">
            <div className="pm-reveal">
              <Antetitulo>Precios</Antetitulo>
              <h2 id="pp-precios">
                Precios <em>claros</em>,
                <br />
                sin letra pequeña.
              </h2>
              <p className="pp-lead">
                Precios de partida reales, sin IVA. El importe exacto te lo doy cerrado después del diagnóstico gratuito.
              </p>
            </div>
            <figure className="pp-pami pp-pami--burdeos pm-reveal">
              <img src="/pami/pami-precios.webp" width={820} height={1093} loading="lazy" decoding="async"
                alt="Pami con gafas de sol y los brazos cruzados, seguro de sí mismo" />
            </figure>
          </div>

          <div className="pp-tarifas">
            <article className="pp-tarifa pm-reveal">
              <span className="pp-tarifa__sello">Para empezar ya</span>
              <h3>Herramientas Atiende AI</h3>
              <p className="pp-tarifa__desc">Lector de facturas, presupuestos, asistente e incidencias, listos para usar.</p>
              <p className="pp-tarifa__precio">
                <span>desde</span>
                <strong>{herramientaDesde}&nbsp;€</strong>
                <span>/ mes</span>
              </p>
              <ul>
                <li>Planes de 19, 49 y 99&nbsp;€ al mes</li>
                <li>Sin permanencia</li>
                <li>Se usan desde el navegador</li>
              </ul>
              <Link className="pp-btn pp-btn--linea" to="/herramientas">
                Ver las herramientas
              </Link>
            </article>

            <article className="pp-tarifa pp-tarifa--oro pm-reveal" style={{ transitionDelay: '120ms' }}>
              <span className="pp-tarifa__sello">A medida</span>
              <h3>Implantación</h3>
              <p className="pp-tarifa__desc">Monto la automatización en tu negocio, conectada con lo que ya usas.</p>
              <p className="pp-tarifa__precio">
                <span>desde</span>
                <strong>{precioServicio('automatizacion-de-procesos')}</strong>
              </p>
              <ul>
                <li>Automatización de procesos · desde {precioServicio('automatizacion-de-procesos')}</li>
                <li>Documentos inteligentes · desde {precioServicio('procesamiento-de-documentos')}</li>
                <li>Asistente de IA · desde {precioServicio('asistente-de-ia-empresarial')}</li>
                <li>Integración de sistemas · desde {precioServicio('integracion-de-sistemas')}</li>
              </ul>
              <Link className="pp-btn pp-btn--tinta" to="/contacto">
                Pedir diagnóstico gratis
              </Link>
            </article>

            <article className="pp-tarifa pm-reveal" style={{ transitionDelay: '240ms' }}>
              <span className="pp-tarifa__sello">Mes a mes</span>
              <h3>Mantenimiento</h3>
              <p className="pp-tarifa__desc">Para que todo siga funcionando después de la entrega.</p>
              <p className="pp-tarifa__precio">
                <span>desde</span>
                <strong>{planesMantenimiento[0].precio.replace(' ', '\u00a0')}</strong>
                <span>/ mes</span>
              </p>
              <ul>
                {planesMantenimiento.map((p) => (
                  <li key={p.nombre}>
                    {p.nombre} · {p.precio.replace(' ', '\u00a0')}/mes
                  </li>
                ))}
              </ul>
              <a className="pp-btn pp-btn--linea" href={enlaceWhatsApp(WA_CASO)} target="_blank" rel="noopener noreferrer">
                Hablar de mi caso
              </a>
            </article>
          </div>
          <p className="pp-tarifas__nota pm-reveal">
            Todos los precios son sin IVA. Consultoría de IA desde {precioServicio('consultoria-de-ia')} y formación desde{' '}
            {precioServicio('formacion')}.
          </p>
        </div>
      </section>

      {/* ---------------- Diagnóstico gratuito ---------------- */}
      <section className="pp-section pp-tinta" id="diagnostico" aria-labelledby="pp-diagnostico">
        <div className="pp-wrap">
          <div className="pp-centrado pm-reveal">
            <Antetitulo centro>Diagnóstico gratuito</Antetitulo>
            <h2 id="pp-diagnostico">
              ¿Cuánto puede ayudarte la IA <em>a ti</em>?
            </h2>
            <p className="pp-lead pp-lead--centro">Diez preguntas, dos minutos. No se guarda nada.</p>
          </div>
          <div className="pt-diag-reloj pp-diag">
            <div className="pt-diagnostico pm-reveal">
              <DiagnosticTool />
            </div>
            <div className="pt-ventana pm-reveal">
              <div className="pt-ventana__barra" aria-hidden="true">
                <span />
                <span />
                <span />
                <p>Una jornada, a mano y con IA</p>
              </div>
              <div className="pt-ventana__cuerpo">
                <WorkdayCompare />
              </div>
            </div>
          </div>
          <p className="pp-nota-pie">Simulación ilustrativa con tareas repetitivas habituales.</p>
        </div>
      </section>

      {/* ---------------- Sobre mí ---------------- */}
      <section className="pp-section pp-crema" id="sobre-mi" aria-labelledby="pp-sobre">
        <div className="pp-wrap pp-dos pp-dos--sobre">
          <figure className="pp-retrato pm-reveal">
            <span className="pp-retrato__disco" aria-hidden="true" />
            <img src={founder.recorte} width={1500} height={2000} loading="lazy" decoding="async"
              alt={`${founder.nombre}, fundador de PaMenAgency`} />
          </figure>
          <div className="pm-reveal">
            <Antetitulo>Sobre mí</Antetitulo>
            <h2 id="pp-sobre">
              Hola, soy <em>Pablo</em>.
            </h2>
            <p className="pp-cuerpo">
              Fundé PaMenAgency en Jerez de la Frontera para ayudar a negocios como el tuyo a dejar de perder horas en
              tareas repetitivas. Pami es mi mini yo: él presenta, yo monto los sistemas.
            </p>
            <blockquote className="pp-cita">«Hablas conmigo, no con un departamento.»</blockquote>
            <dl className="pp-datos">
              <div>
                <dt>{founder.anosExperiencia} años</dt>
                <dd>en el sector</dd>
              </div>
              <div>
                <dt>+{founder.formacionesIa}</dt>
                <dd>formaciones en IA</dd>
              </div>
              <div>
                <dt>1 objetivo</dt>
                <dd>que la IA te ahorre horas cada semana</dd>
              </div>
            </dl>
            <ul className="pp-chips">
              <li>Jerez de la Frontera</li>
              <li>Toda España</li>
              <li>Sin intermediarios</li>
            </ul>
            <div className="pp-firma">
              <div>
                <p className="pp-firma__nombre">{founder.nombre}</p>
                <p className="pp-firma__cargo">Fundador de PaMenAgency</p>
                <Link to="/nosotros" className="pp-enlace pp-enlace--burdeos">
                  Conocer la agencia <Flecha />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Reseñas de Google ---------------- */}
      <section className="pp-section pp-resenas" id="resenas" aria-labelledby="pp-resenas">
        <div className="pp-wrap">
          <div className="pp-centrado pm-reveal">
            <Antetitulo centro>Reseñas en Google</Antetitulo>
            <h2 id="pp-resenas">
              Lo que dicen <em>de nosotros</em>.
            </h2>
            <p className="pp-nota" aria-label={`${perfilGoogle.media} de 5 estrellas en ${perfilGoogle.total} reseñas de Google`}>
              <strong>{perfilGoogle.media}</strong>
              <span className="pp-estrellas" aria-hidden="true">★★★★★</span>
              <span>{perfilGoogle.total} reseñas</span>
            </p>
          </div>
          <ul className="pp-resenas__lista">
            {resenas.slice(0, 3).map((r, i) => (
              <li key={r.autor} className="pp-resena pm-reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                <span className="pp-estrellas" role="img" aria-label={`${r.estrellas} de 5 estrellas`}>
                  {'★'.repeat(r.estrellas)}
                </span>
                <blockquote>«{r.texto}»</blockquote>
                <p className="pp-resena__autor">{r.autor}</p>
              </li>
            ))}
          </ul>
          <div className="pp-centrado pm-reveal">
            <a className="pp-enlace" href={perfilGoogle.url} target="_blank" rel="noopener noreferrer">
              Ver todas en Google <Flecha />
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- Preguntas frecuentes ---------------- */}
      <section className="pp-section pp-tinta pp-faq" aria-labelledby="pp-faq">
        <div className="pp-wrap pp-wrap--estrecho">
          <div className="pp-centrado pm-reveal">
            <Antetitulo centro>Preguntas frecuentes</Antetitulo>
            <h2 id="pp-faq">
              Antes de <em>escribirme</em>.
            </h2>
          </div>
          <div className="pp-faq__lista pm-reveal">
            {PREGUNTAS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                {f.a.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </details>
            ))}
          </div>
          <div className="pp-centrado">
            <Link to="/faq" className="pp-enlace">
              Más preguntas <Flecha />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- Cierre ---------------- */}
      <section className="pp-cierre" id="empezar" aria-labelledby="pp-cierre">
        <img className="pp-cierre__img" src="/pami/pami-cierre.webp" width={900} height={1600} loading="lazy" decoding="async"
          alt="Varios Pamis trabajando alrededor de una mesa sobre seda burdeos" />
        <div className="pp-wrap">
          <div className="pp-cierre__texto pm-reveal">
            <Antetitulo>Empezamos cuando quieras</Antetitulo>
            <h2 id="pp-cierre">
              ¿Empezamos por <em>una</em> tarea?
            </h2>
            <p className="pp-lead">
              Cuéntame qué te quita más tiempo y te digo, sin compromiso, si se puede automatizar y cómo lo haría.
            </p>
            <div className="pp-cierre__botones">
              <a className="pp-btn pp-btn--oro" href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer">
                <IconoWhatsApp /> Hablar por WhatsApp
              </a>
              <Link className="pp-btn pp-btn--linea" to="/contacto">
                Pedir diagnóstico gratis <Flecha />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
