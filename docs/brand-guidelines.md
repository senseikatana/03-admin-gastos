# Brand Guidelines — Control de Gastos

Fuente de verdad de la identidad visual. Las rampas de color viven en
`src/assets/styles/chore/_palette.scss` (generadas), los tokens semánticos en
`chore/_variables.scss` y sus equivalentes en tiempo de ejecución como custom
properties en `chore/_root.scss`.

## Convención de unidades

`html { font-size: 10px }` → **1rem = 10px**. Todo el sistema usa `rem`, nunca
`px` (salvo el tamaño intrínseco del logo en el HTML).

| Equivalente | rem   |
| ----------- | ----- |
| 4px         | 0.4rem |
| 8px         | 0.8rem |
| 16px        | 1.6rem |
| 24px        | 2.4rem |
| 32px        | 3.2rem |
| 48px        | 4.8rem |
| 125px       | 12.5rem |

Los breakpoints se expresan en `em` porque en media queries `1em` equivale a
16px (el tamaño de fuente inicial, no el de la raíz): `30em` = 480px,
`48em` = 768px, `64em` = 1024px, `80em` = 1280px.

Las alturas de pantalla usan siempre `dvh` (`100dvh`), sin fallback `vh`: así
responden a la barra de direcciones en móviles.

## Rampas de color (50 → 900)

El branding parte de los colores oficiales de **Vue**: verde `#42b883`
(primary) y azul marino `#35495e` (secondary). El resto de rampas son
funcionales.

| Rampa      | Base     | Uso                                  |
| ---------- | -------- | ------------------------------------ |
| `primary`  | `#42b883` | Verde Vue — marca, enlaces, acentos  |
| `secondary`| `#35495e` | Azul marino Vue — texto, encabezados |
| `neutral`  | `#3f4b5a` | Gris azulado — superficies neutras   |
| `success`  | `#22c55e` | Confirmaciones, ingresos             |
| `danger`   | `#ef4444` | Errores, eliminación de gastos       |
| `warning`  | `#f59e0b` | Alertas                               |
| `info`     | `#3b82f6` | Información secundaria               |

Cada shade se genera variando luminosidad y croma en espacio **oklch**
(perceptual, el mismo criterio que Tailwind) alrededor del color base:

```sh
bun run palette:gen   # regenera chore/_palette.scss
```

### Notaciones

Cada shade guarda tres formas del mismo color:

| Notación | Uso                                                     |
| -------- | ------------------------------------------------------- |
| `hex`    | Operaciones de color Sass; fuente de verdad de Tailwind |
| `oklch`  | Notación moderna (preferida en navegadores compatibles)  |
| `hsla`   | Respaldo universal                                       |

En `:root` (`chore/_root.scss`) cada shade se declara **dos veces**:

```css
:root {
  --color-primary-500: hsla(153.1, 47.2%, 49%, 1); /* respaldo */
}

@supports (color: oklch(0 0 0)) {
  :root {
    --color-primary-500: oklch(70.25% 0.132 160.37); /* moderno */
  }
}
```

No se puede confiar en la cascada simple (`--x: oklch(...)` seguido de
`--x: hsla(...)`): en una custom property el valor `oklch(...)` se guarda como
texto aunque el navegador no lo entienda, y al sustituirlo quedaría un token
inválido en lugar del color de respaldo.

> Lightning CSS (integrado en Tailwind y Vite) colapsa `hsla()` a hex. Para que
> la notación llegue al bundle sin reescribirse, `postcss.config.mjs` usa
> `optimize: false` y `vite.config.ts` minifica el CSS con esbuild
> (`build.cssMinify: 'esbuild'`), que no toca las funciones de color.

### Tokens semánticos

Apuntan al shade 500 de cada rampa:

| Token             | Custom property        | Valor      |
| ----------------- | ---------------------- | ---------- |
| `color-primary`   | `--color-primary`      | `#42b883`  |
| `color-secondary` | `--color-secondary`    | `#35495e`  |
| `color-neutral`   | `--color-neutral`      | `#3f4b5a`  |
| `color-success`   | `--color-success`      | `#22c55e`  |
| `color-danger`    | `--color-danger`       | `#ef4444`  |
| `color-warning`   | `--color-warning`      | `#f59e0b`  |
| `color-info`      | `--color-info`         | `#3b82f6`  |

Y neutros de interfaz:

| Token                | Valor     | Uso                                            |
| -------------------- | --------- | ---------------------------------------------- |
| `color-focus`        | `#1a73e8` | Anillo de foco visible                          |
| `color-text`         | `#35495e` | Texto principal                                 |
| `color-text-muted`   | `#6c757d` | Texto secundario                                |
| `color-text-inverse` | `#ffffff` | Texto sobre superficies oscuras                 |
| `color-surface`      | `#ffffff` | Fondo de página (oscuro: `#181818`)             |
| `color-surface-soft` | `#f8f8f8` | Tarjetas y zonas suaves                         |
| `color-surface-mute` | `#f2f2f2` | Zonas apagadas                                  |
| `color-border`       | `#dee2e6` | Bordes de tarjetas y separadores                |

Modo oscuro vía `prefers-color-scheme`: las superficies y los textos se
redefinen en `chore/_root.scss`, manteniendo la misma jerarquía de marca. Los
enlaces pasan a `--color-primary-300` para conservar el contraste.

## Clases, ids y tokens disponibles

El SCSS se compila **just in time**: al bundle solo llegan las reglas cuyas
clases/ids aparecen en los `.vue`/`.html`. El inventario completo está en:

```sh
bun run styles:list           # clases, ids, tags y custom properties
bun run styles:list -- --used # solo los que están en uso
bun run styles:list -- --json # salida JSON
```

Cada clase indica el fichero SCSS donde se define. El CSS compilado sin
comprimir (para leerlo entero) se genera con:

```sh
bun run styles:css            # dist/css/main.expanded.css
```

La versión ofuscada/minificada es la de producción (`bun run build`).

Convenciones:

- Clases de bloque en BEM: `.site-header`, `.site-header__logo`.
- Modificadores: `.btn--link`.
- Utilidades transversales: `.skip-link`, `.visually-hidden`, `.text-brand`,
  `.text-muted`, `.text-inverse`.
- Los ids se reservan para puntos de anclaje de la página (`#main-content`).

## Tipografía

- **Familia**: Lato (`400`, `500`, `700`), cargada desde Google Fonts con
  `display=swap`.
- **Escala**: `xs 1.2rem` · `sm 1.4rem` · `base 1.5rem` · `lg 1.92rem` ·
  `xl 2.4rem` · `2xl 4.16rem`.
- **Interlineado**: `1.6` para cuerpo, `1.25` para encabezados.
- Los encabezados usan `text-wrap: balance`; el cuerpo, `text-wrap: pretty`.

## Espaciado y radios

Escala de espaciado en `0.4 / 0.8 / 1.6 / 2.4 / 3.2 / 4.8 rem`
(`$spacing-xs` … `$spacing-2xl`). Radios: `0.4rem` (`sm`), `0.8rem` (`md`),
`1.6rem` (`lg`), `999.9rem` (`full`). Bordes: `0.1rem` (`$border-width`).

## Grid

Sistema de rejilla basado en el curso de Grid CSS de jonmircha.com. Los tokens
viven en `chore/_variables.scss` y sus equivalentes en tiempo de ejecución en
`chore/_root.scss`.

### Tokens

| Token               | Valor  | Uso                                       |
| ------------------- | ------ | ----------------------------------------- |
| `--grid-gap-xs`     | 0.4rem | Separación mínima entre pistas            |
| `--grid-gap-sm`     | 0.8rem | Separación pequeña                        |
| `--grid-gap-md`     | 1.6rem | Separación por defecto                    |
| `--grid-gap-lg`     | 2.4rem | Separación amplia                         |
| `--grid-gap-xl`     | 3.2rem | Separación máxima                         |
| `--grid-min-card`   | 16rem  | Ancho mínimo de una tarjeta en rejilla    |
| `--grid-min-field`  | 24rem  | Ancho mínimo de un campo de formulario    |
| `--grid-min-sidebar`| 20rem  | Ancho mínimo de una barra lateral         |

### Clases

| Clase                | Qué hace                                                     |
| -------------------- | ------------------------------------------------------------ |
| `.grid-layout`       | Convierte el elemento en contenedor grid                      |
| `.grid-layout--inline` | Contenedor grid en línea                                   |
| `.grid-track--card`  | Columnas fluidas (`auto-fit`) con mínimo de tarjeta           |
| `.grid-track--fill`  | Igual que `--card` pero conserva columnas vacías (`auto-fill`)|
| `.grid-track--field` | Columnas fluidas con mínimo de campo                         |
| `.grid-track--sidebar`| Columnas fluidas con mínimo de barra lateral                |
| `.grid-track--split` | Barra lateral + contenido (`minmax(0, 1fr)`)                |
| `.grid-gap--*`       | Separación entre pistas                                      |
| `.grid-flow--*`      | `row`, `column` o `dense`                                    |
| `.grid-item--full`   | El ítem ocupa toda la fila (`1 / -1`)                         |
| `.grid-item--*`      | Alineación del ítem dentro de su celda                       |
| `.grid-overlay`      | Superpone a los hijos en la misma celda                      |
| `.grid-subgrid`      | El hijo hereda las pistas del grid padre                     |

### Mixins

En `chore/_mixins.scss`: `grid-container`, `grid-template`, `grid-repeat`,
`grid-auto-fit`, `grid-auto-fill`, `grid-area`, `grid-areas`, `grid-overlay`,
`grid-subgrid`, `grid-items`, `grid-content` y `grid-flow`.

```scss
.pagina {
  @include grid-areas('cabecera cabecera', 'lateral principal', 'pie pie');
}
```

## Uso

- El logo (`src/assets/logo.svg`) declara `width`/`height` en el HTML para
  evitar CLS y se dimensiona en `rem` desde CSS.
- Los estados de foco usan siempre `:focus-visible` con anillo de `0.2rem` y
  `outline-offset: 0.2rem`.
- Las transiciones enumeran propiedades explícitas (nunca `transition: all`) y
  se desactivan bajo `prefers-reduced-motion: reduce`.
- Tailwind expone los tokens de marca como utilidades (`bg-primary-500`,
  `text-muted`, `rounded-md`) mediante `@theme` en `chore/_theme.scss`, con la
  escala de Tailwind reescalada a la raíz de 10px.
