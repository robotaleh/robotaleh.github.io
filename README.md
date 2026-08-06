# robotaleh.dev

Portfolio personal de robotaleh — desarrollador backend, director de software en OPRobots y streamer del canal de robótica de competición.

## Stack

- Astro (plantilla `minimal`, sin themes ni starters).
- CSS propio con variables CSS; sin frameworks ni librerías de componentes.
- Sin JS de cliente salvo necesidad puntual (sitio estático).
- Contenido en Content Collections: `src/content/projects/*.md` y `src/content/logros/*.json`.

## Comandos

| Comando | Acción |
| --- | --- |
| `npm run dev` | Servidor local |
| `npm run check` | Typecheck (astro check) |
| `npm run build` | Build estático a `dist/` |
| `npm run preview` | Previsualizar el build |

## Estructura

```text
src/
├── components/   # Header, Footer, ProjectCard, ResultsTable, ...
├── content/
│   ├── projects/ # un .md por proyecto (frontmatter + problema/solución/resultado)
│   └── logros/   # un .json por logro
├── layouts/      # Base.astro
├── pages/        # index, proyectos, logros, stream, acerca
└── styles/       # global.css (sistema de diseño)
public/           # CNAME, favicon, imágenes (ver public/images/README.md)
```

## Convenciones

- Idioma: español.
- Proyectos con `mock: true` son contenido de ejemplo para desarrollar el apartado visual (se muestran con etiqueta MOCK); sustituir antes de publicar.
- Vídeos: nunca subir al repo; embeber VODs/clips de YouTube o Twitch.
- Imágenes optimizadas en `public/images/` (WebP/AVIF, < 200 KB).
- Logros/proyectos con fechas y puestos concretos, sin vaguedades.

## Deploy

Push a `main` → GitHub Actions (`withastro/action`) publica en GitHub Pages con el dominio custom `robotaleh.dev` (el archivo `public/CNAME` lo conserva entre deploys).

## Reglas de diseño

El sitio no debe parecer hecho con IA o con template: estética editorial/técnica (acentos monospace, datos reales), sin heroes genéricos, gradientes, glassmorphism ni badges de tecnologías.
