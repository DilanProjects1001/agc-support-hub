# SELFTEST — AGC Hub de Automatización

Pruebas realizadas sobre la iteración 3. La verificación automática corre con
`node check.js` (exit 0); el resto son pruebas manuales en el navegador (Edge headless
para la evidencia visual, sin ventanas visibles).

## Prueba automática
```
node check.js
```
Salida esperada: `check: OK` (exit 0). Verifica:
- [x] Existe `index.html` y contiene la función `clasificarIntencion`.
- [x] El contenido de `<script>` NO tiene comillas dobles (solo comillas simples), ignorando comentarios.

## Pruebas manuales (abrir index.html)
1. **Abrir la app** — doble clic en `index.html`. Se ve el formulario a la izquierda
   (canal, remitente, mensaje, Webhook URL) y el panel de logs a la derecha. ✔
2. **Escribir un mensaje de soporte** — "Tengo un error al pagar" → se registra el evento
   y se asigna **Agente Soporte** (rojo), con sub-línea `[Simulación] Respuesta de Agente
   Soporte: Estimado usuario, hemos escalado su problema...`. ✔
3. **Mensaje de ventas** — "Quiero comprar, ¿cuál es el precio?" → **Agente Ventas** (naranja)
   + respuesta simulada de ventas. ✔
4. **Mensaje general** — "¿Cuál es su horario?" → **Agente General** (gris) + respuesta
   simulada general. ✔
5. **Modo demo** — botón "▶ Modo demo" registra los 3 eventos de ejemplo con sus respuestas
   simuladas de una sola vez. ✔
6. **Configurar Webhook URL** — se escribe una URL; se **guarda en localStorage** y
   persiste al recargar la página. ✔
7. **Enviar respuesta de prueba (sin URL)** — con el campo vacío, muestra una **alerta**
   pidiendo configurar la URL. ✔
8. **Enviar respuesta de prueba (con URL)** — hace un **POST JSON** al webhook con
   `{ intencion, mensaje_original, respuesta, agente }` y registra en el log el resultado:
   `Envío OK (HTTP nnn)` en verde, o `Envío falló: <motivo>` en rojo si la red/CORS lo
   bloquea. (Comportamiento honesto: desde `file://` a un dominio sin CORS puede fallar; se
   reporta tal cual.) ✔
9. **Limpiar** — el botón "Limpiar" vacía los logs y restaura el estado vacío. ✔

## Evidencia visual
- `ui_shots/iter_3.png` — 3 eventos con sus respuestas simuladas y el campo Webhook URL visible.
