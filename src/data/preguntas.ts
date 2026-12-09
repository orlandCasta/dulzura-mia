// Banco de preguntas frecuentes. Las que tienen `enPagina: true` se muestran
// en la landing (y van en los datos para Google). Las demás quedan guardadas
// para usarlas después o responder por WhatsApp.
import { negocio } from './negocio';
import { cobertura } from './contenido';
import { resumenRendimiento } from './maquinas';

export interface Pregunta {
  pregunta: string;
  respuesta: string;
  enPagina: boolean;
}

export interface GrupoPreguntas {
  tema: string;
  preguntas: Pregunta[];
}

export const grupos: GrupoPreguntas[] = [
  {
    tema: 'Reserva y pagos',
    preguntas: [
      {
        pregunta: '¿Con cuánta anticipación debo reservar?',
        respuesta:
          'Te recomendamos apartar con [N] semanas de anticipación. En temporada alta (diciembre, mayo y fines de semana largos) las fechas se llenan antes.',
        enPagina: true,
      },
      {
        pregunta: '¿Cómo aparto mi fecha?',
        respuesta:
          'Con un anticipo de [ANTICIPO]. El resto se liquida [CUÁNDO SE LIQUIDA]. Te mandamos la confirmación por WhatsApp.',
        enPagina: true,
      },
      {
        pregunta: '¿Qué formas de pago aceptan? ¿Dan factura?',
        respuesta: 'Aceptamos [FORMAS DE PAGO]. [SÍ / NO] emitimos factura.',
        enPagina: true,
      },
      {
        pregunta: '¿Puedo cancelar o cambiar la fecha?',
        respuesta: '[POLÍTICA DE CANCELACIÓN Y CAMBIO DE FECHA].',
        enPagina: true,
      },
      {
        pregunta: '¿Hay descuento si rento las tres máquinas?',
        respuesta: '[SÍ / NO Y DE CUÁNTO].',
        enPagina: false,
      },
    ],
  },
  {
    tema: 'El servicio',
    preguntas: [
      {
        pregunta: '¿Quién atiende las máquinas?',
        respuesta:
          'Una persona de nuestro equipo atiende cada estación durante todo el servicio, con uniforme, cofia y guantes. Tú y tus invitados solo disfrutan.',
        enPagina: true,
      },
      {
        pregunta: '¿Cuánto tiempo se quedan en mi evento?',
        respuesta: `El operador y las máquinas se quedan máximo ${negocio.horasServicio} horas. Dinos a qué hora quieres que empiece el servicio para que lo aproveches en el mejor momento de tu fiesta.`,
        enPagina: true,
      },
      {
        pregunta: '¿Para cuántas personas alcanza?',
        respuesta: negocio.mostrarRendimiento
          ? `Por renta salen aproximadamente ${resumenRendimiento}. Si nos dices cuántos invitados tendrás, te decimos si alcanza.`
          : 'Depende de tu evento. Dinos en el cotizador cuántos invitados tendrás y te decimos por WhatsApp cuánto alcanza.',
        enPagina: true,
      },
      {
        pregunta: '¿Puedo elegir sabores, colores o personalizar las bolsitas?',
        respuesta:
          'Sí. Puedes elegir sabores de palomitas y helado, colores de algodón a juego con tu decoración, y bolsitas o conos con el nombre o la temática de tu fiesta (costo extra).',
        enPagina: true,
      },
      {
        pregunta: '¿Lo que sobra es mío?',
        respuesta: 'Sí, los insumos que sobren se quedan contigo.',
        enPagina: false,
      },
      {
        pregunta: '¿El operador necesita algo de mi parte?',
        respuesta: 'Solo un espacio para la estación cerca de un contacto de luz doméstica con buen voltaje. Si hay estacionamiento cerca, nos ayuda mucho.',
        enPagina: false,
      },
    ],
  },
  {
    tema: 'Lugar y logística',
    preguntas: [
      {
        pregunta: '¿A qué zonas llegan? ¿Cobran traslado?',
        respuesta: `Llegamos sin costo extra a ${cobertura.sinCosto.join(', ')}. Fuera de esas zonas también vamos, con un costo extra de traslado.`,
        enPagina: true,
      },
      {
        pregunta: '¿Qué espacio y conexión de luz necesitan?',
        respuesta:
          'Cada estación ocupa aprox. [MEDIDAS] y necesita cerca un contacto de luz doméstica con buen voltaje. La de helado suave requiere un contacto propio, sin compartir con otros aparatos.',
        enPagina: true,
      },
      {
        pregunta: '¿Cuánto tiempo antes llegan a montar?',
        respuesta: 'Llegamos [N] minutos antes de la hora de servicio. La máquina de helado necesita unos [N] minutos para enfriar antes de servir.',
        enPagina: false,
      },
      {
        pregunta: '¿Pueden estar en jardín o al aire libre?',
        respuesta:
          'Sí, siempre que haya techo o sombra y la conexión esté protegida. El algodón de azúcar se trabaja mejor sin viento fuerte ni lluvia.',
        enPagina: true,
      },
      {
        pregunta: '¿Suben a pisos altos o escaleras?',
        respuesta: '[SÍ / NO]. Avísanos al cotizar si hay escaleras o elevador para planear la entrega.',
        enPagina: false,
      },
    ],
  },
  {
    tema: 'Higiene y garantías',
    preguntas: [
      {
        pregunta: '¿Cómo limpian las máquinas?',
        respuesta: 'Lavamos y desinfectamos cada máquina antes y después de cada evento.',
        enPagina: false,
      },
      {
        pregunta: '¿Tienen opciones para alergias o sin colorantes?',
        respuesta: '[OPCIONES DISPONIBLES]. Avísanos al cotizar si algún invitado tiene alergias.',
        enPagina: false,
      },
      {
        pregunta: '¿Qué pasa si una máquina falla durante el evento?',
        respuesta: '[QUÉ HACEN: reemplazo, reembolso proporcional, etc.].',
        enPagina: true,
      },
    ],
  },
];

/** Solo las preguntas que se muestran en la página, agrupadas por tema. */
export const gruposEnPagina = grupos
  .map((g) => ({ ...g, preguntas: g.preguntas.filter((p) => p.enPagina) }))
  .filter((g) => g.preguntas.length > 0);
