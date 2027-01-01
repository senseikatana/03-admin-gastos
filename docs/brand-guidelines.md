# Brand Guidelines — Control de Gastos

Fuente de verdad de la identidad visual. Los tokens viven en
`src/assets/styles/chore/_variables.scss` y se reflejan como custom properties
en `src/assets/styles/chore/_root.scss`.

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

Las alturas de pantalla usan `dvh` (`100dvh`) con fallback `100vh`, para que
respondan a la barra de direcciones en móviles.

## Paleta

| Token                | Valor     | Uso                                            |
| -------------------- | --------- | ---------------------------------------------- |
| `color-primary`      | `#2c3e50` | Encabezados, texto principal, marca            |
| `color-primary-dark` | `#1a252f` | Estados activos / superficies oscuras           |
| `color-secondary`    | `#34495e` | Acentos secundarios                             |
| `color-success`      | `#28a745` | Confirmaciones, ingresos                        |
| `color-danger`       | `#dc3545` | Errores, eliminación de gastos                  |
| `color-warning`      | `#ffc107` | Alertas                                          |
| `color-info`         | `#17a2b8` | Información secundaria                          |
| `color-link`         | `#00b981` | Enlaces y elementos de marca                    |
| `color-focus`        | `#1a73e8` | Anillo de foco visible                          |
| `color-surface`      | `#ffffff` | Fondo de página (oscuro: `#181818`)             |
| `color-border`       | `#dee2e6` | Bordes de tarjetas y separadores                |

Modo oscuro vía `prefers-color-scheme`: las superficies y los textos se
redefinen en `chore/_root.scss`, manteniendo la misma jerarquía de marca.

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

## Uso

- El logo (`src/assets/logo.svg`) declara `width`/`height` en el HTML para
  evitar CLS y se dimensiona en `rem` desde CSS.
- Los estados de foco usan siempre `:focus-visible` con anillo de `0.2rem` y
  `outline-offset: 0.2rem`.
- Las transiciones enumeran propiedades explícitas (nunca `transition: all`) y
  se desactivan bajo `prefers-reduced-motion: reduce`.
- Tailwind expone los tokens de marca como utilidades (`bg-primary`,
  `text-muted`, `rounded-md`) mediante `@theme` en `chore/_theme.scss`, con la
  escala de Tailwind reescalada a la raíz de 10px.
