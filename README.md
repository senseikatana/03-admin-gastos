# Administrador de gastos - Udemy con Vue 3 + Vite + Tailwind CSS (Codigo Con Juan Pablo De la torre)

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

This project replaces its workspace TypeScript package with [typescript-native-bridge](https://github.com/johnsoncodehk/typescript-native-bridge). Command-line tools use the bridge automatically. To use it in VS Code after installing dependencies, accept the prompt to use the workspace TypeScript version. If the prompt does not appear, run **TypeScript: Select TypeScript Version** and choose **Use Workspace Version**.

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
bun install
```

### Compile and Hot-Reload for Development

```sh
bun dev
```

### Type-Check, Compile and Minify for Production

```sh
bun run build
```

### Build y salida

`bun run build` limpia y regenera `dist/` en cada ejecución:

```sh
bun run build        # rimraf (borra dist/ y la caché de Vite) + type-check + vite build
bun run build-only   # solo vite build (sin limpiar ni type-check)
bun run preview      # sirve dist/ (usa --bypass-lock si ya hay un preview vivo)
```

Todo lo generado vive en `dist/`; el código del tooling vive en `scripts/`.

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
bun test:unit
```

### Run End-to-End Tests with [Playwright](https://playwright.dev)

```sh
# Install browsers for the first run
npx playwright install

# When testing on CI, must build the project first
bun run build

# Runs the end-to-end tests
bun test:e2e
# Runs the tests only on Chromium
bun test:e2e --project=chromium
# Runs the tests of a specific file
bun test:e2e tests/example.spec.ts
# Runs the tests in debug mode
bun test:e2e --debug
```

### Lint with [ESLint](https://eslint.org/)

```sh
bun lint
```

## Estructura de la aplicación

```text
src/
├── App.vue                # shell: skip link, cabecera, navegación, pie
├── views/
│   ├── HomeView.vue       # portada del proyecto
│   └── AboutView.vue      # sobre el proyecto
├── components/home/
│   ├── AppPreview.vue     # maqueta interactiva de la app (héroe)
│   └── BudgetPlanner.vue  # planificador de presupuesto
├── composables/
│   └── useMoney.ts        # formato monetario con Intl.NumberFormat
└── assets/styles/         # hoja de estilos principal (ver más abajo)
```

## Imports y barrels

Las rutas relativas (`../../composables/useMoney`) son frágiles: al mover un
archivo hay que actualizar cada import. El proyecto usa alias gestionados:

| Alias | Apunta a          | Uso                                       |
| ----- | ----------------- | ----------------------------------------- |
| `@/*` | `src/*`           | Código de la aplicación                   |
| `~/*` | raíz del proyecto | Tipos compartidos (`~/@types/money`)      |

`paths.config.mjs` es la **única fuente de verdad**: `vite.config.ts` lo
consume como `resolve.alias` y `bun run paths:gen` replica los alias en
`compilerOptions.paths` de `tsconfig.app.json` (TypeScript, Volar y el editor).

```sh
bun run paths:gen      # sincroniza tsconfig.app.json con paths.config.mjs
bun run barrels:gen    # regenera los index.ts (barrels) de src/
```

Los barrels (`src/composables/index.ts`, `src/components/index.ts`…) reexportan
el contenido de cada carpeta para poder importar desde la raíz del módulo. Los
genera `scripts/barrel.gen.mjs` a partir del contenido real de los archivos,
así que no hay nada que mantener a mano.

Ambos generadores son deterministas y se verifican en el lint
(`lint:paths` y `lint:barrels` fallan si alguien edita a mano un archivo
generado o añade un alias sin sincronizar el `tsconfig`).

## Estilos (SCSS + Tailwind CSS v4)

`src/assets/styles/main.scss` es la hoja principal: se compila a `assets/main.css`
en el build. Todo lo demás son parciales organized por función:

```text
src/assets/styles/
├── main.scss              # punto de entrada (@use de todos los parciales)
├── chore/                 # base transversal
│   ├── _palette.scss      # rampas 50→900 (hex + oklch + hsla) — generado
│   ├── _variables.scss    # tokens de marca (fuente de verdad)
│   ├── _functions.scss    # funciones Sass (rem, px, alpha)
│   ├── _mixins.scss       # mixins (breakpoints, focus ring, surface, grid)
│   ├── _theme.scss        # puente de tokens hacia Tailwind (@theme)
│   └── _root.scss         # custom properties + estilos base de etiquetas
├── layout/                # estructura de página
│   ├── _app.scss          # #app
│   ├── _shell.scss        # cabecera, navegación y pie
│   ├── _header.scss       # .site-header
│   ├── _nav.scss          # .site-nav
│   └── _content.scss      # #main-content
├── components/            # estilos por componente
│   ├── _button.scss
│   ├── _preview.scss      # vista previa de la app (.preview)
│   ├── _planner.scss      # planificador de presupuesto (.planner)
│   ├── _greetings.scss
│   └── _welcome-item.scss
├── pages/                 # estilos por página
│   └── _home.scss         # portada (.home)
└── utilities/             # utilidades transversales
    ├── _accessibility.scss # .skip-link, .visually-hidden
    ├── _typography.scss    # .text-brand, .text-muted, .text-inverse
    └── _grid.scss          # .grid-layout, .grid-track--*, .grid-gap--*

scripts/scss-jit/            # motor JIT del SCSS (podado por contenido)
├── plugin.mjs              # plugin de PostCSS que poda las reglas sin uso
├── prune.mjs               # poda del AST de PostCSS
├── scan.mjs                # escaneo del contenido (.vue/.html)
├── selectors.mjs           # análisis de selectores (clases, ids, tags)
└── vite.mjs                # invalidación del CSS en desarrollo
```

Reglas:

- Los estilos globales viven en los parciales; los componentes `.vue` no
  llevan `<style>` salvo casos aislados.
- Cada parcial importa lo que necesita con `@use '../chore/variables' as *;`.
- **Unidades relativas**: `html { font-size: 10px }` → 1rem = 10px. Se usa
  `rem` en todo (0.4rem = 4px, 1.6rem = 16px), `dvh` para alturas de pantalla
  y `em` para breakpoints (en media queries 1em = 16px: 30em = 480px,
  64em = 1024px).
- Tailwind se carga primero (`@use 'tailwindcss'`), de modo que las utilidades
  disponibles son `bg-primary-500`, `text-muted`, `rounded-md`, etc.
- La identidad visual (paleta, tipografía, uso) está documentada en
  [`docs/brand-guidelines.md`](docs/brand-guidelines.md).

### Catálogo de estilos (JIT)

El SCSS se compila **just in time**, como Tailwind: al bundle solo llegan las
reglas cuyas clases/ids aparecen en los `.vue`/`.html`. Para saber qué puedes
usar:

```sh
bun run styles:list          # clases, ids, tags y custom properties + origen
bun run styles:list -- --used   # solo lo que se usa
bun run styles:list -- --unused # solo lo que no se usa (el JIT lo elimina)
bun run styles:list -- --json   # salida JSON
```

Y para leer el CSS compilado **sin comprimir** (de arriba abajo):

```sh
bun run styles:css           # escribe dist/css/main.expanded.css
bun run styles:css -- --print
```

El CSS ofuscado/minificado es el de producción: `bun run build`.

Detalles del motor:

- El contenido se lee de `index.html`, `src/**/*.vue` y `src/**/*.html`
  (`DEFAULT_CONTENT` en `scripts/scss-jit/scan.mjs`).
- Una regla se conserva si alguna de sus clases/ids aparece en el contenido;
  las reglas de elemento (`body`, `a`, `*`) se conservan siempre.
- Las capas (`@layer`) no se tocan: ahí vive Tailwind, que ya aplica su JIT.
- La búsqueda es textual (como la de Tailwind): cubre clases estáticas y
  dinámicas; puede sobre-estimar el uso, nunca sub-estimarlo.

### Paleta

Las rampas 50→900 viven en `chore/_palette.scss` y se regeneran con:

```sh
bun run palette:gen
```

El generador (`scripts/palette.gen.mjs`) parte de los colores de marca (verde
`#42b883` y azul marino `#35495e` de Vue) y deriva cada shade en espacio
`oklch` (perceptual), guardando las tres notaciones: `hex` (operaciones Sass
y fuente de verdad para Tailwind), `oklch` (moderna) y `hsla` (respaldo).

En `:root` cada shade se declara dos veces: primero en `hsla()` y, dentro de
`@supports (color: oklch(0 0 0))`, en `oklch()`. Así los navegadores sin
soporte oklch conservan el color. Para que esa notación llegue al bundle sin
reescribirse, `postcss.config.mjs` desactiva la pasada de Lightning CSS de
Tailwind (`optimize: false`) y el minificado CSS lo hace esbuild
(`build.cssMinify: 'esbuild'`), que no colapsa las funciones de color.

En desarrollo, Vite compila el SCSS y recarga el CSS por HMR sin intervención
manual. El plugin `scss-jit:refresh` solo invalida los estilos cuando cambia
un archivo de contenido (`.vue`/`.html`), porque el CSS no los importa y Vite
no puede saber que el resultado del podado ha cambiado.
