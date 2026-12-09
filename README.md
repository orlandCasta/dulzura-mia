# Dulzura Mía · Landing page

Página de una sola sección para rentar máquinas de **palomitas**, **algodón de azúcar** y **helado suave** con operador incluido. La persona elige sus máquinas, llena su fecha y manda la cotización por WhatsApp.

Hecha con [Astro](https://astro.build), sin frameworks de interfaz. El único JavaScript es el del cotizador y el menú del celular.

## Comandos

| Comando           | Qué hace                                                  |
| :---------------- | :-------------------------------------------------------- |
| `npm install`     | Instala dependencias                                      |
| `npm run dev`     | Abre la página en `http://localhost:4321` mientras editas |
| `npm run build`   | Genera la página final en `dist/`                         |
| `npm run preview` | Revisa la versión final antes de publicar                 |
| `npm run og`      | Regenera `public/og.png` (vista previa al compartir)      |

## Dónde se edita el contenido

Todo el texto está en `src/data/`. No hace falta tocar los componentes para cambiar precios o textos.

| Archivo                  | Contiene                                                                          |
| :----------------------- | :-------------------------------------------------------------------------------- |
| `src/data/negocio.ts`    | WhatsApp, redes, ciudad, zona, horario, aviso de temporada (posadas)              |
| `src/data/maquinas.ts`   | Las 3 máquinas: sabores, qué incluye, precio "desde" y cuántas salen aprox.   |
| `src/data/contenido.ts`  | Qué incluye, tipos de evento, pasos, fotos, reseñas, zonas                        |
| `src/data/preguntas.ts`  | Banco de preguntas frecuentes (`enPagina: true` = se muestra)                     |
| `src/styles/tokens.css`  | Colores (tinto, dorado, crema), tipografías y radios                               |

Los precios pueden ser texto (`'[PRECIO]'`) o número (`1500`); con número se muestran como `$1,500`.

## Pendientes antes de publicar

Todo lo que está entre `[CORCHETES]` es un marcador:

- **WhatsApp:** número del negocio en `negocio.ts → whatsapp` (52 + 10 dígitos). No se muestra escrito; solo lo usan los botones.
- **Precios:** las máquinas ya tienen precio (palomitas y helado $3,000, algodón $2,000). Falta el descuento por rentar 2 o 3 (`maquinas.ts → descuentoPorCantidad`); en 0 no se muestra.
- **Rendimiento:** cuántas salen por máquina (`maquinas.ts → rendimiento`; hoy son estimados: 150 palomitas, 100 algodones, 120 helados). El servicio dura máximo 2 horas (`negocio.ts → horasServicio`).
- **Políticas:** anticipo, cuándo se liquida, formas de pago y factura, cancelación y cambio de fecha, qué pasa si una máquina falla.
- **Logística:** medidas de cada estación, requisitos de luz, minutos de montaje y de enfriado del helado, si suben escaleras.
- **Confianza:** 6 fotos reales (en `public/fotos/` y su ruta en `contenido.ts → fotos`) y 3 reseñas reales (las que hay ahora son de ejemplo).
- **Legal:** responsable, domicilio y correo (`negocio.ts`) para el aviso de privacidad; anticipo, pagos, cancelación, daños y fallas en `src/pages/terminos.astro`. Conviene que un abogado revise ambas páginas.
- **Dominio:** cambia `site` en `astro.config.mjs` por el dominio real (lo usan el sitemap y la vista previa).

## Estructura

```text
src/
├── data/          contenido editable
├── components/    una sección por archivo (Hero, Maquinas, Cotizador…)
├── scripts/       cotizacion.ts: estado del cotizador y mensaje de WhatsApp
├── layouts/       Base.astro: SEO, vista previa y datos para Google
└── styles/        tokens.css y global.css
herramientas/      og.html y generar-og.sh para la imagen de vista previa
```
