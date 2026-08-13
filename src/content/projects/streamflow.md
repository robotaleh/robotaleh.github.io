---
title: StreamFlow
subtitle: Del directo al contenido — VODs archivados y clips con IA, revisados desde Telegram
categoria: herramienta stream
fecha: '2026'
estado: en uso
resultado: v1.3.1 — del directo al contenido
resumen: "De cada directo sale contenido: el VOD se archiva con descripción generada por IA, un LLM local propone los mejores momentos y, con revisión desde el panel web, se publican en Shorts y TikTok."
repo: https://github.com/robotaleh/StreamFlow
image: '/images/streamflow_01.webp'
image_detail: '/images/streamflow_04.webp'
tags:
  - FastAPI
  - React
  - FFmpeg
  - Whisper
  - yt-dlp
  - Docker
---

## Problema

Un directo de horas deja un VOD que Twitch elimina a los pocos días, y lo mejor de la grabación se pierde dentro de esa masa de vídeo: buscarlo, cortarlo, subtitularlo y publicarlo cuesta más tiempo que el propio directo. El resultado es que el material se archiva tarde, mal o nunca.

## Solución

StreamFlow es una plataforma de automatización del contenido que corre sobre infraestructura propia: un servidor 24/7 orquesta el pipeline con SQLite (WAL) como única fuente de estado, una Mac M4 Pro ejecuta la IA por LAN (Whisper + Qwen 3 35B vía LM Studio) y el PC de gaming queda fuera de la automatización — solo se usa para editar. Seis etapas independientes forman el flujo: detectar, descargar, archivar, analizar, cortar y publicar.

<div class="feature">
  <figure class="feature-media">
    <img src="/images/streamflow_01.webp" alt="Vista de detalle de un VOD: metadatos, transcripción y estado de las etapas del pipeline" />
    <figcaption>Un VOD detectado y procesado — cada etapa deja su estado en SQLite</figcaption>
  </figure>
  <div class="feature-text">
    <p><strong>Se acaba el directo y todo sigue solo.</strong> El webhook de EventSub por <code>stream.offline</code> dispara la detección del VOD; el worker de descarga lo baja con yt-dlp y el de archivo lo sube a YouTube en privado con una descripción generada por IA, con publicación programada al día siguiente a las 14:00. Los workers nunca se hablan entre sí: se comunican solo cambiando el estado de la fila en la base de datos, y la API FastAPI (con auth OAuth 2.0 para Twitch y YouTube) expone todo el flujo.</p>
  </div>
</div>

<div class="feature feature--rev">
  <figure class="feature-media">
    <img src="/images/streamflow_05.webp" alt="Captura de la vista del transcript del VOD con los momentos candidatos resaltados y el resumen generado por la IA (Qwen 3 35B)" />
    <figcaption>La IA local elige los momentos — sin coste por API</figcaption>
  </figure>
  <div class="feature-text">
    <p><strong>La IA local elige los momentos.</strong> El audio se transcribe con Whisper y el transcript se pasa a Qwen 3 35B (OpenAI-compatible, en la Mac M4 Pro por LAN) con tres prompts dedicados: encontrar candidatos, elegir los mejores y generar la descripción. Si la Mac no está disponible el pipeline reintenta con calma y el archivo del VOD continúa sin depender de ella.</p>
  </div>
</div>

<div class="feature">
  <figure class="feature-media">
    <img src="/images/streamflow_02.webp" alt="Primera fase de edición del clip: ajustador de inicio-fin sobre la línea de tiempo con preview" />
    <figcaption>Recorte del candidato — ajustador start-end con preview en vivo</figcaption>
  </figure>
  <div class="feature-text">
    <p><strong>Corte y revisión del clip.</strong> FFmpeg corta cada candidato elegido y Telegram avisa de cada hito: stream finalizado, VOD detectado, clip listo. La revisión humana ocurre en el bot o en el panel web: se recorta (ajustador start-end con preview), se descarga el MP4, se edita en DaVinci Resolve y se marca en StreamFlow para que lleve el seguimiento de publicación.</p>
  </div>
</div>

<div class="feature feature--rev">
  <figure class="feature-media">
    <img src="/images/streamflow_03.webp" alt="Selección de composición: el clip horizontal mapeado a un canvas vertical con slots" />
    <figcaption>Composición vertical — del clip horizontal al formato Short</figcaption>
  </figure>
  <div class="feature-text">
    <p><strong>Composición vertical con Layout Composer.</strong> El clip horizontal se transforma a vertical definiendo regiones de recorte sobre el vídeo original y mapeándolas a slots de un canvas vertical (con variantes, overlay PNG y marcos): FFmpeg compone con <code>filter_complex</code> (crop → scale → overlay → frame) hasta generar el MP4 vertical final, y los subtítulos llegan del transcript autocorregido. Detrás hay 25+ endpoints REST y 7 tablas nuevas de base de datos.</p>
  </div>
</div>

<div class="feature">
  <figure class="feature-media">
    <img src="/images/streamflow_04.webp" alt="Clip finalizado con título, descripción, hashtags y subtítulos, publicado a YouTube y TikTok" />
    <figcaption>El clip terminado — publicado a YouTube y TikTok</figcaption>
  </figure>
  <div class="feature-text">
    <p><strong>Publicar sin salir del flujo.</strong> El clip vertical llega al diálogo de publicación con título, descripción, hashtags y subtítulos ya rellenados. Se publica a YouTube Shorts (subida reanudable, visibilidad y programación) y a TikTok mediante Playwright — sin API ni OAuth de terceros, con las cookies cifradas y validación de sesión. Desde v1.3.1 toda la publicación es asíncrona: programación con selector de fecha/hora, cancelación y reintento, y seguimiento de errores por Telegram.</p>
  </div>
</div>

<div class="spec">
  <p class="spec-row">
    <span class="spec-kicker">stack</span>
    <span class="spec-text">FastAPI + SQLModel/Pydantic v2 + React/Tailwind, SQLite en modo WAL, Docker Compose.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">IA</span>
    <span class="spec-text">Whisper + Qwen 3 35B en la Mac M4 Pro por LAN vía LM Studio (OpenAI-compatible): sin costes por API.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">automatización</span>
    <span class="spec-text">EventSub stream.offline → VOD detectado → descarga y archivo; workers que solo se comunican por estado en SQLite.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">salidas</span>
    <span class="spec-text">YouTube (VOD privado + Shorts) y TikTok con publicación programada, cancelación y reintento (v1.3.1).</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">revisión</span>
    <span class="spec-text">Bot de Telegram + dashboard web con edición de recorte y seguimiento del estado por clip.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">datos</span>
    <span class="spec-text">VODs de 15–40 GB cada uno sobre RAID1 de 916 GB, con migraciones de esquema vía Alembic.</span>
  </p>
</div>

<figure class="media">
  <img src="/images/streamflow_06.webp" alt="Captura del editor visual del Layout Composer: regiones de recorte sobre el vídeo original, canvas vertical con slots y overlay PNG con preview" />
  <figcaption class="media-cap">Layout Composer — editor visual de composiciones</figcaption>
</figure>

<figure class="media">
  <img src="/images/streamflow_07.webp" alt="Captura del chat de Telegram: notificaciones del pipeline y clip listo para revisar o descargar" />
  <figcaption class="media-cap">El pipeline informa — revisión sin abrir el navegador</figcaption>
</figure>

## Resultado

- v1.3.1 en producción propia: del evento de fin de directo al Short publicado, con el tramo automático sin intervención.
- Cada directo queda archivado en YouTube en privado con descripción y programación generadas por IA (publicación al día siguiente, 14:00).
- Composición vertical propia (regiones → canvas → slots con overlays) con 25+ endpoints REST y 7 tablas nuevas.
- Publicación a YouTube Shorts y TikTok desde el flujo, asíncrona y programable desde v1.3.1.
- Roadmap abierto hasta v3.0: Reels, Kick, auto-publicación y versión open source.