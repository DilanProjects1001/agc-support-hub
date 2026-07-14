# AGC Hub de Automatización (Customer Support AI Hub)

Simulador web de un **hub de automatización** que recibe *webhooks entrantes* de canales
de mensajería (Telegram y WhatsApp) y los registra en un panel de logs. Web autocontenida:
un solo `index.html`, sin CDNs, sin dependencias y sin internet.

## 🌐 Demo en vivo
**https://agc-support-hub.pages.dev** (desplegado en Cloudflare Pages)

- 💻 Código: https://github.com/DilanProjects1001/agc-support-hub
- Consejo: añade `?demo=1` a la URL para poblar 3 eventos de ejemplo con su enrutamiento.

## ¿Qué es? (en simple)
Imita el momento en que una empresa recibe un mensaje de un cliente por Telegram o WhatsApp.
Llenas un formulario (canal, remitente y mensaje) y, al enviarlo, el evento aparece abajo en
la sección de **Logs** con su hora, una etiqueta del canal y el texto. Es la base de un futuro
orquestador que enrutará esos mensajes a distintos agentes.

## ¿Cómo se abre?
1. Haz doble clic en `index.html` (se abre en cualquier navegador).
2. Elige el **canal**, escribe el **remitente** y el **mensaje**.
3. Pulsa **«Enviar webhook»**: el evento se registra en los **Logs** con su timestamp.
4. Botón **«Limpiar»** para vaciar los logs. No necesitas instalar nada ni tener internet.

## Enrutamiento por intención (iteración 2)
Cada mensaje se clasifica automáticamente en una de tres categorías (con palabras clave,
sin API externa) y se asigna al agente correspondiente, mostrado con un color distintivo:
- **soporte** (rojo) → palabras como *problema, error, falla, fallo, ayuda, no funciona, roto*.
- **ventas** (naranja) → *comprar, precio, cotizar, presupuesto, cuánto cuesta, plan*.
- **consulta-general** (gris) → por defecto, cuando no coincide con las anteriores.

El botón **«▶ Modo demo»** envía automáticamente 3 mensajes de ejemplo (uno de cada tipo)
para ver el enrutamiento en acción.

## Respuesta simulada y envío a webhook (iteración 3)
- Cada evento recibido, además de clasificarse, genera una **respuesta automática simulada**
  según el agente y la muestra en el log como `[Simulación] Respuesta de [Agente]: ...`.
- Campo **Webhook URL** (se guarda en `localStorage` y persiste entre sesiones).
- Botón **«Enviar respuesta de prueba»**: hace un **POST JSON** al webhook configurado con
  `{ intencion, mensaje_original, respuesta, agente }` y registra en el log si el envío tuvo
  éxito o falló. Si no hay URL, muestra una alerta.

## Prueba automática
```
node check.js      # imprime "check: OK" y sale con código 0
```
Verifica que exista `clasificarIntencion` y que el `<script>` no use comillas dobles.
Ver `SELFTEST.md` para las pruebas manuales.

## Estado del proyecto
- [x] Iteración 1 — formulario de webhook entrante + panel de logs con timestamp.
- [x] Iteración 2 — enrutamiento por intención (soporte / ventas / general) + Modo demo.
- [x] Iteración 3 — respuesta simulada + envío POST a webhook (localStorage) + autotest.
- [ ] Próximo — conexión a CRM / Google Sheets y despliegue en Cloudflare Pages.

## Evidencia visual
- `ui_shots/iter_1.png` — formulario + logs con eventos de ejemplo.
- `ui_shots/iter_2.png` — enrutamiento con 3 eventos (soporte, ventas, general).
- `ui_shots/iter_3.png` — 3 eventos con respuestas simuladas + campo Webhook URL.

Proyecto de portafolio · carril *Agentes de IA y Automatización*.
