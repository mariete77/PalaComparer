# Planes de movimiento — auditoría escuela Kowalski (mismo método que ayanip-web R12)

Rama: `redesign/motion-audit` · base: `221d455` · 2026-12-19

Criterio: el movimiento tiene que servir para algo (orientar, confirmar, jerarquizar),
ser corto (< 300 ms en lo que se ve a menudo), usar ease-out para entradas y no
repetirse en bucle. Nada de hover "pegado" en táctil, y respuesta al pulsar.

| # | Título | Sev. | Estado |
|---|---|---|---|
| 001 | Tokens `--ease-out` / `--ease-in-out` como única fuente de curvas | MEDIUM | DONE |
| 002 | Hero: el contenido ya no espera al vídeo | HIGH | DONE |
| 003 | Hovers de elevación solo con ratón (`hover: hover` + `pointer: fine`) | MEDIUM | DONE |
| 004 | Respuesta al pulsar: `scale(0.97)` en 160 ms en CTAs, pills y botones | MEDIUM | DONE |
| 005 | Badge de descuento sin rebote ni giro | MEDIUM | DONE |
| 006 | Reveal de ProductCard más corto (0,7 s → 0,45 s, 18 → 12 px) | MEDIUM | DONE |
| 007 | Fuera `transition-all` (propiedades concretas) | LOW | DONE |
| 008 | Drawer móvil con entrada (antes aparecía de golpe) | LOW | DONE |
| 009 | Limpiezas: hover-scale del logo, `<style>` inline del ThemeToggle, transición muerta del halo | LOW | DONE |

## 001 — Tokens
Había 5 curvas a mano (`0.16,1,0.3,1`, `0.34,1.56,0.64,1` con rebote, `ease`…).
Ahora: `@theme { --ease-out: cubic-bezier(0.23,1,0.32,1); --ease-in-out: cubic-bezier(0.77,0,0.175,1) }`
en `globals.css`. Sobrescribe el `ease-out` de Tailwind a propósito. El GSAP de
ProductCard sigue con `power3.out` (equivalente; no merece meter CustomEase).

## 002 — Hero (el más importante)
**Antes:** título, texto y CTAs a `opacity-0` hasta 1,5 s antes del final del vídeo
(5,04 s), y después un fade de 1 s: unos 4,5 s sin H1 visible. Además se volvían a ocultar
cada vez que el hero entraba otra vez en pantalla. Chrome no cuenta un elemento a
opacidad 0 para el LCP → LCP tardío en la página que más entra desde Google/ChatGPT.
**Ahora:** contenido visible desde el primer frame con `.rise` (450 ms, escalonado 0/60/120 ms).
El vídeo es solo fondo (se reproduce al entrar y se pausa al salir, igual que antes).
Se borra la lógica `onEnded`/`timeupdate`/`REVEAL_EARLY_S` de HeroMedia.

## 003 — Hover solo con puntero fino
`.card-split` (−6 px → −4 px), `.card-glow`, `.btn-*`, `.pill`: el `:hover` se quedaba
aplicado tras un tap en móvil. Las utilidades `hover:` de Tailwind v4 ya van envueltas en
`(hover: hover)`, así que solo hacía falta en el CSS propio.

## 004 — Pulsado
`:active { transform: scale(0.97) }` en `.btn-primary` (no tenía), `.btn-lime`, `.btn-outline`
(0.98 → 0.97), `.pill`; `active:scale-95` en el «+» de comparar y en ThemeToggle;
`active:scale-[0.97]` en AddToCompare (CompareBar ya lo hereda de `.btn-primary`).
Ojo Tailwind v4: `scale-*` usa la propiedad CSS `scale`, no `transform`; las transiciones
listan `scale` explícitamente.

## 005 — Badge de descuento
Antes: `scale(0.4) rotate(-8deg)` → `1.12` → `1` con rebote, 500 ms. Se ve en todos los
listados, así que tiene que ser discreto. Ahora: `scale(0.9)` → `1` + opacidad, 220 ms
`--ease-out`, con 150 ms de retraso.

## 006 — Reveal de cards
Antes: 0,7 s por card en cada listado. Ahora: 0,45 s y 12 px. Sigue con `once: true` y
sin animación con reduced-motion.

## 007 — `transition-all`
Lo había en 9 sitios (y además animaba propiedades de layout). Cambiado a `transition-colors`
o `transition-[…]` con las propiedades concretas. La barra de progreso del finder
sigue animando `width` (es su función), con 300 ms ease-out.

## 008 — Drawer móvil
Sustituido al mergear `main`: ya traía entrada **y salida** del drawer (`drawer-panel-in/out`,
estado `closing`), mejor que la mía, que solo animaba la entrada. Me quedo con la de `main` y paso su entrada
a `var(--ease-out)`.

## 009 — Limpiezas
- Logo del nav: fuera `hover:scale-[1.03]`; está siempre a la vista, así que el hover era ruido.
- ThemeToggle: el `@keyframes` iba en un `<style>` dentro del botón (se inyectaba en cada
  render). Ahora está en `globals.css` como `.theme-swap` (200 ms, desde `0.8`/−30°, antes `0.6`/−40°).
- PlayerOfTheDay: el halo tenía `transition-opacity duration-500` sin ningún cambio de
  opacidad (el comentario hablaba de un hover que no existía).

## Fuera de alcance (decidido)
- Marquee de tiendas: bucle infinito, pero es contenido (logos), ya se pausa con hover y
  respeta reduced-motion. Se queda.
- Puntos del Blossom Carousel: animan `width` (layout). Es poco, y el paquete controla el marcador.
- Error de lint previo en `ThemeToggle.tsx` (`setState` en effect): no es de movimiento; queda pendiente.

## Verificación
`npx tsc --noEmit` limpio · `npm run build` OK · `--ease-out` presente en el CSS compilado ·
H1 del `es.html` prerenderizado sin `opacity-0`.
