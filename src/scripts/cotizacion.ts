// Cotizador de Dulzura Mía.
// Mantiene en un solo estado lo que la persona elige en el formulario y en la
// barra flotante, y arma el mensaje de WhatsApp.
import { maquinas, totalEstimado, type MaquinaId } from '../data/maquinas';
import { negocio, enlaceWhatsApp, formatoPrecio } from '../data/negocio';

interface Estado {
  activas: MaquinaId[];
  fecha: string;
  hora: string;
  tipo: string;
  invitados: string;
  lugar: string;
}

type Campo = 'fecha' | 'hora' | 'tipo' | 'invitados' | 'lugar';
const CAMPOS: Campo[] = ['fecha', 'hora', 'tipo', 'invitados', 'lugar'];
const CLAVE = 'dulzura-mia:cotizacion';
const IDS = maquinas.map((m) => m.id);

function estadoInicial(): Estado {
  return {
    activas: [],
    fecha: '',
    hora: '',
    tipo: '',
    invitados: '',
    lugar: '',
  };
}

function cargar(): Estado {
  const base = estadoInicial();
  try {
    const guardado = JSON.parse(sessionStorage.getItem(CLAVE) ?? 'null');
    if (!guardado || typeof guardado !== 'object') return base;
    const activas = Array.isArray(guardado.activas)
      ? guardado.activas.filter((id: unknown): id is MaquinaId => IDS.includes(id as MaquinaId))
      : [];
    const campos = Object.fromEntries(
      CAMPOS.map((c) => [c, typeof guardado[c] === 'string' ? guardado[c] : '']),
    ) as Pick<Estado, Campo>;
    return { ...base, ...campos, activas };
  } catch {
    return base;
  }
}

function guardar(e: Estado) {
  try {
    sessionStorage.setItem(CLAVE, JSON.stringify(e));
  } catch {
    // Sin almacenamiento (modo privado, etc.): la página funciona igual.
  }
}

let estado = cargar();

/* ---------- Texto del mensaje ---------- */

const unir = new Intl.ListFormat('es', { type: 'conjunction' });

function fechaLarga(iso: string): string {
  const [a, m, d] = iso.split('-').map(Number);
  if (!a || !m || !d) return iso;
  return new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(a, m - 1, d),
  );
}

function elegidas() {
  return maquinas.filter((m) => estado.activas.includes(m.id));
}

function armarMensaje(): string {
  const lista = elegidas().map((m) => `• ${m.nombre}`);
  const lineas = [`¡Hola, ${negocio.nombre}! Quiero cotizar:`];
  lineas.push(...(lista.length ? lista : ['• [máquinas]']));
  const total = totalEstimado(estado.activas);
  if (lista.length && total) lineas.push(`Total estimado: desde ${formatoPrecio(total.total)}`);

  const cuando = [estado.fecha ? fechaLarga(estado.fecha) : '[fecha]'];
  if (estado.hora) cuando.push(`a las ${estado.hora}`);
  lineas.push(`Fecha: ${cuando.join(' ')}`);

  const evento = [estado.tipo, estado.invitados && `${estado.invitados} invitados`].filter(Boolean);
  if (evento.length) lineas.push(`Evento: ${evento.join(', ')}`);
  if (estado.lugar.trim()) lineas.push(`Lugar: ${estado.lugar.trim()}`);

  lineas.push('¿Tienen disponible?');
  return lineas.join('\n');
}

function resumen(): string {
  const nombres = elegidas().map((m) => m.nombre);
  if (nombres.length === 0) return 'Elige tus máquinas';
  if (nombres.length === 1) return nombres[0];
  return nombres.length === maquinas.length ? 'Las tres máquinas' : unir.format(nombres);
}

/* ---------- Elementos de la página ---------- */

const formulario = document.querySelector<HTMLFormElement>('[data-formulario]');
const vistaMensaje = document.querySelector<HTMLElement>('[data-mensaje]');
const botonEnviar = document.querySelector<HTMLAnchorElement>('[data-enviar]');
const avisoFalta = document.querySelector<HTMLElement>('[data-falta]');
const barra = document.querySelector<HTMLElement>('[data-barra]');
const textoResumen = document.querySelector<HTMLElement>('[data-resumen]');
const seccionCotizar = document.querySelector<HTMLElement>('[data-cotizador]');
const cifraTotal = document.querySelector<HTMLElement>('[data-total]');
const avisoAhorro = document.querySelector<HTMLElement>('[data-ahorro]');

/** Cambia el texto solo si es distinto, para no repetir avisos de lector de pantalla. */
function textoSiCambia(el: HTMLElement | null, texto: string) {
  if (el && el.textContent !== texto) el.textContent = texto;
}

function listo(): boolean {
  return estado.activas.length > 0 && estado.fecha !== '';
}

function pintar() {
  formulario?.querySelectorAll<HTMLInputElement>('input[name="maquinas"]').forEach((caja) => {
    caja.checked = estado.activas.includes(caja.value as MaquinaId);
  });

  const vacio = estado.activas.length === 0;
  const total = totalEstimado(estado.activas);
  textoSiCambia(cifraTotal, vacio ? formatoPrecio(0) : total ? formatoPrecio(total.total) : 'Por confirmar');
  cifraTotal?.classList.toggle('vacio', vacio);
  const ahorro = !vacio && total ? total.ahorro : 0;
  if (avisoAhorro) avisoAhorro.hidden = ahorro === 0;
  textoSiCambia(
    avisoAhorro,
    ahorro ? `Incluye ${formatoPrecio(ahorro)} de descuento por rentar ${estado.activas.length} máquinas` : '',
  );

  const mensaje = armarMensaje();
  if (vistaMensaje) vistaMensaje.textContent = mensaje;
  if (botonEnviar) {
    botonEnviar.href = enlaceWhatsApp(mensaje);
    botonEnviar.setAttribute('aria-disabled', String(!listo()));
  }
  if (avisoFalta) avisoFalta.hidden = listo();
  if (textoResumen) textoResumen.textContent = resumen();
}

function actualizar(cambios: Partial<Estado>) {
  estado = { ...estado, ...cambios };
  guardar(estado);
  pintar();
}

function alternar(id: MaquinaId, encender = !estado.activas.includes(id)) {
  const resto = estado.activas.filter((a) => a !== id);
  actualizar({ activas: encender ? [...resto, id] : resto });
}

/* ---------- Eventos ---------- */

if (formulario) {
  formulario.addEventListener('submit', (e) => e.preventDefault());

  formulario.querySelectorAll<HTMLInputElement>('input[name="maquinas"]').forEach((caja) => {
    caja.addEventListener('change', () => alternar(caja.value as MaquinaId, caja.checked));
  });

  for (const campo of CAMPOS) {
    const control = formulario.elements.namedItem(campo) as HTMLInputElement | HTMLSelectElement | null;
    if (!control) continue;
    control.value = estado[campo];
    control.addEventListener('input', () => actualizar({ [campo]: control.value }));
  }

  const fecha = formulario.elements.namedItem('fecha') as HTMLInputElement | null;
  if (fecha) {
    const hoy = new Date();
    const local = new Date(hoy.getTime() - hoy.getTimezoneOffset() * 60000);
    fecha.min = local.toISOString().slice(0, 10);
  }
}

botonEnviar?.addEventListener('click', (e) => {
  if (listo()) return;
  e.preventDefault();
  const pendiente = estado.activas.length === 0
    ? formulario?.querySelector<HTMLInputElement>('input[name="maquinas"]')
    : (formulario?.elements.namedItem('fecha') as HTMLInputElement | null);
  pendiente?.focus();
});

if (barra && seccionCotizar && 'IntersectionObserver' in window) {
  new IntersectionObserver(
    ([entrada]) => barra.classList.toggle('oculta', entrada.isIntersecting),
    { rootMargin: '0px 0px -30% 0px' },
  ).observe(seccionCotizar);
}

pintar();
