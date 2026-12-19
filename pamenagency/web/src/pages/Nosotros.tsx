import { Antetitulo, Bloque, CabeceraPestana, LlamadaFinal, escalon } from '@/components/pestanas/Bloques'
import { founder, proyectoPropio } from '@/content/founder'
import { breadcrumbJsonLd, organizationJsonLd, useSeo } from '@/lib/seo'

const formacion = [
  { curso: 'Domina ChatGPT: Automatiza, Crea y Ahorra Tiempo con IA', emisor: 'HoyAprendo' },
  { curso: 'Domina VEO3: Guía Rápida para Principiantes', emisor: 'HoyAprendo' },
  { curso: 'Claude: cómo utilizarlo como un profesional', emisor: 'HoyAprendo' },
  { curso: 'Iniciación al Desarrollo con IA (Programa con Agentes)', emisor: 'BIG School × MoureDev' },
]

const diferencias = [
  {
    titulo: 'Decimos que no',
    texto:
      'Si la IA no aporta nada en tu caso, lo decimos antes de cobrar. Un proyecto que no debía existir es el peor resultado posible para las dos partes.',
  },
  {
    titulo: 'Publicamos lo que sabemos',
    texto:
      'El centro de conocimiento es abierto y sin registro. Si con lo que hay ahí resuelves lo tuyo, ya ha servido para algo.',
  },
  {
    titulo: 'Empezamos pequeño',
    texto:
      'Una mejora que funciona genera más cambio que un plan de doce meses que nunca arranca del todo.',
  },
  {
    titulo: 'Contamos los límites',
    texto:
      'Dedicamos una sección entera a lo que la IA hace mal. No por prudencia comercial, sino porque ahí está la mayoría de los problemas serios.',
  },
]

/** Pestaña Nosotros: quién hay detrás, por qué existe la agencia y cómo decide. */
export default function Nosotros() {
  useSeo({
    title: 'Quiénes somos',
    description:
      'Quién hay detrás de PaMenAgency: Pablo Mendoza, en Jerez. Dos años en el sector, más de 4 formaciones en IA y un objetivo: que la IA te ahorre horas cada semana.',
    path: '/nosotros',
    jsonLd: [
      organizationJsonLd,
      breadcrumbJsonLd([
        { name: 'Inicio', path: '/' },
        { name: 'Quiénes somos', path: '/nosotros' },
      ]),
    ],
  })

  return (
    <>
      <CabeceraPestana
        antetitulo="Nosotros"
        titulo={
          <>
            La IA, para <em>multiplicar</em> lo que ya haces.
          </>
        }
      />

      <Bloque className="pt-block--pegado">
        <div className="pt-persona">
          <figure className="pt-persona__foto pm-reveal">
            <img
              src={founder.recorte}
              alt={`${founder.nombre}, ${founder.cargo}`}
              width={900}
              height={1200}
              decoding="async"
            />
          </figure>
          <div className="pm-reveal" style={escalon(1, 120)}>
            <Antetitulo>Quién hay detrás</Antetitulo>
            <h2 className="pt-h2">
              Soy <em>{founder.nombre}</em>.
            </h2>
            <p className="pt-text">Fundador de PaMenAgency. Ayudo a pymes y autónomos a ahorrar tiempo con IA.</p>
            <dl className="pt-datos">
              <div>
                <dt>{founder.anosExperiencia} años</dt>
                <dd>en el sector</dd>
              </div>
              <div>
                <dt>Más de {founder.formacionesIa}</dt>
                <dd>formaciones en inteligencia artificial</dd>
              </div>
              <div>
                <dt>Un objetivo</dt>
                <dd>que la IA te ahorre horas cada semana</dd>
              </div>
            </dl>
          </div>
        </div>
      </Bloque>

      <Bloque estrecho>
        <div className="pt-propio pm-reveal">
          <Antetitulo>Proyecto propio</Antetitulo>
          <h2 className="pt-h2">
            Y mientras, <em>{proyectoPropio.nombre}</em>.
          </h2>
          <p className="pt-text">
            {proyectoPropio.descripcion} Lo estamos construyendo con lo mismo que aplicamos en los negocios de
            nuestros clientes.
          </p>
          <span className="pt-propio__estado">{proyectoPropio.estado}</span>
        </div>
      </Bloque>


      <Bloque className="pt-block--banda">
        <div className="pm-reveal">
          <Antetitulo>Filosofía</Antetitulo>
          <h2 className="pt-h2">
            Qué nos <em>diferencia</em>.
          </h2>
        </div>
        <ul className="pt-principios">
          {diferencias.map((d, i) => (
            <li key={d.titulo} className="pm-reveal" style={escalon(i % 2, 100)}>
              <h3>{d.titulo}</h3>
              <p>{d.texto}</p>
            </li>
          ))}
        </ul>
      </Bloque>

      <Bloque estrecho>
        <div className="pm-reveal">
          <Antetitulo>Formación</Antetitulo>
          <h2 className="pt-h2">
            Seguimos <em>formándonos</em>.
          </h2>
        </div>
        <ul className="pt-cursos">
          {formacion.map((f, i) => (
            <li key={f.curso} className="pm-reveal" style={escalon(i)}>
              <span>{f.curso}</span>
              <span className="pt-cursos__emisor">{f.emisor}</span>
            </li>
          ))}
        </ul>
      </Bloque>

      <LlamadaFinal />
    </>
  )
}
