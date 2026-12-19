import { Link } from 'react-router-dom'
import { enlaceWhatsApp, legalNav, moreResources, site, tabs } from '@/content/site'
import { openCookieSettings } from '@/lib/consent'
import { Logo } from './Logo'

/**
 * Pie, con el diseño de la maqueta de Pami: la marca en grande con degradado
 * dorado y, debajo, cuatro columnas. Recoge las pestañas, las páginas que ya
 * no están en el menú (para que sigan enlazadas y Google no las pierda),
 * contacto y legal.
 */
export function Footer() {
  const year = new Date().getFullYear()
  const instagram = site.social.find((s) => s.name === 'Instagram')?.url
  const tiktok = site.social.find((s) => s.name === 'TikTok')?.url

  return (
    <footer className="pf">
      <div className="pf__wrap">
        <p className="pf__marca">
          <img src="/logo-pamenagency.webp" width={2059} height={489} loading="lazy" decoding="async"
            alt="PaMenAgency" />
        </p>

        <div className="pf__rejilla">
          <div className="pf__casa">
            <Logo variant="footer" />
            <p>Automatización e IA para clínicas, asesorías, talleres y negocios de Jerez y de toda España.</p>
          </div>

          <nav aria-label="Pestañas">
            <h2 className="pf__titulo">La web</h2>
            <ul>
              {tabs.map((t) => (
                <li key={t.to}>
                  <Link to={t.to}>{t.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Más recursos">
            <h2 className="pf__titulo">Más recursos</h2>
            <ul>
              {moreResources.map((r) => (
                <li key={r.to}>
                  <Link to={r.to}>{r.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="pf__titulo">Contacto</h2>
            <ul>
              <li>
                <a href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              {site.phone && (
                <li>
                  <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
                </li>
              )}
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              {instagram && (
                <li>
                  <a href={instagram} target="_blank" rel="noopener noreferrer">
                    Instagram · @pamenagency
                  </a>
                </li>
              )}
              {tiktok && (
                <li>
                  <a href={tiktok} target="_blank" rel="noopener noreferrer">
                    TikTok · @pamenagency
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pf__fondo">
          <p>
            © {year} {site.name} · Jerez de la Frontera
          </p>
          <ul className="pf__legal">
            {legalNav.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
            <li>
              <button type="button" onClick={openCookieSettings}>
                Configurar cookies
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
