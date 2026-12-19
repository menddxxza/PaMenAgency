import { Link } from 'react-router-dom'
import { PamiCabecera, usePosePami } from '@/components/pestanas/PamiCabecera'

/**
 * Cabecera de las páginas internas. Mantiene identidad y ritmo respecto a la
 * portada, pero deja el contenido con aire suficiente para leer. Si la ruta
 * tiene pose de Pami asignada, va en dos columnas con Pami a la derecha.
 */
export function PageHead({
  eyebrow,
  title,
  lead,
  breadcrumb,
  children,
}: {
  eyebrow?: string
  title: string
  lead?: React.ReactNode
  breadcrumb?: { label: string; to?: string }[]
  children?: React.ReactNode
}) {
  const pose = usePosePami()
  return (
    <header className={pose ? 'pm-pagehead pm-pagehead--pami' : 'pm-pagehead'}>
      <div className="pm-grid-lines" aria-hidden="true" />
      <div
        className="pm-glow"
        aria-hidden="true"
        style={{
          width: 'min(560px, 100vw)',
          height: '320px',
          right: '-8%',
          top: '-120px',
          background: 'rgba(201, 164, 92, 0.10)',
        }}
      />

      <div className="pm-container pm-above">
        <div className="pm-pagehead__texto">
          {breadcrumb && breadcrumb.length > 0 && (
            <nav className="pm-breadcrumb" aria-label="Ruta de navegación">
              <Link to="/">Inicio</Link>
              {breadcrumb.map((item) => (
                <span key={item.label} className="pm-row" style={{ gap: '0.5rem' }}>
                  <span aria-hidden="true">/</span>
                  {item.to ? <Link to={item.to}>{item.label}</Link> : <span>{item.label}</span>}
                </span>
              ))}
            </nav>
          )}

          {eyebrow && <p className="pm-eyebrow" style={{ marginTop: '1.25rem' }}>{eyebrow}</p>}
          <h1 className="pm-pagehead__title">{title}</h1>
          {lead && <p className="pm-lead">{lead}</p>}
          {children}
        </div>
        {pose && <PamiCabecera pose={pose} />}
      </div>
    </header>
  )
}
