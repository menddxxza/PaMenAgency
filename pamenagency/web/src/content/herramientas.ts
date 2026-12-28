/**
 * Herramientas de pago de PamenAgency: aplicaciones listas para usar que viven
 * dentro de la web (pamenagency.com/<ruta>). Precios al mes decididos por Pablo
 * (noviembre de 2026); anual y pack, en diciembre de 2026. Sin IVA.
 */

/** Pagando el año entero se cobran diez meses. */
export const precioAnual = (alMes: number) => alMes * 10

/** Las cuatro herramientas en su plan Profesional. Se compra en «Mi plan», desde cualquiera de ellas. */
export const pack = { precio: 99, anual: precioAnual(99) }

export type PlanHerramienta = {
  nombre: string
  precio: number
  destacado?: boolean
  ventajas: string[]
}

export type Herramienta = {
  slug: string
  nombre: string
  /** Ruta de la aplicación dentro del dominio. Es otra aplicación: se enlaza con <a href>, no con <Link>. */
  ruta: string
  frase: string
  descripcion: string
  puntos: string[]
  /** Página propia (/herramientas/<slug>): vídeo en public/videos/<slug>.mp4, tres pasos y lo que se ve dentro. */
  video: { segundos: number; horizontal?: boolean; publicado?: string; musica?: { titulo: string; autor: string; enlace: string } }
  pasos: [string, string][]
  ver: { titulo: [string, string, string]; texto: string; puntos: string[] }
  prueba: string
  planes: PlanHerramienta[]
  /** Bloque de planes: antetítulo, titular (la palabra en oro va aparte) y nota. */
  planesTitulo: string
  planesLema: [string, string, string]
  planesNota: string
}

export const facturas: Herramienta = {
  slug: 'facturas',
  nombre: 'Lector de facturas',
  ruta: '/facturas/',
  frase: 'Tus facturas, leídas solas.',
  descripcion:
    'La IA lee tus facturas, comprueba que cuadran y las deja listas para tu gestoría.',
  puntos: [
    'Lee PDF, escaneos y fotos de facturas',
    'Comprueba NIF, fechas, importes y duplicados',
    'Revisas solo lo que no cuadra',
    'Exporta a Excel para tu gestoría',
  ],
  video: {
    segundos: 76,
    horizontal: true,
    publicado: '2026-12-28T12:00:00+01:00',
    musica: { titulo: 'Morning Light in My Kitchen', autor: 'Helen Langfort', enlace: 'https://www.jamendo.com/track/2327677' },
  },
  pasos: [
    ['Sube la factura', 'PDF, escaneo o foto del móvil.'],
    ['La IA la lee y la comprueba', 'NIF, fechas, importes y si ya la tenías.'],
    ['Revisas solo lo dudoso', 'Y exportas todo a Excel para tu gestoría.'],
  ],
  ver: {
    titulo: ['Los errores, ', 'en euros', '.'],
    texto: 'El informe del mes suma lo que está en juego y te dice qué factura mirar.',
    puntos: ['Facturas repetidas, antes de pagarlas dos veces', 'Bases, IVA y totales que no cuadran', 'Proveedores que te han subido el precio', 'Informe para imprimir o guardar en PDF'],
  },
  prueba: '20 facturas gratis para probar. Sin tarjeta.',
  planes: [
    {
      nombre: 'Básico',
      precio: 19,
      ventajas: ['Hasta 100 facturas al mes', '1 usuario', 'Lectura, comprobación y revisión'],
    },
    {
      nombre: 'Profesional',
      precio: 49,
      destacado: true,
      ventajas: ['Hasta 500 facturas al mes', '3 usuarios', 'Exportar a Excel (CSV) para la gestoría'],
    },
    {
      nombre: 'Empresa',
      precio: 99,
      ventajas: [
        'Hasta 2.000 facturas al mes',
        'Usuarios ilimitados',
        'Exportar a Excel (CSV)',
        'Entrada automática desde el correo o n8n',
      ],
    },
  ],
  planesTitulo: 'Planes del lector de facturas',
  planesLema: ['Pagas según lo que ', 'lees', '.'],
  planesNota: 'Las facturas de ejemplo y los duplicados no cuentan.',
}

export const asistente: Herramienta = {
  slug: 'asistente',
  nombre: 'Asistente de documentos',
  ruta: '/asistente/',
  frase: 'Pregunta a tus documentos.',
  descripcion:
    'Tu equipo pregunta y responde con los documentos de tu empresa, citando la página.',
  puntos: [
    'Lee PDF, Word y texto',
    'Cita el documento y la página',
    'Si no lo sabe, no se lo inventa',
    'Permisos por departamento',
  ],
  video: { segundos: 38 },
  pasos: [
    ['Sube tus documentos', 'Manuales, normas, contratos… en PDF, Word o texto.'],
    ['Tu equipo pregunta', 'Como se lo preguntaría a un compañero.'],
    ['Responde con la fuente', 'Con el documento, la página y el fragmento marcado.'],
  ],
  ver: {
    titulo: ['Descubre qué ', 'falta', ' por escribir.'],
    texto: 'Las preguntas que se quedan sin respuesta se juntan en una lista para el responsable.',
    puntos: ['Las preguntas parecidas, agrupadas', 'Si falta el documento o es cuestión de permisos', 'El fragmento exacto, resaltado en cada respuesta', 'Cada uno ve solo los documentos que le tocan'],
  },
  prueba: '30 preguntas gratis para probar. Sin tarjeta.',
  planes: [
    {
      nombre: 'Básico',
      precio: 19,
      ventajas: ['Hasta 300 preguntas al mes', 'Hasta 50 documentos', '3 usuarios'],
    },
    {
      nombre: 'Profesional',
      precio: 49,
      destacado: true,
      ventajas: ['Hasta 1.500 preguntas al mes', 'Hasta 300 documentos', '10 usuarios', 'Permisos por departamento'],
    },
    {
      nombre: 'Empresa',
      precio: 99,
      ventajas: [
        'Hasta 5.000 preguntas al mes',
        'Hasta 2.000 documentos',
        'Usuarios ilimitados',
        'Permisos por departamento',
        'Entrada automática desde una carpeta o n8n',
      ],
    },
  ],
  planesTitulo: 'Planes del asistente',
  planesLema: ['Pagas según lo que ', 'preguntas', '.'],
  planesNota: 'Los documentos de ejemplo no cuentan.',
}

export const incidencias: Herramienta = {
  slug: 'incidencias',
  nombre: 'Gestor de incidencias',
  ruta: '/incidencias/',
  frase: 'Cada incidencia, en su sitio.',
  descripcion:
    'Tus clientes abren incidencias y llegan clasificadas a la persona que toca.',
  puntos: [
    'Formulario para tus clientes, con tu nombre',
    'Categoría, prioridad y plazo automáticos',
    'Asignación por reglas a cada persona',
    'Historial de cada cliente',
  ],
  video: { segundos: 53 },
  pasos: [
    ['Tu cliente la abre', 'Desde un formulario con tu nombre.'],
    ['Se clasifica sola', 'Con su categoría, su prioridad y su plazo.'],
    ['Llega a quien toca', 'Y queda guardada en el historial del cliente.'],
  ],
  ver: {
    titulo: ['Lo urgente, ', 'en rojo', '.'],
    texto: 'Un semáforo de plazos para el día a día y un informe para ver el mes entero.',
    puntos: ['Verde, ámbar o rojo, según el plazo', 'Aviso de averías que se repiten en un cliente', 'Informe del mes para imprimir o guardar en PDF', 'Lo dudoso, a revisar por una persona'],
  },
  prueba: '30 incidencias gratis para probar. Sin tarjeta.',
  planes: [
    {
      nombre: 'Básico',
      precio: 19,
      ventajas: ['Hasta 200 incidencias al mes', '3 usuarios', 'Formulario y clasificación con IA'],
    },
    {
      nombre: 'Profesional',
      precio: 49,
      destacado: true,
      ventajas: ['Hasta 1.000 incidencias al mes', '10 usuarios', 'Asignación automática por reglas'],
    },
    {
      nombre: 'Empresa',
      precio: 99,
      ventajas: [
        'Hasta 5.000 incidencias al mes',
        'Usuarios ilimitados',
        'Asignación automática por reglas',
        'Entrada automática desde el correo (n8n)',
      ],
    },
  ],
  planesTitulo: 'Planes del gestor de incidencias',
  planesLema: ['Pagas según lo que ', 'recibes', '.'],
  planesNota: 'Las incidencias de ejemplo no cuentan.',
}

export const presupuestos: Herramienta = {
  slug: 'presupuestos',
  nombre: 'Presupuestos para reformas',
  ruta: '/presupuestos/',
  frase: 'Presupuestos en minutos.',
  descripcion:
    'Para reformas e instalaciones: cuentas el trabajo con texto, voz o fotos y sale el presupuesto con tus precios.',
  puntos: [
    'Texto, nota de voz o fotos de la obra',
    'Solo tus precios: la IA no se inventa importes',
    'PDF con tu logo y aceptación en línea',
    'Aviso cuando toca llamar al cliente',
  ],
  video: { segundos: 60 },
  pasos: [
    ['Cuenta el trabajo', 'Con una nota de voz, unas fotos o por escrito.'],
    ['Sale el borrador', 'Con tus partidas y tus precios. Tú lo revisas.'],
    ['Tu cliente lo acepta', 'Desde el móvil, con un clic. Y te avisamos.'],
  ],
  ver: {
    titulo: ['Sabes cuánto ', 'ganas', ' antes de enviarlo.'],
    texto: 'Pon lo que te cuesta cada partida y verás tu margen. Tu cliente nunca lo ve.',
    puntos: ['Coste y margen de cada partida', 'Beneficio previsto de lo que tienes enviado', 'Hasta tres opciones: básica, completa y premium', 'Tu cliente elige la suya y la acepta en línea'],
  },
  prueba: '15 presupuestos gratis para probar. Sin tarjeta.',
  planes: [
    {
      nombre: 'Básico',
      precio: 19,
      ventajas: ['Hasta 60 presupuestos al mes', '2 usuarios', 'Borradores con IA, PDF y aceptación en línea'],
    },
    {
      nombre: 'Profesional',
      precio: 49,
      destacado: true,
      ventajas: ['Hasta 300 presupuestos al mes', '5 usuarios', 'Recordatorio automático al cliente'],
    },
    {
      nombre: 'Empresa',
      precio: 99,
      ventajas: [
        'Hasta 1.500 presupuestos al mes',
        'Usuarios ilimitados',
        'Recordatorio automático al cliente',
        'Entrada automática (WhatsApp, n8n o tu web)',
      ],
    },
  ],
  planesTitulo: 'Planes de presupuestos',
  planesLema: ['Pagas según lo que ', 'presupuestas', '.'],
  planesNota: 'Los presupuestos de ejemplo no cuentan.',
}

export const herramientas: Herramienta[] = [facturas, asistente, incidencias, presupuestos]

/** Las siguientes herramientas, aún sin fecha: no se prometen funciones concretas. */
export const proximamente: { nombre: string; texto: string }[] = []
