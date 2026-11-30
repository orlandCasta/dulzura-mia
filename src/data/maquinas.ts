import type { Precio } from './negocio';

export type MaquinaId = 'palomitas' | 'algodon' | 'helado';

export interface Rendimiento {
  /** Cuántas salen aprox. por renta, por ejemplo 150. Es un estimado. */
  cantidad: number | string;
  /** Cómo se llaman, en plural: "palomitas", "algodones", "helados". */
  unidad: string;
}

export interface Maquina {
  id: MaquinaId;
  nombre: string;
  /** Color de fondo de la tarjeta (variable de tokens.css). */
  tono: string;
  descripcion: string;
  sabores: string[];
  incluye: string[];
  /** Precio "desde" de la renta. Con número (3000) se muestra como $3,000. */
  precioDesde: Precio;
  rendimiento: Rendimiento;
}

export const maquinas: Maquina[] = [
  {
    id: 'palomitas',
    nombre: 'Palomitas',
    tono: 'var(--tono-palomitas)',
    descripcion: 'Recién hechas durante tu evento, servidas en bolsita o conito.',
    sabores: ['Naturales', 'Mantequilla', 'Caramelo', 'Enchiladas con chamoy'],
    incluye: ['Máquina tipo carrito', 'Maíz, aceite y sal', 'Bolsitas o conitos', 'Salsas y toppings'],
    precioDesde: 3000,
    rendimiento: { cantidad: 150, unidad: 'palomitas' }, // Estimado: cambiar por el real
  },
  {
    id: 'algodon',
    nombre: 'Algodón de azúcar',
    tono: 'var(--tono-algodon)',
    descripcion: 'Nubes de colores hechas al momento. Elige los tonos de tu decoración.',
    sabores: ['Fresa', 'Mora azul', 'Uva', 'Vainilla'],
    incluye: ['Máquina de algodón', 'Azúcar de colores y sabores', 'Palitos o conos', 'Bolsas para llevar'],
    precioDesde: 2000,
    rendimiento: { cantidad: 100, unidad: 'algodones' }, // Estimado: cambiar por el real
  },
  {
    id: 'helado',
    nombre: 'Helado suave',
    tono: 'var(--tono-helado)',
    descripcion: 'Helado cremoso servido al momento, en cono o vaso, con toppings.',
    sabores: ['Vainilla', 'Chocolate', 'Mixto'],
    incluye: ['Máquina de helado suave', 'Mezcla para helado', 'Conos o vasos con cucharita', 'Chispas, galleta y jarabes'],
    precioDesde: 3000,
    rendimiento: { cantidad: 120, unidad: 'helados' }, // Estimado: cambiar por el real
  },
];

/** "150 palomitas, 100 algodones y 120 helados", para textos corridos. */
export const resumenRendimiento = new Intl.ListFormat('es', { type: 'conjunction' }).format(
  maquinas.map((m) => `${m.rendimiento.cantidad} ${m.rendimiento.unidad}`),
);

/**
 * Descuento en pesos al rentar varias máquinas para el mismo evento.
 * En 0 no se muestra nada. Ejemplo: { 2: 300, 3: 800 }.
 */
export const descuentoPorCantidad: Partial<Record<number, number>> = { 2: 0, 3: 0 };

export interface TotalEstimado {
  suma: number;
  ahorro: number;
  total: number;
}

/** Total "desde" de las máquinas elegidas, ya con descuento. Null si alguna aún no tiene precio. */
export function totalEstimado(ids: readonly MaquinaId[]): TotalEstimado | null {
  const elegidas = maquinas.filter((m) => ids.includes(m.id));
  let suma = 0;
  for (const m of elegidas) {
    if (typeof m.precioDesde !== 'number') return null;
    suma += m.precioDesde;
  }
  const ahorro = Math.min(descuentoPorCantidad[elegidas.length] ?? 0, suma);
  return { suma, ahorro, total: suma - ahorro };
}
