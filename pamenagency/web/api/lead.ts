import type { VercelRequest, VercelResponse } from '@vercel/node'

/**
 * Recibe el formulario de contacto ya puntuado (ver `leadScore` en
 * ContactForm.tsx) y avisa por email de un lead nuevo — nada más. No envía
 * ninguna respuesta automática al lead ni a ningún sitio: solo notifica, y
 * la persona responde a mano desde su propio correo.
 *
 * Variables de entorno (Vercel → Settings → Environment Variables):
 * - RESEND_API_KEY: clave de https://resend.com/api-keys. Sin ella, esta
 *   función responde con `501` a propósito, para que ContactForm haga su
 *   propio fallback a mailto: — así el lead nunca se pierde en silencio.
 * - RESEND_FROM (opcional): remitente, p. ej. "PamenAgency <hola@pamenagency.com>".
 *   IMPORTANTE: con el dominio de pruebas de Resend (onboarding@resend.dev)
 *   solo se puede enviar a la propia cuenta de Resend. Para que el aviso
 *   llegue de verdad, verifica un dominio propio en Resend y apunta esta
 *   variable ahí.
 * - LEADS_EMAIL (opcional): a qué email se avisa de cada lead nuevo. Por
 *   defecto, el correo de contacto general de la agencia.
 *
 * No pasa por Vite, así que no puede usar el alias `@/` del frontend.
 */

const RESEND_ENDPOINT = 'https://api.resend.com/emails'
const DEFAULT_FROM = 'PamenAgency <onboarding@resend.dev>'
const DEFAULT_LEADS_EMAIL = 'soporte.atiende@gmail.com'

const ALLOWED_ORIGINS = ['https://pamenagency.com', 'https://www.pamenagency.com']

function isAllowedOrigin(origin: string | undefined): origin is string {
  if (!origin) return false
  if (ALLOWED_ORIGINS.includes(origin)) return true
  if (/^https:\/\/pamenagency[a-z0-9-]*\.vercel\.app$/.test(origin)) return true
  if (/^http:\/\/localhost:\d+$/.test(origin)) return true
  return false
}

interface LeadPayload {
  /** 'contacto' = formulario corto de /contacto (dic. 2026): sin puntuación. */
  origen?: string
  nombre: string
  empresa?: string
  /** En el formulario corto basta con email O teléfono/WhatsApp. */
  email?: string
  telefono?: string
  sector?: string
  necesidad?: string
  presupuesto?: string
  urgencia?: string
  /** Campos propios del formulario de auditoría (AuditForm.tsx). */
  cargo?: string
  tamano?: string
  objetivo?: string
  mensaje: string
  score?: number
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
}

function isValidLead(body: unknown): body is LeadPayload {
  if (!body || typeof body !== 'object') return false
  const b = body as Record<string, unknown>
  const emailOk = typeof b.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(b.email.trim())
  const telOk =
    typeof b.telefono === 'string' &&
    /^[+\d][\d\s().-]*$/.test(b.telefono.trim()) &&
    b.telefono.replace(/\D/g, '').length >= 9

  // Formulario corto de /contacto: nombre + (email o WhatsApp) + tarea, sin puntuación.
  if (b.origen === 'contacto') {
    return (
      typeof b.nombre === 'string' &&
      b.nombre.trim().length >= 2 &&
      (emailOk || telOk) &&
      typeof b.mensaje === 'string' &&
      b.mensaje.trim().length >= 3 &&
      b.mensaje.length <= 2000
    )
  }

  // Resto de formularios (auditoría, Black Friday, referidos…): como siempre.
  return (
    typeof b.nombre === 'string' &&
    b.nombre.trim().length >= 2 &&
    emailOk &&
    typeof b.mensaje === 'string' &&
    b.mensaje.trim().length >= 10 &&
    typeof b.score === 'number' &&
    Number.isFinite(b.score)
  )
}

async function sendEmail(
  apiKey: string,
  from: string,
  to: string,
  subject: string,
  text: string,
  replyTo?: string,
) {
  const res = await fetch(RESEND_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ from, to, subject, text, reply_to: replyTo }),
  })
  return res.ok
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const origin = req.headers.origin as string | undefined
  if (isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Vary', 'Origin')
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed' })
    return
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    // A propósito, no es un 200 con "ok" falso: ContactForm interpreta
    // cualquier respuesta no-ok como "usa el mailto de siempre", que es
    // justo lo que debe pasar si no hay forma de enviar el aviso.
    res.status(501).json({ error: 'not_configured' })
    return
  }

  if (!isValidLead(req.body)) {
    res.status(400).json({ error: 'invalid_lead' })
    return
  }

  const lead = req.body as LeadPayload
  const from = process.env.RESEND_FROM || DEFAULT_FROM
  const leadsEmail = process.env.LEADS_EMAIL || DEFAULT_LEADS_EMAIL
  const corto = lead.origen === 'contacto'
  const score = typeof lead.score === 'number' ? lead.score : 0
  const routed: 'ventas' | 'automatico' = score >= 4 ? 'ventas' : 'automatico'

  const detalle = [
    corto
      ? 'Formulario de contacto (pide diagnóstico gratis)'
      : `Puntuación: ${score} (${routed === 'ventas' ? 'asignado a ventas' : 'seguimiento automático'})`,
    `Nombre: ${lead.nombre}`,
    lead.empresa && `Empresa: ${lead.empresa}`,
    lead.email && `Email: ${lead.email}`,
    lead.telefono && `${corto ? 'WhatsApp / teléfono' : 'Teléfono'}: ${lead.telefono}`,
    lead.cargo && `Cargo: ${lead.cargo}`,
    lead.tamano && `Tamaño de empresa: ${lead.tamano}`,
    lead.sector && `Sector: ${lead.sector}`,
    lead.necesidad && `Necesidad: ${lead.necesidad}`,
    lead.objetivo && `Objetivo declarado: ${lead.objetivo}`,
    lead.presupuesto && `Presupuesto: ${lead.presupuesto}`,
    lead.urgencia && `Urgencia (1-5): ${lead.urgencia}`,
    lead.utm_source && `Origen (utm_source): ${lead.utm_source}`,
    lead.utm_medium && `Medio (utm_medium): ${lead.utm_medium}`,
    lead.utm_campaign && `Campaña (utm_campaign): ${lead.utm_campaign}`,
    lead.utm_term && `Término (utm_term): ${lead.utm_term}`,
    lead.utm_content && `Contenido (utm_content): ${lead.utm_content}`,
    '',
    corto ? `Tarea que más tiempo le quita: ${lead.mensaje}` : lead.mensaje,
  ]
    .filter(Boolean)
    .join('\n')

  const asunto = corto
    ? `Diagnóstico gratis — ${lead.nombre}`
    : routed === 'ventas'
      ? `Lead caliente (${score}/5) — ${lead.nombre}`
      : `Nuevo lead (${score}/5) — ${lead.nombre}`

  let avisoEnviado = false
  try {
    // reply_to al propio lead: al pulsar "responder" en el aviso, se
    // contesta directamente a la persona, no al remitente automático.
    avisoEnviado = await sendEmail(apiKey, from, leadsEmail, asunto, detalle, lead.email)
  } catch {
    avisoEnviado = false
  }

  if (!avisoEnviado) {
    res.status(502).json({ error: 'send_failed' })
    return
  }

  res.status(200).json({ ok: true, routed })
}
