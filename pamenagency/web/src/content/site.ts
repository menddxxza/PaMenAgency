/** Configuración central del sitio. */

/** Datos identificativos y de contacto. */
export const site = {
  name: 'PaMenAgency',
  /** El nombre se compone en dos piezas para poder darle tratamiento visual. */
  wordmark: { first: 'PAMEN', second: 'AGENCY' },
  tagline: 'Automatizamos las tareas que te quitan tiempo.',
  description:
    'PaMenAgency automatiza citas, mensajes, facturas y presupuestos para clínicas, asesorías, talleres y negocios de Jerez y de toda España. Diagnóstico gratuito de 30 minutos.',
  /** Dominio definitivo: se usa para canonical, OG y sitemap. */
  url: 'https://pamenagency.com',
  locale: 'es_ES',
  lang: 'es',
  /**
   * Correo que se ENSEÑA en la web (menú, contacto, pie, textos legales).
   * Pablo (2026-12-19): sigue siendo el Gmail hasta que él confirme
   * expresamente que hola@pamenagency.com existe y recibe correo; entonces
   * se cambia aquí, en `buzonFormularios`, en index.html (noscript),
   * public/llms.txt, api/chat.ts y LEADS_EMAIL en Vercel.
   */
  email: 'soporte.atiende@gmail.com',
  /** Buzón al que va el respaldo por `mailto:` de los formularios. */
  buzonFormularios: 'soporte.atiende@gmail.com',
  phone: '+34 600 366 395' as string | null,
  /** Número de WhatsApp en formato internacional sin espacios ni «+» (wa.me). */
  whatsapp: '34600366395' as string | null,
  /**
   * Titular del sitio. La LSSI (art. 10) y el RGPD (art. 13) exigen
   * publicar nombre, NIF y domicilio de quien presta el servicio; el
   * aviso legal y la política de privacidad los leen de aquí.
   */
  titular: {
    nombre: 'Pablo Angel Piñeiro Mendoza',
    nif: '32098237N',
    domicilio: 'Plaza La Piquera, 33, 11404 Jerez de la Frontera (Cádiz), España',
  },
  social: [
    { name: 'Instagram', url: 'https://www.instagram.com/pamenagency' as string | null },
    { name: 'TikTok', url: 'https://www.tiktok.com/@pamenagency' as string | null },
  ],
} as const

/** Mensaje con el que se abre WhatsApp si el visitante no elige otro. */
export const MENSAJE_WHATSAPP = 'Hola, Pablo. Vengo de la web de PaMenAgency y me gustaría saber qué podéis automatizar en mi negocio.'

/** Enlace wa.me con el mensaje ya escrito. */
export function enlaceWhatsApp(mensaje: string = MENSAJE_WHATSAPP): string {
  return `https://wa.me/${site.whatsapp ?? '34600366395'}?text=${encodeURIComponent(mensaje)}`
}

export type Tab = {
  label: string
  to: string
  /** Una línea que aparece bajo el nombre en el menú. */
  hint: string
}

/**
 * Las seis pestañas de la web: todo lo que hay en el menú de las tres
 * barras. Son rutas propias, no anclas de una página larga, así que cada
 * pestaña se puede enlazar y compartir por separado.
 *
 * El resto de páginas (guías, calculadora, diagnóstico, auditoría IA,
 * escenarios…) no están en el menú pero siguen existiendo: sus enlaces y su
 * posición en Google no se pierden, y el pie las recoge en "Más recursos".
 */
export const tabs: Tab[] = [
  { label: 'Inicio', to: '/', hint: '' },
  { label: 'Servicios', to: '/servicios', hint: '' },
  { label: 'Herramientas', to: '/herramientas', hint: '' },
  { label: 'Nosotros', to: '/nosotros', hint: '' },
  { label: 'Contacto', to: '/contacto', hint: '' },
]

/** Páginas fuera del menú que el pie sigue enlazando. */
export const moreResources: { label: string; to: string }[] = [
  { label: 'Cómo trabajamos', to: '/metodologia' },
  { label: 'Sectores', to: '/sectores' },
  { label: 'Auditoría de IA', to: '/auditoria-ia' },
  { label: 'Diagnóstico gratuito', to: '/diagnostico' },
  { label: 'Centro de conocimiento', to: '/conocimiento' },
  { label: 'Calculadora de coste', to: '/calculadora' },
  { label: 'Soluciones', to: '/soluciones' },
  { label: 'Preguntas frecuentes', to: '/faq' },
]

/** Enlaces legales del pie. */
export const legalNav: { label: string; to: string }[] = [
  { label: 'Aviso legal', to: '/legal/aviso-legal' },
  { label: 'Privacidad', to: '/legal/privacidad' },
  { label: 'Cookies', to: '/legal/cookies' },
  { label: 'Términos', to: '/legal/terminos' },
]
