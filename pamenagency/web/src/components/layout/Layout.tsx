import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { CookieBanner } from '@/components/cookies/CookieBanner'
import { AssistantWidget } from '@/components/chat/AssistantWidget'
import { FondoAmbiental } from './FondoAmbiental'
import { capturarUtm } from '@/lib/utm'
import { BlackFridayBarra } from '@/components/sections/BlackFridayPromo'
import { VolverArriba, WhatsAppFlotante } from './Flotantes'

/** Cada pestaña empieza arriba, salvo que se navegue a un ancla. */
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])

  return null
}

/**
 * Móvil: los botones flotantes (WhatsApp, Pami y volver arriba) se apartan
 * mientras se baja leyendo, para no tapar textos ni botones, y vuelven en
 * cuanto se sube, cerca de arriba o al llegar al pie. En escritorio no
 * cambia nada. Solo pone un atributo en <body>; el resto es CSS (marca-pami.css).
 */
function FlotantesAlLeer() {
  useEffect(() => {
    const movil = window.matchMedia('(max-width: 760px)')
    let ultimo = window.scrollY
    let pendiente = false
    const poner = (ocultos: boolean) => {
      if (ocultos) document.body.dataset.flotantes = 'ocultos'
      else delete document.body.dataset.flotantes
    }
    const revisar = () => {
      pendiente = false
      const y = window.scrollY
      const alFinal = y + window.innerHeight >= document.documentElement.scrollHeight - 260
      if (!movil.matches || y < 160 || alFinal) poner(false)
      else if (y > ultimo + 6) poner(true)
      else if (y < ultimo - 6) poner(false)
      ultimo = y
    }
    const onScroll = () => {
      if (!pendiente) {
        pendiente = true
        requestAnimationFrame(revisar)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    movil.addEventListener('change', revisar)
    return () => {
      window.removeEventListener('scroll', onScroll)
      movil.removeEventListener('change', revisar)
      poner(false)
    }
  }, [])
  return null
}

/** Cambio de pestaña: la nueva entra con un fundido corto. */
function PageFade({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  return (
    <div key={pathname} className="pm-pagefade">
      {children}
    </div>
  )
}

/**
 * Esqueleto común de todas las pestañas.
 *
 * Sin partículas, sin scroll suavizado ni secciones ancladas: el
 * desplazamiento es el normal del navegador y lo único que se anima al
 * bajar es la entrada de cada bloque. El cursor dorado sólo aparece con
 * ratón o trackpad y sin «reducir movimiento».
 */
export function Layout() {
  // Solo lee la URL de entrada, no la de cada navegación interna — captura
  // el origen de la visita, no de cada clic dentro del sitio.
  useEffect(() => {
    capturarUtm()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <a className="pm-skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <ScrollToTop />
      <FlotantesAlLeer />
      {/* Terciopelo con luces difusas y formas de cristal, fijo detrás de todo. */}
      <FondoAmbiental />
      {/* Black Friday 2026: desaparece sola al cerrar la campaña. */}
      <BlackFridayBarra />
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Suspense fallback={<div style={{ minHeight: '70svh' }} aria-busy="true" />}>
          <PageFade>
            <Outlet />
          </PageFade>
        </Suspense>
      </main>
      <Footer />
      <CookieBanner />
      <VolverArriba />
      <WhatsAppFlotante />
      <AssistantWidget />
    </>
  )
}
