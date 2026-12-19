import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { site } from '@/content/site'
import { obtenerUtm } from '@/lib/utm'

/**
 * Formulario de contacto corto (diciembre de 2026): nombre, una vía de
 * contacto (WhatsApp o email, en el mismo campo) y la tarea que más tiempo
 * quita. Empresa, sector, presupuesto y prisa ya los recoge el cuestionario
 * de diagnóstico de la portada; aquí espantaban.
 *
 * Envío: igual que antes. Si existe `VITE_CONTACT_ENDPOINT` se manda ahí;
 * si no, a nuestro `/api/lead` (Resend → LEADS_EMAIL). Si eso falla, se
 * abre el correo del visitante con todo relleno hacia `site.buzonFormularios`:
 * un contacto nunca debe perderse en silencio.
 */

type Fields = {
  nombre: string
  contacto: string
  tarea: string
  consentimiento: boolean
}

const empty: Fields = { nombre: '', contacto: '', tarea: '', consentimiento: false }

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined

const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** ¿Es un email? Si no, se trata como teléfono/WhatsApp. */
function esEmail(valor: string) {
  return RE_EMAIL.test(valor.trim())
}

/** Un teléfono válido: solo dígitos, espacios, +, guiones o paréntesis, y al menos 9 cifras. */
function esTelefono(valor: string) {
  const v = valor.trim()
  return /^[+\d][\d\s().-]*$/.test(v) && v.replace(/\D/g, '').length >= 9
}

function validate(values: Fields): Partial<Record<keyof Fields, string>> {
  const errors: Partial<Record<keyof Fields, string>> = {}
  if (values.nombre.trim().length < 2) errors.nombre = 'Dime tu nombre.'
  const c = values.contacto.trim()
  if (!c) errors.contacto = 'Déjame un WhatsApp o un email para poder responderte.'
  else if (!esEmail(c) && !esTelefono(c)) errors.contacto = 'Revisa el número o el email: no parece completo.'
  if (values.tarea.trim().length < 3) errors.tarea = 'Cuéntame la tarea, aunque sea en dos palabras.'
  if (!values.consentimiento) errors.consentimiento = 'Necesito tu consentimiento para poder responderte.'
  return errors
}

export function ContactForm() {
  const [values, setValues] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mail' | 'error'>('idle')
  const [enviadoA, setEnviadoA] = useState('')

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      document.getElementById(`pm-${Object.keys(found)[0]}`)?.focus()
      return
    }

    const contacto = values.contacto.trim()
    const porEmail = esEmail(contacto)
    const utm = obtenerUtm()
    const payload = {
      origen: 'contacto',
      nombre: values.nombre.trim(),
      contacto,
      ...(porEmail ? { email: contacto } : { telefono: contacto }),
      mensaje: values.tarea.trim(),
      consentimiento: true,
      ...utm,
    }

    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT || '/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        setEnviadoA(porEmail ? 'por email' : 'por WhatsApp')
        setStatus('sent')
        setValues(empty)
        return
      }
      if (ENDPOINT) throw new Error(String(res.status))
    } catch {
      if (ENDPOINT) {
        setStatus('error')
        return
      }
      // sin endpoint externo: sigue al mailto de abajo
    }

    const cuerpo = [
      `Nombre: ${payload.nombre}`,
      `${porEmail ? 'Email' : 'WhatsApp / teléfono'}: ${contacto}`,
      `Tarea que más tiempo le quita: ${payload.mensaje}`,
      utm.utm_source && `Origen (utm_source): ${utm.utm_source}`,
      utm.utm_medium && `Medio (utm_medium): ${utm.utm_medium}`,
      utm.utm_campaign && `Campaña (utm_campaign): ${utm.utm_campaign}`,
    ]
      .filter(Boolean)
      .join('\n')

    window.location.href = `mailto:${site.buzonFormularios}?subject=${encodeURIComponent(
      `Diagnóstico gratis — ${payload.nombre}`,
    )}&body=${encodeURIComponent(cuerpo)}`
    setStatus('mail')
  }

  if (status === 'sent') {
    return (
      <div className="pm-diag pm-contacto-corto pm-contacto-corto--ok" role="status">
        <span className="pm-contacto-corto__check">
          <Icon name="check" size={30} />
        </span>
        <h3>¡Recibido!</h3>
        <p>
          Te escribo yo, Pablo, {enviadoA} en cuanto lo lea, para buscar un hueco de 30 minutos y ver
          esa tarea contigo.
        </p>
        <p className="pm-contacto-corto__nota">Diagnóstico gratuito · Sin compromiso</p>
      </div>
    )
  }

  return (
    <form className="pm-diag pm-contacto-corto" onSubmit={onSubmit} noValidate>
      <Field id="nombre" label="Tu nombre" error={errors.nombre}>
        <input
          id="pm-nombre"
          className="pm-input"
          type="text"
          name="name"
          autoComplete="given-name"
          enterKeyHint="next"
          value={values.nombre}
          aria-invalid={!!errors.nombre}
          aria-describedby={errors.nombre ? 'pm-nombre-err' : undefined}
          onChange={(e) => set('nombre', e.target.value)}
        />
      </Field>

      <Field id="contacto" label="Tu WhatsApp o tu email" error={errors.contacto}>
        <input
          id="pm-contacto"
          className="pm-input"
          type="text"
          name="contacto"
          autoComplete="on"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="next"
          placeholder="600 000 000 o tu@correo.com"
          value={values.contacto}
          aria-invalid={!!errors.contacto}
          aria-describedby={errors.contacto ? 'pm-contacto-err' : undefined}
          onChange={(e) => set('contacto', e.target.value)}
        />
      </Field>

      <Field id="tarea" label="¿Qué tarea te quita más tiempo?" error={errors.tarea}>
        <textarea
          id="pm-tarea"
          className="pm-textarea"
          rows={3}
          maxLength={600}
          placeholder="Por ejemplo: contestar WhatsApps, cuadrar facturas, recordar citas…"
          value={values.tarea}
          aria-invalid={!!errors.tarea}
          aria-describedby={errors.tarea ? 'pm-tarea-err' : undefined}
          onChange={(e) => set('tarea', e.target.value)}
        />
      </Field>

      <div className="pm-contacto-corto__legal">
        <label className="pm-checkbox" htmlFor="pm-consentimiento">
          <input
            id="pm-consentimiento"
            type="checkbox"
            checked={values.consentimiento}
            aria-invalid={!!errors.consentimiento}
            aria-describedby={errors.consentimiento ? 'pm-consentimiento-err' : undefined}
            onChange={(e) => set('consentimiento', e.target.checked)}
          />
          <span>
            He leído y acepto la{' '}
            <Link to="/legal/privacidad" className="pm-link" style={{ display: 'inline' }}>
              política de privacidad
            </Link>
            . Responsable: {site.titular.nombre} (PaMenAgency). Usaré estos datos solo para responderte;
            no se ceden a terceros.
          </span>
        </label>
        {errors.consentimiento && (
          <p className="pm-error" id="pm-consentimiento-err">
            <Icon name="alert" size={14} />
            {errors.consentimiento}
          </p>
        )}
      </div>

      {status === 'error' && (
        <p className="pm-error" role="alert">
          <Icon name="alert" size={14} />
          No he podido enviarlo. Escríbeme por WhatsApp o a {site.email}.
        </p>
      )}

      {status === 'mail' && (
        <p className="pm-contacto-corto__aviso" role="status">
          Se ha abierto tu programa de correo con el mensaje preparado: solo tienes que enviarlo.
        </p>
      )}

      <Button type="submit" disabled={status === 'sending'} arrow full>
        {status === 'sending' ? 'Enviando…' : 'Pedir mi diagnóstico gratis'}
      </Button>
      <p className="pm-contacto-corto__nota">
        Diagnóstico gratuito de 30 minutos · Sin compromiso · Te respondo yo, Pablo
      </p>
    </form>
  )
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="pm-field">
      <label className="pm-label" htmlFor={`pm-${id}`}>
        {label}
      </label>
      {children}
      {error && (
        <p className="pm-error" id={`pm-${id}-err`}>
          <Icon name="alert" size={14} />
          {error}
        </p>
      )}
    </div>
  )
}
