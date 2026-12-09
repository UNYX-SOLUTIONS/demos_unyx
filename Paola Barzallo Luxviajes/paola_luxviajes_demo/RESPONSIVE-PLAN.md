# Pao Barzallo `/demo` — Plan de optimización responsive

## Alcance

- Solo la ruta `/demo` de `paola_luxviajes_demo`.
- No tocar la propuesta de UNYX en `/`.
- No cambiar textos, fotografías, colores, estructura, orden ni adornos.
- No usar zoom, `transform: scale()`, alturas fijas en píxeles ni scroll interno.
- La ruta `/demo` se selecciona en `src/main.tsx`; los estilos están en `src/styles/index.css` + `src/styles/demo.css`.

## Estado actual relevante

- Header fijo de `80px` (`h-20`).
- `html { scroll-padding-top: 5.5rem }` global.
- Secciones con `py-16 / sm:py-20 / lg:py-24` (64/80/96px), independientes de la altura.
- Hero: `min-h-[100svh]`, título con `clamp(4rem, 8.6vw, 8rem)` dependiente del ancho.
- Sobre mí: foto principal `aspect-[3/4]`, columna de ~600px en desktop => ~800px de alto; secundaria fija `h-56/72/80`; sello fijo `h-28`.
- Shop: tarjeta principal `aspect-[4/5]` con columna de ~700px => ~875px de alto; tarjetas secundarias `aspect-[4/3]`; columnas con `items-stretch` pero alturas determinadas por las imágenes.
- Guía destacada: imagen `4/3`; asesorías: `16/10`; journal: `3/4`, `1/1`, `4/3`.
- Imágenes naturales:
  - about-newyork 913x1235
  - about-dunes 820x1118
  - shop-* 896x1200 (verticales)
  - featured 1200x896
  - advisory 1400x905
- Los espacios verticales actuales no consideran `svh`, `dvh`, orientación ni relación de aspecto.
- La franja bajo el hero es `#identidad` con `bg-pao-peach`; no debe cambiar de color.

## Sistema propuesto

Variables en `.pao-demo` en `src/styles/demo.css`:

```css
--pao-section-space: clamp(2.5rem, 5.5svh, 6rem);
--pao-layout-gap: clamp(1rem, 2.6svh, 2rem);
--pao-shop-gap: clamp(0.75rem, 2.2svh, 1.5rem);
--pao-about-stamp-size: clamp(3.5rem, 6vw, 7rem);
```

- Aplicar `padding-block` fluido por ID a `#sobre-mi`, `#shop`, `#producto-destacado`, `#asesorias`, `#journal`, `#newsletter` y `#contacto`.
- Reducir gaps de grids principales con `--pao-layout-gap`.
- Hero: mantener `100svh`, pero reducir título y separaciones verticales cuando la altura útil sea baja y la pantalla sea horizontal.
- Anchor de secciones: `scroll-margin-top: 0` en `.pao-demo section[id]` deja el encabezado 8px debajo del header con el `scroll-padding-top: 5.5rem` global. Shop usa `scroll-margin-top: -0.5rem` para empezar justo bajo el header y ocupar el alto completo.

### Sobre mí

- Dos columnas desde `900px` (no solo desde `1024px`).
- Grid con `max-width: min(80rem, clamp(40rem, calc((100svh - 13rem) * 1.5), 80rem))` para que el ancho se adapte a la altura disponible.
- Foto principal con relación natural `913 / 1235` y sin recorte adicional de Paola.
- Secundaria con ancho porcentual y `aspect-ratio`; mantener superposición.
- Sello: tamaño fluido `clamp(3.5rem, 6vw, 7rem)`, con el centro en la esquina superior izquierda de la foto principal, en lugar del desplazamiento porcentual anterior.
- En `max-width: 899px` limitar el ancho de la composición fotográfica y centrarla; el texto queda debajo con ancho legible.
- En desktop, ambos bloques quedan centrados verticalmente por el `items-center` existente.

### Shop

- Desde `900px`, conservar 7/5 y hacer que Shop ocupe `calc(100svh - var(--pao-header-height))` como mínimo, con `display:flex` en la sección, shell flexible y grid flexible; así llena la ventana bajo el header y la fila crece con el espacio disponible.
- La sección mantiene su padding interno; el grid absorbe el espacio restante. Si el contenido mínimo supera la altura disponible, la sección crece y usa scroll normal (sin scroll interno).
- Para evitar recortes severos de los productos verticales, la tarjeta principal y las secundarias usan composición horizontal interna:
  - Principal: imagen al 46% y copy al 54%.
  - Secundarias: imagen al 48% y copy al 52%; las dos se reparten la altura de la columna.
  - Medios con `height: 100%` y `aspect-ratio: auto`; `object-fit: cover` existente.
  - Contenido con padding fluido y centrado vertical; etiquetas siempre visibles (columna de imagen ampliada a 48% para que `PRÓXIMAMENTE` no se recorte).
- Por debajo de `900px`, composición vertical y imágenes con altura fluida `clamp(..., svh, ...)`; no usar alturas fijas.
- Mantener etiquetas, títulos, descripciones y enlaces visibles.
- La composición 7/5, el orden y la jerarquía se conservan; cambia la orientación interna de las tarjetas para adaptar proporciones y altura.

### Resto

- Hero: título con media query de altura/orientación; gaps y padding fluidos. En landscape corto (`max-width: 1023px` y `max-height: 740px`) la foto usa `object-position: left 18%` para conservar el rostro de Paola en el encuadre.
- Guía, asesorías, newsletter, journal, footer: solo padding/gap fluido; conservar `aspect-ratio` y contenido.
- Asesorías: se añadió el espacio JSX entre «Construyamos» y «nuevas» para que el título no quede unido cuando el `<br>` condicional está oculto en móvil.
- Header: sin cambios de diseño; se conserva fijo y su altura. Se refuerza el offset de anclas.
- Volver a la propuesta: no modificar su posición ni comportamiento.

## Archivos a tocar

- `src/styles/demo.css` (capa responsive completa).
- `src/demo/AboutSection.tsx` (solo clases/atributos de layout: `pao-about-*`).
- `src/demo/ShopSection.tsx` (solo clases de layout: `pao-shop-*`).
- `src/demo/AdvisorySection.tsx` (espacio de texto en el título móvil; sin cambiar contenido).

No modificar:
- `src/App.tsx` ni componentes de la propuesta.
- `src/styles/index.css` salvo que ya contiene el token de color aprobado; no tocar colores.
- Imágenes, textos, `demoData.ts`.

## Validación

- `corepack pnpm type-check` y `corepack pnpm build`: OK (CSS 67.56 kB, JS 338.04 kB).
- Revisión automatizada con Puppeteer/Chrome en:
  - 1920x1080, 1440x900, 1440x700, 1366x768, 1280x800
  - 1024x768, 1024x1366, 900x700, 900x600, 768x1024, 820x1180
  - 390x844, 844x390
- Resultados:
  - `overflow: false` en todos los viewports; sin scroll horizontal.
  - Sin errores de consola.
  - Anchor Shop: header inferior 81, sección 80, título 164; empieza justo bajo el header.
  - `/` responde 200, `path: "/"`, `demo: false`; la propuesta UNYX queda aislada.
  - Shop llena el alto de ventana menos header y es visible de una vez en 1920x1080 (1000), 1440x900 (820), 1440x700 (620), 1366x768 (688), 1280x800 (720), 1024x768 (688), 900x700 (620) y 1024x1366 (1286).
  - En 900x600 Shop mide 590: el grid conserva `min-height: 24rem` para no recortar el copy de las tarjetas; la sección crece 70 px y usa scroll normal, sin scroll interno.
  - Sobre mí cabe en 1920x1080, 1440x900, 1440x700, 1366x768, 1280x800, 1024x768, 900x700, 900x600 y 1024x1366; en tablet/móvil se apila y fluye con scroll normal.
  - Alturas a 1440x900: Sobre mí 746, Shop 820, Guía 588, Asesorías 761, Journal 683, Newsletter 275, Footer 544.
- Revisión visual de hero, Sobre mí, Shop, Guía destacada, Asesorías, Journal, Newsletter y Footer en desktop, tablet, móvil y landscape; sin recortes de Paola/productos, sin solapamientos de etiquetas y con la composición 7/5 conservada.
- Screenshots: `C:\Users\yosto\AppData\Local\Temp\kilo\ui-test\paola-responsive` y `...\paola-sections`.
- Scripts: `...\paola-responsive-test.js` y `...\paola-sections-test.js`.

## Estado

- [x] Auditoría inicial.
- [x] Clases de layout en Sobre mí.
- [x] Clases de layout en Shop.
- [x] CSS responsive.
- [x] Build y type-check.
- [x] Validación visual multi-viewport.
- [x] Documentación final.
