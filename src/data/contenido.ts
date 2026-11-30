// Textos de las secciones de la landing. Edita aquí sin tocar el diseño.

/* ---------- Qué incluye ---------- */

export const incluye = [
  { titulo: 'Operador que sirve', texto: 'Una persona atiende la estación todo el servicio, con uniforme, cofia y guantes.' },
  { titulo: 'Entrega y montaje', texto: 'Llegamos antes de que empiece tu evento y dejamos todo listo.' },
  { titulo: 'Insumos y desechables', texto: 'No tienes que comprar nada aparte: todo va en tu renta.' },
  { titulo: 'Limpieza y recolección', texto: 'Al terminar limpiamos el área y nos llevamos el equipo.' },
];

/* ---------- Tipos de evento ---------- */

export const eventos = [
  'Cumpleaños infantiles',
  'Bodas',
  'XV años',
  'Baby shower',
  'Bautizos y primeras comuniones',
  'Graduaciones',
  'Escuelas y kermés',
  'Eventos de empresa',
  'Posadas',
];

/* ---------- Cómo funciona ---------- */

export const pasos = [
  { titulo: 'Eliges', texto: 'Escoge las máquinas que quieres para tu evento.' },
  { titulo: 'Cotizas', texto: 'Nos mandas tu fecha por WhatsApp y confirmamos disponibilidad.' },
  { titulo: 'Apartas', texto: 'Aseguras tu fecha con un anticipo de [ANTICIPO].' },
  { titulo: 'Disfrutas', texto: 'Llegamos, servimos a tus invitados y al final recogemos.' },
];

/* ---------- Galería ---------- */

export interface Foto {
  /** Ruta dentro de /public, por ejemplo '/fotos/boda-01.jpg'. Vacío = recuadro de muestra. */
  src: string;
  alt: string;
  maquina: 'palomitas' | 'algodon' | 'helado';
}

export const fotos: Foto[] = [
  { src: '', alt: '[Foto de evento: estación de algodón en una fiesta infantil]', maquina: 'algodon' },
  { src: '', alt: '[Foto de evento: palomitas en una boda]', maquina: 'palomitas' },
  { src: '', alt: '[Foto de evento: helado suave en unos XV años]', maquina: 'helado' },
  { src: '', alt: '[Foto de evento: palomitas en un evento de empresa]', maquina: 'palomitas' },
  { src: '', alt: '[Foto de evento: helado suave en un baby shower]', maquina: 'helado' },
  { src: '', alt: '[Foto de evento: algodón de colores a juego con la decoración]', maquina: 'algodon' },
];

/* ---------- Reseñas ---------- */

export const resenas = [
  { texto: '[Reseña real de un cliente sobre el servicio]', nombre: '[NOMBRE]', evento: 'Cumpleaños infantil' },
  { texto: '[Reseña real de un cliente sobre el servicio]', nombre: '[NOMBRE]', evento: 'Boda' },
  { texto: '[Reseña real de un cliente sobre el servicio]', nombre: '[NOMBRE]', evento: 'Posada de empresa' },
];

/* ---------- Zona de cobertura ---------- */

export const cobertura = {
  sinCosto: ['[MUNICIPIO O COLONIA]', '[MUNICIPIO O COLONIA]', '[MUNICIPIO O COLONIA]', '[MUNICIPIO O COLONIA]'],
  fueraDeZona: 'Fuera de esta zona también vamos: el traslado cuesta desde $[PRECIO] según la distancia.',
};
