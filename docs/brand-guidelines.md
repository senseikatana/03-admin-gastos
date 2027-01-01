# Brand Guidelines — Control de Gastos

Fuente de verdad de la identidad visual. Los tokens viven en
`src/assets/styles/chore/_variables.scss` y se reflejan como custom properties
en `src/assets/styles/chore/_root.scss`.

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
- **Escala**: `xs .75rem` · `sm .875rem` · `base .9375rem` · `lg 1.2rem` ·
  `xl 1.5rem` · `2xl 2.6rem`.
- **Interlineado**: `1.6` para cuerpo, `1.25` para encabezados.
- Los encabezados usan `text-wrap: balance`; el cuerpo, `text-wrap: pretty`.

## Espaciado y radios

Escala de espaciado en `4 / 8 / 16 / 24 / 32 / 48 px` (`$spacing-xs` … `$spacing-2xl`).
Radios: `4px` (`sm`), `8px` (`md`), `16px` (`lg`), `9999px` (`full`).

## Uso

- El logo (`src/assets/logo.svg`) se declara siempre con `width` y `height`
  explícitos para evitar CLS.
- Los estados de foco usan siempre `:focus-visible` con anillo de `2px` y
  `outline-offset: 2px`.
- Las transiciones enumeran propiedades explícitas (nunca `transition: all`) y
  se desactivan bajo `prefers-reduced-motion: reduce`.
- Tailwind expone los tokens de marca como utilidades (`bg-primary`,
  `text-muted`, `rounded-md`) mediante `@theme` en `chore/_theme.scss`.
