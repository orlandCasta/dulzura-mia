// Datos generales del negocio. Todo lo que está entre [CORCHETES] es un marcador
// que hay que reemplazar por la información real antes de publicar.

export const negocio = {
  nombre: 'Dulzura Mía',
  marca: 'dulzura mía',
  lema: 'Nosotros servimos, tú disfrutas tu fiesta.',
  descripcion:
    'Renta de máquinas de palomitas, algodón de azúcar y helado suave con operador incluido para fiestas y eventos.',

  /**
   * Número de WhatsApp con lada de país, solo dígitos. Ejemplo para México: '5215512345678'.
   * Mientras esté vacío, el botón abre WhatsApp para elegir el contacto a mano.
   */
  whatsapp: '',
  /** Cómo se muestra el número en la página, por ejemplo '55 1234 5678'. */
  whatsappVisible: '[NÚMERO DE WHATSAPP]',

  redes: [
    { nombre: 'Instagram', usuario: '[@USUARIO]', url: '' },
    { nombre: 'Facebook', usuario: '[PÁGINA]', url: '' },
    { nombre: 'TikTok', usuario: '[@USUARIO]', url: '' },
  ],

  ciudad: '[CIUDAD]',
  zona: '[ZONA]',
  /** Por ejemplo: 'lunes a sábado de 9:00 a 19:00'. */
  horarioAtencion: '[HORARIO DE ATENCIÓN]',
  /** Máximo de horas que el operador y las máquinas se quedan en el evento. */
  horasServicio: 3,

  /** Franja de temporada arriba del encabezado. Cambia `activo` a false para ocultarla. */
  avisoTemporada: {
    activo: true,
    texto: 'Temporada de posadas',
    detalle: 'Las fechas de diciembre se apartan rápido.',
    accion: 'Revisar mi fecha',
  },
} as const;

export type Precio = number | string;

/** Muestra un precio en pesos. Si todavía es un marcador de texto, lo deja como está. */
export function formatoPrecio(valor: Precio): string {
  if (typeof valor === 'number') {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 0,
    }).format(valor);
  }
  return `$${valor}`;
}

/** Enlace de WhatsApp con un mensaje ya escrito. */
export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
