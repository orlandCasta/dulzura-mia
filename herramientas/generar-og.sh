#!/bin/sh
# Genera public/og.png (1200x630) a partir de herramientas/og.html usando Google Chrome sin ventana.
# Uso: npm run og
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PERFIL="$(mktemp -d)"
TEMP="$PERFIL/captura.png"

# Chrome sin ventana recorta la parte de abajo, así que se captura más alto y luego se recorta.
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run --user-data-dir="$PERFIL" \
  --allow-file-access-from-files --force-device-scale-factor=1 --window-size=1200,900 \
  --virtual-time-budget=3000 --screenshot="$TEMP" "file://$PWD/herramientas/og.html" >/dev/null 2>&1 &
PID=$!

# A veces Chrome no se cierra solo: se espera a que exista la captura y se cierra.
i=0
while [ ! -s "$TEMP" ] && [ $i -lt 40 ]; do sleep 0.5; i=$((i + 1)); done
sleep 1
kill "$PID" 2>/dev/null || true

if [ ! -s "$TEMP" ]; then echo "No se pudo generar la imagen" >&2; rm -rf "$PERFIL"; exit 1; fi
sips -c 630 1200 --cropOffset 1 0 "$TEMP" --out public/og.png >/dev/null
rm -rf "$PERFIL"
echo "Listo: public/og.png"
