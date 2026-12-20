/**
 * Reseñas reales del perfil de Google de PaMenAgency, copiadas tal cual de la
 * ficha (comprobado el 20 de diciembre de 2026). No se inventan ni se retocan:
 * si cambian en Google, se actualizan aquí, también la nota y el total.
 * Autor y texto tal como aparecen en la ficha. Una reseña puede no tener texto
 * (solo estrellas): entonces la tarjeta lo dice, sin inventar comentario.
 *
 * Sin datos estructurados de valoración (schema.org AggregateRating): Google
 * no admite reseñas sobre el propio negocio publicadas en su web.
 */
export type Resena = { autor: string; estrellas: number; texto: string }

/** Nota media y total tal como los enseña la ficha de Google (comprobado el 2026-12-20). */
export const perfilGoogle = {
  url: 'https://www.google.com/maps?cid=1203266041437577627',
  nota: '5,0',
  total: 4,
  comprobado: '2026-12-20',
}

/** Las más recientes primero, en el orden de la ficha. */
export const resenas: Resena[] = [
  {
    autor: 'JUAN PEDRO MONJE',
    estrellas: 5,
    texto:
      '100% recomendable para automatizar tu negocio, te ayudan a ahorrar tiempo y dinero. Muy contento con ellos la verdad',
  },
  {
    autor: 'Amanda Curbelo',
    estrellas: 5,
    texto: 'Agencia que te guía paso a paso y beneficia a tu negocio! totalmente recomendable!',
  },
  {
    autor: 'Alberto Monzón',
    estrellas: 5,
    texto: 'Un trato excelente desde el primer dia, encantado de trabajar con el!',
  },
  {
    autor: 'José Carlos Sanchez Roche',
    estrellas: 5,
    texto: '',
  },
]
