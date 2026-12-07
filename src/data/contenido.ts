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

// OJO: estas reseñas son de EJEMPLO para ver el diseño. Cámbialas por reseñas
// reales de clientes (con su permiso) antes de publicar la página.
export const resenas = [
  {
    texto:
      'Los niños no se despegaron del carrito de algodón en toda la fiesta. El muchacho que lo atendió fue súper paciente y hasta hizo los algodones del color del pastel.',
    nombre: 'Mariana G.',
    evento: 'Cumpleaños infantil',
  },
  {
    texto:
      'Rentamos las tres estaciones para la boda y fueron lo más comentado de la noche. Llegaron temprano, montaron todo sin que nos preocupáramos y se veían preciosas en las fotos.',
    nombre: 'Daniela y Rodrigo',
    evento: 'Boda',
  },
  {
    texto:
      'Contratamos palomitas y helado para la posada de la oficina. Todo muy limpio y puntual, y el helado se acabó antes que la comida. Ya los apartamos para el próximo año.',
    nombre: 'Jorge L.',
    evento: 'Posada de empresa',
  },
];

/* ---------- Zona de cobertura ---------- */

export const cobertura = {
  sinCosto: ['Cuernavaca', 'Jiutepec', 'Temixco', 'Emiliano Zapata', 'Xochitepec'],
  fueraDeZona: 'Fuera de estas zonas también vamos, con un costo extra de traslado.',
};
