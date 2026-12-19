/**
 * Quién hay detrás de PaMenAgency.
 *
 * Todo lo que aparece aquí tiene que poder comprobarse: los años los da
 * Pablo y las formaciones son las que tiene acreditadas (ver /nosotros,
 * apartado Formación). Si cambia alguna cifra, se cambia aquí y en ningún
 * otro sitio.
 *
 * No se nombran en la web las apps que se hicieron antes (decisión de Pablo,
 * 2026-12-19). El único proyecto propio que se menciona es bysalud, y siempre
 * como «en desarrollo» y sin enlace.
 */
export const founder = {
  nombre: 'Pablo Mendoza',
  cargo: 'Fundador de PaMenAgency',
  foto: '/pablo-mendoza.jpg',
  /** La misma foto sin fondo, sólo la persona (recortada con rembg/BiRefNet). */
  recorte: '/pablo-mendoza-recorte.webp',
  anosExperiencia: 2,
  formacionesIa: 4,
  objetivo: 'Que la IA te ahorre horas cada semana.',
}

/** Proyecto propio en marcha. Sin enlace: todavía no está abierto. */
export const proyectoPropio = {
  nombre: 'bysalud',
  descripcion: 'Una plataforma de salud personal para tener en un solo sitio tus datos y documentos de salud.',
  estado: 'En desarrollo',
}
