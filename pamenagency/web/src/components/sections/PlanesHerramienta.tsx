import { Antetitulo, Bloque, escalon } from '@/components/pestanas/Bloques'
import { Check, EntradaHerramienta } from '@/components/sections/HerramientaPiezas'
import type { Herramienta } from '@/content/herramientas'

/** Los tres planes de una herramienta, en la pestaña Herramientas y en su propia página. */
export function PlanesHerramienta({ h }: { h: Herramienta }) {
  return (
    <Bloque id={`planes-${h.slug}`}>
      <div className="pt-centrado pm-reveal">
        <Antetitulo>{h.planesTitulo}</Antetitulo>
        <h2 className="pt-h2">
          {h.planesLema[0]}
          <em>{h.planesLema[1]}</em>
          {h.planesLema[2]}
        </h2>
        <p className="pt-text">
          Sin permanencia. Al mes, sin IVA.
        </p>
      </div>
      <div className="pt-herr-planes">
        {h.planes.map((p, i) => (
          <article
            key={p.nombre}
            className={`pt-herr-plan pm-reveal${p.destacado ? ' pt-herr-plan--destacado' : ''}`}
            style={escalon(i + 1, 90)}
          >
            {p.destacado && <span className="pt-herr-plan__etiqueta">Recomendado</span>}
            <h3>{p.nombre}</h3>
            <p className="pt-herr-plan__precio">
              <b>{p.precio} €</b>
              <span>/mes</span>
            </p>
            <ul>
              {p.ventajas.map((v) => (
                <li key={v}>
                  <Check />
                  {v}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="pt-herr-planes__pie pm-reveal">
        <EntradaHerramienta ruta={h.ruta} />
        <p className="pt-herr-prueba">
          {h.prueba}
        </p>
      </div>
    </Bloque>
  )
}
