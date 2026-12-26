import { Antetitulo, Bloque } from '@/components/pestanas/Bloques'
import { herramientas, pack } from '@/content/herramientas'

/** Pack de las cuatro herramientas: precio y por dónde se empieza. */
export function PackHerramientas() {
  const separado = herramientas.reduce((suma, h) => suma + (h.planes.find((p) => p.destacado)?.precio ?? 0), 0)
  return (
    <Bloque id="pack">
      <div className="pt-herr-pack pm-reveal">
        <div>
          <Antetitulo>Pack</Antetitulo>
          <h2 className="pt-h2">
            Las cuatro, en <em>un solo precio</em>.
          </h2>
          <p className="pt-text">
            Facturas, asistente, incidencias y presupuestos, todas en el plan Profesional. Por separado serían{' '}
            {separado} € al mes.
          </p>
        </div>
        <div className="pt-herr-pack__compra">
          <p className="pt-herr-plan__precio">
            <b>{pack.precio} €</b>
            <span>/mes</span>
          </p>
          <p className="pt-herr-plan__anual">o {pack.anual} € al año, sin IVA</p>
          <p className="pt-text">Crea tu cuenta gratis en la que quieras y elige el pack en «Mi plan»:</p>
          <ul className="pt-herr-pack__enlaces">
            {herramientas.map((h) => (
              <li key={h.slug}>
                <a href={`${h.ruta}#/registro`}>{h.nombre}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Bloque>
  )
}
