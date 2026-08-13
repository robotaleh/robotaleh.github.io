---
title: StreamHUD
subtitle: HUD de widgets click-through para el directo — Qt6 y WebEngine sobre Wayland
categoria: herramienta stream
fecha: '2026'
estado: en uso
resultado: v0.1.0 · publicado en Flathub
resumen: "El overlay del directo: widgets de webcam, chat y dashboards flotan sobre el escritorio sin colarse en la captura ni bloquear clics, editables al momento con F10."
repo: https://github.com/robotaleh/StreamHUD
image: '/images/streamhud_01.webp'
image_detail: '/images/streamhud_02.webp'
tags:
  - Qt6
  - QML
  - WebEngine
  - Wayland
  - Flatpak
---

## Problema

En el directo, todo lo que rodea a la partida — webcam, chat, dashboards — debe verse sin colarse en la captura ni robar el foco: una ventana normal de navegador aparece en la escena de OBS, y un overlay flotante encima de todo bloquea los clics que deberían llegar a las aplicaciones de debajo.

## Solución

Overlay de escritorio para Linux (Wayland + KDE) hecho con Qt6, QML y WebEngine: una ventana transparente, sin marcos y click-through que flota sobre el escritorio en modo usuario, con un editor completo para colocarlo todo cuando hace falta. Ocho prototipos de investigación (R1–R7) validaron los riesgos antes de construir la aplicación — algunos hallazgos marcaron el diseño, como el always-on-top en Wayland o la falta de exclusión de screencast.

<div class="feature">
  <figure class="feature-media">
    <img src="/images/streamhud_02.webp" alt="Transparencia y click-through: el HUD sobre una ventana normal, modo usuario" />
    <figcaption>Modo usuario — el HUD flota sobre el escritorio sin interferir</figcaption>
  </figure>
  <div class="feature-text">
    <p><strong>Una ventana transparente que no estorba.</strong> En modo usuario los eventos del ratón atraviesan el HUD y llegan a las ventanas de debajo, todo el chrome (header, fondo, marcos) queda oculto y la transparencia se compone con el escritorio KDE. En Wayland, KWin ignora el hint always-on-top de la ventana — el research (R3) lo descartó y el HUD se usa con "Keep Above" activado (Alt+F3). Soporta configuración multimonitor y el consumo es bajo: ~150 MB de RAM por cada vista WebEngine.</p>
  </div>
</div>

<div class="feature feature--rev">
  <figure class="feature-media">
    <img src="/images/streamhud_01.webp" alt="Modo edición del HUD: header con botones, widgets de webcam y chat con marcos" />
    <figcaption>Modo edición (F10) — mover, redimensionar y configurar widgets</figcaption>
  </figure>
  <div class="feature-text">
    <p><strong>Widgets como browser sources, configurables desde el HUD.</strong> Cada widget es una vista WebEngine (browser, chat, markdown, image, video) con URL, zoom, CSS propio, modo de ajuste contain/cover y aspect ratio; las webcams se integran por WebRTC (VDO.Ninja) en 4:5 y el chat con el popout de Twitch, con zoom de 0.25×–3× en pasos del 5%. En modo edición (F10) el header permite mover y redimensionar la ventana, añadir y quitar widgets, ajustar el ancho por fracciones (¼–⅔–¾) y reordenar filas; los perfiles se guardan como JSON en <code>~/.config/streamhud/</code> y se ciclan con F8. Los atajos son globales vía KGlobalAccel.</p>
  </div>
</div>

<div class="feature">
  <figure class="feature-media">
    <img src="/images/streamhud_03.webp" alt="Captura del diálogo de conexión con OBS: botón 'OBS' del header con la bolita de estado, campos de host, puerto y contraseña, y la lista de fuentes a monitorizar" />
    <figcaption>Integración con OBS — diálogo de conexión</figcaption>
  </figure>
  <div class="feature-text">
    <p><strong>OBS que reconoce su propia escena.</strong> Cliente obs-websocket v5.0 con autenticación SHA256 opcional y botón "OBS" en el header con indicador de estado (bolita verde conectado, roja desconectado). Si una fuente monitorizada está visible en la escena activa, el HUD se oculta y se restaura al salir de la escena — el trabajo compensatorio a que Wayland no ofrece un protocolo estándar para excluir ventanas de la captura (hallazgo R4). Ante una desconexión, reintenta cada 10 segundos mientras haya configuración guardada.</p>
  </div>
</div>

<div class="spec">
  <p class="spec-row">
    <span class="spec-kicker">stack</span>
    <span class="spec-text">Qt 6 con QML y WebEngine + KF6GlobalAccel para los atajos globales.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">click-through</span>
    <span class="spec-text">En modo usuario la ventana es transparente a los eventos del ratón; en modo edición recibe entrada y se oculta el HUD automáticamente al salir.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">consumo</span>
    <span class="spec-text">~150 MB de RAM por vista WebEngine, medido en el research (R5): 2 webcams + chat con vistas simultáneas.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">atajos</span>
    <span class="spec-text">F8 perfiles · F9 mostrar/ocultar · F10 modo edición · Ctrl+Q salir.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">perfiles</span>
    <span class="spec-text">JSON en ~/.config/streamhud/profiles/ — se restaura el último perfil activo al iniciar.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">distribución</span>
    <span class="spec-text">Flatpak (Flathub, dev.robotaleh.StreamHUD) + AppImage en GitHub Releases + AUR (streamhud).</span>
  </p>
</div>

<figure class="media">
  <img src="/images/streamhud_04.webp" alt="Captura del gestor de perfiles abierto desde el header: lista de perfiles con crear, renombrar y eliminar" />
  <figcaption class="media-cap">Gestor de perfiles — crear, renombrar y eliminar layouts</figcaption>
</figure>

## Resultado

- Fases 0–12 completadas del 30 de julio al 3 de agosto de 2026: investigación (R1–R7), core del HUD, modo edición, widgets, persistencia, OBS, publicación y layout multi-fila.
- Publicada como v0.1.0 en Flathub, GitHub Releases (AppImage) y AUR, con licencia PolyForm Noncommercial.
- En uso en el directo: el chat y los widgets del canal corren sobre este overlay, fuera de la escena de OBS.