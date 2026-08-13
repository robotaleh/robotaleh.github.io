---
title: ZoroBot3
subtitle: Micromouse de competición — succión, encoders magnéticos y giros senoidales
categoria: micromouse
fecha: 2022 — 2026
estado: en competición
resultado: 8 victorias · 0 segundos puestos
resumen: "El micromouse del equipo: 8 victorias consecutivas entre 2023 y 2026 en España, Portugal y Rumanía, sin un solo segundo puesto."
destacado: true
orden: 2
repo: https://github.com/OPRobots/ZoroBot3
docs: https://docs.oprobots.org/robots/ZoroBot3
image: '/images/zorobot3_02.webp'
image_detail: '/images/zorobot3_01.webp'
tags:
  - STM32F405
  - LibOpenCM3
  - coreless
  - floodfill ponderado
  - C
---

## Objetivo

Dominar el laberinto exige saber dónde se está con precisión milimétrica en cada giro: los encoders y el giroscopio deben dar una odometría fiable a máxima velocidad, y el robot tiene que mantener la tracción y la estabilidad en aceleraciones y frenadas violentas, donde un micromouse clásico tiende a levantar el morro y a perder el rumbo.

## Diseño

Tercera versión del primer robot del equipo, con el chasis más depurado hasta la fecha: una placa única de PCB que hace de estructura, succión por ventilador, motores coreless y aún más leds — configurable desde el propio robot con un menú en pantalla.

<div class="feature">
  <figure class="feature-media">
    <img src="/images/zorobot3_02.webp" alt="ZoroBot3 terminado, con las ruedas de goma Kyosho y el chasis de PCB" />
    <figcaption>ZoroBot3 — micromouse rev2</figcaption>
  </figure>
  <div class="feature-text">
    <p><strong>Más par, con succión.</strong> Dos motores coreless 8520 a 7,4 V con gomas Kyosho (8T/40T y corona de encoder impresa en resina) mueven un robot cuyo apoyo viene del aire: un ventilador accionado por mosfets AO3400 pega el chasis de PCB al suelo para acelerar sin levantar el morro. El driver MP6551 conmuta con PWM a 20 kHz, y los rodamientos MR63ZZ/MR52ZZ con imán radial mantienen la alineación.</p>
  </div>
</div>

<div class="feature feature--rev">
  <figure class="feature-media">
    <img src="/images/zorobot3_03.webp" alt="Modelo 3D del chasis de ZoroBot3 mostrando los sensores frontales" />
    <figcaption>Chasis de PCB — estructura impresa en el propio circuito</figcaption>
  </figure>
  <div class="feature-text">
    <p><strong>Sensores a prueba de luz ambiente.</strong> Cuatro emisores IR SFH-4550 con sus receptores ST-1KL3A leen las paredes con una máquina de estados a 16 kHz que enciende y apaga los emisores para restar la luz ambiente de cada medida, además del receptor IR dedicado para el control por mando. Los valores analógicos entran por DMA y se procesan cada 1 ms.</p>
  </div>
</div>

<div class="spec">
  <p class="spec-row">
    <span class="spec-kicker">control</span>
    <span class="spec-text">Lazo de control a 1 kHz con PID de velocidad lineal, velocidad angular, control frontal y control lateral.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">odometría</span>
    <span class="spec-text">Encoders AS5145B de 12 bits en cuadratura por hardware + giroscopio LSM6DSRTR (4000 dps) por SPI.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">giros</span>
    <span class="spec-text">Perfiles de giro con aceleración senoidal: suavidad mecánica y menos deriva en cada 90°.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">navegación</span>
    <span class="spec-text">Floodfill basado en pesos con simulador propio (TimeBased-FloodFill-Simulator), o seguimiento de pared y movimientos hardcodeados.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">firmware</span>
    <span class="spec-text">STM32F405RGT6 @ 168 MHz con LibOpenCM3 en C — bare-metal, sin Arduino.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">batería</span>
    <span class="spec-text">LiPo 2S 260 mAh 35-70C, con regulación CN3903 + LDO.</span>
  </p>
</div>

## Resultado

- 8 primeros puestos en competiciones internacionales, 0 segundos o terceros: pleno de victorias entre 2023 y 2026 en España, Portugal y Rumanía.
- Doblete en el Micromouse Portuguese Contest 2025 (Clásica y Time Trial) y título revalidado en OSHWDem 2024 y 2025.

Documentación técnica completa (hardware, arquitectura de software, sensores, movimiento, floodfill, control y problemas conocidos) en [docs.oprobots.org/robots/ZoroBot3](https://docs.oprobots.org/robots/ZoroBot3).

## Palmarés

<table class="results">
  <thead>
    <tr>
      <th scope="col">Evento</th>
      <th scope="col">Año</th>
      <th scope="col">Puesto</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Micromouse Portuguese Contest · Classic</td><td>2026</td><td class="puesto">1º</td></tr>
    <tr><td>RoboChallenge · Maze</td><td>2025</td><td class="puesto">1º</td></tr>
    <tr><td>OSHWDem · Micromouse Classic</td><td>2025</td><td class="puesto">1º</td></tr>
    <tr><td>Micromouse Portuguese Contest · Classic</td><td>2025</td><td class="puesto">1º</td></tr>
    <tr><td>Micromouse Portuguese Contest · Time Trial</td><td>2025</td><td class="puesto">1º</td></tr>
    <tr><td>RoboChallenge · Maze</td><td>2024</td><td class="puesto">1º</td></tr>
    <tr><td>OSHWDem · Micromouse Classic</td><td>2024</td><td class="puesto">1º</td></tr>
    <tr><td>OSHWDem · Micromouse Wall-Follower</td><td>2023</td><td class="puesto">1º</td></tr>
  </tbody>
</table>

## Vídeos

<div class="video-grid">

<figure class="video">
  <video controls preload="metadata" src="https://github.com/user-attachments/assets/332fd117-6600-4692-b59f-4b1154166f3f"></video>
  <figcaption class="media-cap">OSHWDem 2025 — 1º</figcaption>
</figure>

<figure class="video">
  <video controls preload="metadata" src="https://github.com/user-attachments/assets/cf21e942-3fe0-4065-8892-fa3d181a9791"></video>
  <figcaption class="media-cap">Micromouse Portuguese Contest 2025 — 1º</figcaption>
</figure>

<figure class="video">
  <video controls preload="metadata" src="https://github.com/user-attachments/assets/a8c53e97-a756-4934-9c83-6c93fda1b235"></video>
  <figcaption class="media-cap">RoboChallenge 2024 — 1º</figcaption>
</figure>

<figure class="video">
  <video controls preload="metadata" src="https://github.com/user-attachments/assets/a70629e6-34b6-473f-afb0-14d8290bd128"></video>
  <figcaption class="media-cap">OSHWDem 2024 — 1º</figcaption>
</figure>

</div>