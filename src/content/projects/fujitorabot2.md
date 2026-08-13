---
title: FujitoraBot2
subtitle: Siguelíneas de competición — 24 sensores IR multiplexados, motores brushless y control a 1000 Hz
categoria: line follower
fecha: 2023 — 2025
estado: en competición
resultado: 4,5 m/s · control 1000 Hz · 24 sensores
resumen: "Un siguelíneas de competición que lee la pista entera con 24 sensores multiplexados y cierra el control a 1000 Hz para correr hasta 4,5 m/s con motores brushless de drone."
destacado: true
orden: 1
repo: https://github.com/OPRobots/FujitoraBot2
image: '/images/fujitorabot2_01.webp'
tags:
  - STM32F405
  - LibOpenCM3
  - C11
  - brushless BLHeli
  - multiplexado
---

## Objetivo

Seguir una línea negra a 4,5 m/s obliga a resolver tres retos en la misma pasada: leer la pista con suficiente resolución espacial para anticipar las curvas, corregir la orientación con datos inerciales y mantener la tracción y el apoyo del tren trasero sin depender de hardware de competición de precio desorbitado.

## Diseño

Segunda versión de FujitoraBot tras cinco años del original: más rápida, con 24 sensores de línea, giroscopio y diseño más modular. Todo el software — sensores, control y telemetría — corre en un único microcontrolador a 168 MHz sin capa de abstracción.

<div class="feature">
  <figure class="feature-media">
    <img src="/images/fujitorabot2_01.webp" alt="FujitoraBot2 terminado, sobre la pista de siguelíneas" />
    <figcaption>FujitoraBot2 — siguelíneas de alta velocidad</figcaption>
  </figure>
  <div class="feature-text">
    <p><strong>24 sensores IR multiplexados.</strong> La placa frontal <em>sensors_24</em> reparte 24 pares emisor-receptor en 3 multiplexores analógicos 8:1 que comparten un único camino de lectura: bastan tres pines de selección y tres canales ADC del STM32 para muestrear la pista entera. Un barrido DMA circular lee los 24 sensores a ~1 kHz por sensor, y la posición de la línea se estima por media ponderada normalizada a [−1000, +1000], con una ventana de 4 sensores (filtro BiggerFilter) que ignora el ruido de sensores lejanos en curvas cerradas. La pérdida de pista durante más de 150 ms dispara la parada de emergencia.</p>
  </div>
</div>

<div class="feature feature--rev">
  <figure class="feature-media">
    <img src="/images/fujitorabot2_02.webp" alt="FujitoraBot2 visto desde atrás, con los motores brushless y el ventilador de succión" />
    <figcaption>Tracción brushless y ventilador de succión</figcaption>
  </figure>
  <div class="feature-text">
    <p><strong>Tracción con motores de drone.</strong> Dos motores DC brushless con ESC BLHeli gobernados por el protocolo OneShot125 (pulsos de 125–250 µs a 4 kHz), el mismo esquema que usan los drones FPV. Una zona muerta en el pulso neutro evita el cogging del motor a bajas revoluciones, y el ventilador de succión — con rampa de aceleración propia por perfil — mantiene el apoyo del tren trasero a alta velocidad.</p>
  </div>
</div>

<div class="spec">
  <p class="spec-row">
    <span class="spec-kicker">control</span>
    <span class="spec-text">PID en cascada a 1000 Hz: velocidad lineal + corrección angular (giro + sensores).</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">velocidad</span>
    <span class="spec-text">6 perfiles cinemáticos de 2000 a 4500 mm/s, con rampas de aceleración y frenada propias.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">odometría</span>
    <span class="spec-text">Encoders magnéticos en cuadratura + MPU-6500 (SPI, ±2000 dps, DLPF 250 Hz): posición X/Y/θ.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">firmware</span>
    <span class="spec-text">STM32F405RGT6 @ 168 MHz con LibOpenCM3 en C11 — bare-metal, sin Arduino.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">telemetría</span>
    <span class="spec-text">MacroArray: 30 000 registros por carrera en RAM extraíbles por USART para el ajuste fino.</span>
  </p>
  <p class="spec-row">
    <span class="spec-kicker">batería</span>
    <span class="spec-text">LiPo 2S/3S con detección automática por rango de tensión.</span>
  </p>
</div>

## Resultado

- Lectura de 24 puntos de pista a ~1 kHz por sensor con solo 3 canales ADC: el multiplexado elimina la placa sensora multicanal.
- Lazo de control cerrado a 1000 Hz con perfiles de hasta 4500 mm/s (200 ms de 0 a velocidad objetivo en el perfil FAST).
- Odometría X/Y/θ por fusión de encoders y giroscopio, y telemetría de 30 000 registros por carrera para depurar cada vuelta.
- En competición: el palmarés se completará con los resultados oficiales de la temporada en curso.

Documentación técnica completa (hardware, sensores, movimiento, control PID, cinemática y problemas conocidos) en [docs.oprobots.org/robots/FujitoraBot2](https://docs.oprobots.org/robots/FujitoraBot2).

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
    <tr><td>Mock — Liga Nacional de Siguelíneas</td><td>2026</td><td class="puesto">1º</td></tr>
    <tr><td>Mock — Campeonato de España de Siguelíneas</td><td>2025</td><td class="puesto">2º</td></tr>
    <tr><td>Mock — Robotic Arena, Polonia</td><td>2024</td><td class="puesto">3º</td></tr>
  </tbody>
</table>