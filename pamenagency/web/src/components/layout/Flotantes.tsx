import { useEffect, useState } from 'react'
import { enlaceWhatsApp } from '@/content/site'
import { IconoWhatsApp } from '@/components/ui/IconoWhatsApp'

/** Botón flotante de WhatsApp: abre el chat con un mensaje ya escrito. */
export function WhatsAppFlotante() {
  return (
    <a
      className="pm-whatsapp"
      href={enlaceWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hablar por WhatsApp con PaMenAgency (se abre en una pestaña nueva)"
    >
      <IconoWhatsApp size={26} />
    </a>
  )
}

/** Volver arriba: aparece cuando ya se ha bajado un buen trecho. */
export function VolverArriba() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let frame = 0
    const comprobar = () => {
      frame = 0
      setVisible(window.scrollY > 700)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(comprobar)
    }
    comprobar()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const subir = () => {
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: suave ? 'smooth' : 'auto' })
  }

  return (
    <button
      type="button"
      className="pm-backtotop"
      data-visible={visible}
      aria-label="Volver arriba"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      onClick={subir}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
