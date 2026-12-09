// Datos generales del negocio. Todo lo que está entre [CORCHETES] es un marcador
// que hay que reemplazar por la información real antes de publicar.

export const negocio = {
  nombre: 'Dulzura Mía',
  marca: 'dulzura mía',
  lema: 'Nosotros servimos, tú disfrutas tu fiesta.',
  descripcion:
    'Renta de máquinas de palomitas, algodón de azúcar y helado suave con operador incluido para fiestas y eventos.',

  /**
   * Número de WhatsApp con lada de país, solo dígitos: 52 + los 10 dígitos (ej. '527771234567').
   * No se muestra escrito en la página; solo se usa en los botones de WhatsApp.
   * Mientras esté vacío, los botones abren WhatsApp sin un contacto elegido.
   */
  whatsapp: '',

  redes: [
    { nombre: 'Instagram', usuario: '@dulzuramiacuernavaca', url: 'https://www.instagram.com/dulzuramiacuernavaca/' },
  ],

  /** Para el aviso de privacidad: quién responde por los datos de los clientes. */
  responsable: '[NOMBRE COMPLETO O RAZÓN SOCIAL]',
  domicilio: '[DOMICILIO PARA OÍR Y RECIBIR NOTIFICACIONES]',
  correo: '[CORREO DE CONTACTO]',

  ciudad: 'Cuernavaca',
  zona: 'Cuernavaca y alrededores',
  /** Usa \u00a0 (espacio que no se corta) dentro de "9 a. m." para que no se parta en dos renglones. */
  horarioAtencion: 'Lunes a viernes, de 9\u00a0a.\u00a0m. a 5\u00a0p.\u00a0m.',
  /** Máximo de horas que el operador y las máquinas se quedan en el evento. */
  horasServicio: 2,

  /**
   * TEMPORAL: precios y cantidades ocultos mientras se definen.
   * Cambia a true para volver a mostrarlos en las tarjetas, el cotizador, el mensaje
   * de WhatsApp, las preguntas y los términos. Los valores se editan en `maquinas.ts`.
   */
  mostrarPrecios: false as boolean,
  mostrarRendimiento: false as boolean,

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
