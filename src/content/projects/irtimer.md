---
title: 'IRTimer: Maze & Line StopWatch'
subtitle: Cronómetro de micromouse y siguelíneas con interfaz web para OBS
categoria: herramienta stream
fecha: '2025'
estado: en uso
resultado: una PCB · dos modos · cronos en directo
resumen: "Una única PCB con dos modos — cronómetro de siguelíneas y sensor de pared de laberinto — que lleva los cronos en directo a la web y a OBS."
destacado: true
orden: 3
repo: https://github.com/OPRobots/IRTimer
image: '/images/irtimer_01.webp'
tags:
  - ESP32-C3
  - PlatformIO
  - C++17
  - KiCad
  - OBS
---

## Problema

Cronometrar carreras de micromouse y siguelíneas con precisión y mostrarlo en directo, sin depender de hardware de cronometraje profesional. En micromouse, además, las paredes de salida y meta deben avisar al cronómetro para que los tiempos se tomen de forma sincronizada.

## Solución

Una única PCB de 6 capas que cambia de función según el firmware que se le cargue: dos modos, un mismo hardware.

<div class="feature">
  <figure class="feature-media">
    <img src="/images/irtimer_02.webp" alt="IRTimer en modo Main sobre la línea del circuito" />
    <figcaption>Modo Main — cronómetro de siguelíneas junto al circuito</figcaption>
  </figure>
  <div class="feature-text">
    <p><strong>Modo Main — cronómetro de siguelíneas.</strong> Situado cerca de la línea del circuito, detecta el paso de los robots con un sensor infrarrojo en la parte posterior. Monta un servidor web (WiFi + SSE) que muestra los cronos en tiempo real y se integra como overlay en OBS Studio, y recibe los comandos de START y STOP de los módulos Aux vía ESP-NOW. Incluye pantalla TFT ST7789 (135×240), mando a distancia por infrarrojos RC5 y dos LEDs WS2812B.</p>
  </div>
</div>

<div class="feature feature--rev">
  <figure class="feature-media">
    <img src="/images/irtimer_03.webp" alt="IRTimer en modo Aux como pared del laberinto" />
    <figcaption>Modo Aux — sensor de pared en el laberinto</figcaption>
  </figure>
  <div class="feature-text">
    <p><strong>Modo Aux — pared del laberinto.</strong> Sin pantalla ni botones: el sensor va embebido en el propio poste para interferir lo mínimo con las lecturas del robot. Las paredes comunican START y STOP al modo Main por ESP-NOW, y se rearman tras varios segundos de detección continua para no contar una nueva vuelta si el robot regresa a la casilla de salida durante el reconocimiento.</p>
  </div>
</div>

<div class="feature">
  <figure class="feature-media">
    <img src="/images/irtimer_04.webp" alt="PCB de IRTimer: 6 capas y menos de 50×50 mm" />
    <figcaption>PCB de 6 capas — la primera de OPRobots con más de dos</figcaption>
  </figure>
  <div class="feature-text">
    <p><strong>PCB y carcasa.</strong> Menos de 50×50 mm en 6 capas — la primera PCB de OPRobots con más de dos. Carga por el USB-C del propio ESP32-C3, lector de batería y LEDs RGB orientables según el modo.</p>
  </div>
</div>

<div class="feature feature--rev">
  <figure class="feature-media">
    <img src="/images/irtimer_05.webp" alt="Render 3D de la carcasa impresa de IRTimer" />
    <figcaption>Carcasa diseñada en Onshape, STL publicados en el repositorio</figcaption>
  </figure>
  <div class="feature-text">
    <p><strong>Carcasa impresa en 3D</strong> diseñada en Onshape, con los STL publicados en el repositorio. El cronómetro se integra además con <a href="https://github.com/OPRobots/IRStart">IRStart</a>, el sistema de inicio de robots del equipo, para parar y reiniciar el cronómetro a distancia.</p>
  </div>
</div>

## Resultado

- Mínimo de 200 ms entre cronos, suficiente para separar pasos de robots en competición.
- Overlay web en tiempo real (SSE) integrable en OBS Studio para el directo.
- Un mismo hardware para dos disciplinas: flashear el firmware cambia el dispositivo de modo.
- En uso en los directos y en las competiciones del equipo.

Documentación técnica completa (hardware, arquitectura, comunicaciones, sensores, menú, debug, batería y problemas conocidos) en [docs.oprobots.org/modules/IRTimer](https://docs.oprobots.org/modules/IRTimer).
