---
name: Café & Tortilla Montes
description: Barra de madera oscura, espresso vivo y luz de yema para la cafetería especialista en tortillas de San Agustín del Guadalix.
colors:
  espresso-ground: "#140C06"
  wood-surface: "#1E140B"
  wood-raised: "#281A0F"
  wood-credo: "#1E140B"
  cream-text: "#F5EBD8"
  cream-muted: "#D1C0A4"
  antique-gold-accent: "#DDA94B"
  champagne-gold: "#F0DCB4"
  accent-ink: "#1A1006"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "6rem"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "Manrope, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.01em"
rounded:
  sm: "8px"
  card: "16px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "64px"
  section: "128px"
  margin-desktop: "80px"
components:
  button-primary:
    backgroundColor: "{colors.egg-accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.pill}"
    padding: "16px 32px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "#EBC067"
    textColor: "{colors.accent-ink}"
  button-secondary:
    backgroundColor: "{colors.espresso-ground}"
    textColor: "{colors.cream-text}"
    rounded: "{rounded.pill}"
    padding: "16px 32px"
    height: "56px"
  menu-card:
    backgroundColor: "{colors.wood-surface}"
    textColor: "{colors.cream-text}"
    rounded: "{rounded.card}"
  nav-link:
    textColor: "{colors.cream-text}"
    typography: "{typography.label}"
---

# Design System: Café & Tortilla Montes

## Overview

**Creative North Star: "La barra de madera al amanecer"**

La página se comporta como una barra artesanal iluminada a primera hora: fondo espresso casi negro, planos de madera cálida y un único amarillo de yema y patata que guía cada acción. La luz cálida de la fotografía y el movimiento real del café sustituyen a los brillos, gradientes tipográficos y adornos tecnológicos.

El tono es cercano y gastronómico, nunca de lujo frío ni de carta industrial. Se privilegia la materia real —corteza dorada, interior jugoso, crema de espresso y madera— y una composición editorial amplia sobre retícula de doce columnas.

**Key Characteristics:**
- Campo oscuro espresso con superposiciones tonales de madera, sin efectos de neón.
- Un único acento amarillo huevo/patata para CTA, precios, estrellas, foco y franja de cierre.
- Fotografía gastronómica protagonista y descriptiva; las imágenes de origen de stock declaran su carácter ilustrativo en el pie.
- Movimiento continuo pero pausable, con curvas de salida suaves y soporte completo de `prefers-reduced-motion`.

## Colors

Guía visual tomada de la carta oficial publicada por el negocio en su ficha de Google Maps (madera quemada espresso, pergamino crema, dorado antiguo de filetes y titulares en dorado champán), manteniendo un único acento dorado y una tipografía serif clásica Garamond.

### Primary
- **Dorado antiguo de carta** (`#DDA94B`): CTA primario, acentos en itálica, filetes, día actual en horario, foco visible, WhatsApp flotante y banda final. Hover `#EBC067`; activo `#C89235` en botón primario.
- **Dorado champán** (`#F0DCB4`): tinte luminoso del mismo oro usado en la carta para los precios y el nombre `MONTES` (no añade un segundo matiz de interfaz).

### Neutral
- **Espresso tierra** (`#140C06`): fondo principal y lienzo de lectura.
- **Madera base** (`#1E140B`): tarjetas bento, reseñas, paneles de local y pie de encabezado.
- **Madera elevada** (`#281A0F`): banda de credo, superficies secundarias y hover sutil.
- **Madera profunda** (`#1E140B`): fondos de las secciones de origen y ubicación para separar el ritmo de scroll sin cambiar de familia.
- **Crema cálida** (`#F5EBD8`): titulares y texto principal.
- **Crema tostada** (`#D1C0A4`): texto secundario con contraste mínimo AA garantizado sobre fondos principales (8,55:1 o superior).
- **Tinta espresso** (`#1A1006`): texto sobre fondos amarillos (11:1 de contraste).

**The One Yolk Accent Rule.** Solo `#DDA94B` actúa como color de acento de interfaz; no se introducen verdes, rojos, azules ni naranjas de estado en los componentes propios.

**The Warm Ink Rule.** Los textos sobre superficies oscuras usan crema o crema tostada, nunca grises fríos ni opacidades que bajen el contraste por debajo de 4,5:1.

## Typography

**Display / Body / Label Fonts:** Cormorant Garamond (normal e itálica variables autoalojadas en `app/fonts/`) para titulares; Manrope (variable autoalojada) para cuerpo, navegación, etiquetas y precios auxiliares. Son exactamente dos familias.

Cormorant Garamond reproduce la serif clásica de la carta oficial (versales abiertas y contraste limpio) y su itálica 700 recuerda a los rótulos «Clásica» / «Rellenas de:»; sus itálicas en dorado antiguo subrayan la frase emocional del titular. Manrope mantiene lectura limpia y directa en párrafos y controles.

### Hierarchy
- **Display** (Cormorant Garamond 700, `clamp(3.5rem, 5.4vw, 6rem)`, line-height 0,98, tracking −0,01em): titular de hero, máximo seis o siete palabras, con la frase final en itálica dorada (peso 700).
- **Headline** (Cormorant Garamond 700, `clamp(2.5rem, 3.8vw, 4.5rem)`, line-height 1,04): titulares de sección con una parte en itálica dorada.
- **Title** (Cormorant Garamond 700, 1,75–3,25rem según contexto, line-height 1,08–1,12): nombres de productos y capítulos de historia.
- **Wordmark en cabecera**: «MONTES» en Cormorant Garamond 700 mayúsculas con tracking 0,06em y color champán `#F0DCB4`, como en la carta oficial. Precios en `.price-value` también en champán serif. Sigue habiendo exactamente dos familias (`wght` 300–700 declarado en `next/font/local`).
- **Body** (Manrope 400, 1–1,1875rem, line-height 1,6–1,75, medida máxima aproximada de 48–64 caracteres): subtítulos y explicaciones.
- **Label** (Manrope 700, 0,75–0,9375rem): botones, filtros, badges y enlaces de tarjeta; precios numéricos usan `tabular-nums`.

## Layout

- **Lienzo:** `.site-canvas` tiene `max-width: 1920px` centrado y `padding-inline: clamp(24px, 4.1667vw, 80px)`; a 1920 px exactos los márgenes laterales son de 80 px.
- **Retícula:** doce columnas (`repeat(12, minmax(0, 1fr))`) con canal de 24 px (múltiplo de 8 px). El bento tessela en bloques de ocho piezas con anchos 7+5, 4+4+4, 7+5 y 12; filtrado mantiene proporción o paso a ancho completo cuando queda un único resultado.
- **Ritmo vertical:** múltiplos de 8 px; secciones principales con 128 px arriba y abajo (80 px en móvil), separación de encabezado a contenido de 64 px, y más aire encima de los títulos que debajo.
- **Breakpoints observados:** 1024 px pasa navegación desktop a menú móvil y apila columnas principales; 768–1023 px reordena el bento en pares de 6 columnas; por debajo de 768 px todo el bento es de una columna.
- **Primera pantalla:** la cabecera sticky mide 88 px (80 px móvil) y el hero ocupa `calc(100svh - alturaHeader)`; CTA y prueba social quedan dentro del primer viewport en 1920×1080 y 390×844.
- **Anclas:** `scroll-padding-top` y `scroll-margin-top` compensan la cabecera sticky; la barra de filtros también es sticky en escritorio a `top: 88px`.

## Elevation & Depth

La profundidad nace de la diferencia tonal entre maderas y de sombras oscuras con desplazamiento vertical, nunca de halos de color ni de bordes luminosos alrededor de todo.

### Shadow Vocabulary
- **Tarjeta en reposo:** sin sombra o con apoyo tonal; borde `1px solid rgba(221,169,75,0.2)` y radio de 16 px.
- **Tarjeta en hover:** `0 24px 48px rgba(0,0,0,0.36)` junto con `translateY(-6px)` y borde acento al 48%.
- **Fotografía destacada:** `0 24px 48px rgba(0,0,0,0.36)` sobre la imagen de origen; en la banda final `0 32px 64px rgba(23,17,11,0.28)`.
- **Header y filtros sticky:** `rgba(23,17,11,0.92–0.96)` con `backdrop-filter: blur(16px)` por función de legibilidad al superponer contenido y sombra inferior suave.
- **Botón primario:** `0 8px 24px rgba(0,0,0,0.28)` en reposo y `0 12px 28px rgba(0,0,0,0.36)` al elevarse en hover.

## Shapes

- Las fotografías, tarjetas y paneles usan esquinas de **16 px**; controles compactos y chips internos de **8 px** o **12 px** según tamaño.
- Botones principales, filtros y chips de estado usan forma **pill** (`999px`), como botón de barra o pastilla de encargo.
- Las imágenes se recortan con `object-fit: cover` y contenedores limpios, sin polígonos decorativos ni máscaras geométricas sobre siluetas orgánicas.
- Los iconos son SVG lineales de trazo consistente (~1,7–1,8 px) o estrellas vectoriales parcialmente rellenas; no se usan emojis como iconos de interfaz.

## Components

### Buttons (`CtaLink` y clases `.btn`)
Botones claros de conversión con texto sans en negrita, sin flechas decorativas (ni `↗`).
- **Primary:** fondo amarillo, texto espresso, alto 56 px y padding 16×32 px (64 px y 16×40 px en tamaño grande). Hover eleva −2 px y aclara a `#EBC067`; pressed baja a `translateY(1px) scale(0.98)`; foco visible exterior de 3 px en acento.
- **Secondary:** fondo transparente u oscuro, borde acento al 38% y texto crema; hover rellena con acento al 12% y texto acento; pressed `scale(0.98)`.
- **Dark y Text:** el CTA final usa botón espresso sobre campo amarillo; los enlaces de texto usan subrayado de 2 px cuya opacidad aumenta en hover.

### Sticky Header (`SiteHeader`)
Barra de 88 px con escudo `logo-montes.webp`, wordmark «Montes», cinco enlaces (La carta, Desayunos, Catering, Nuestra historia, Horario y local) y un único CTA primario «Cómo llegar» a Google Maps con radio de 12 px como `.menu-toggle`. Sin botón de cesta en cabecera. Los enlaces dibujan un subrayado amarillo de izquierda a derecha en hover. El menú móvil se abre con botón de 48×48 px con `aria-expanded`, se cierra con Escape o al elegir enlace y bloquea el scroll de fondo.

### Video Hero (`HeroVideo`)
Vídeo local en dos formatos (WebM VP9 y MP4 H.264), mudo, en bucle y con póster extraído del propio vídeo. CTA primario «Ver carta y precios» y enlace secundario «Catering y encargos» hacia `#catering`. Incluye botón de pausa/reproducción con estado real y respeto automático de movimiento reducido. Junto al CTA aparecen nota 4,8 y «Más de 300 reseñas en Google» enlazados a la ficha.

### Menu de carta y sistema de encargos (`CartaBento`, `/catering`)
La carta de la home (`CartaBento`) es de consulta: buscador con limpiar, chips horizontales `.cat-chip` con contador, cabeceras de grupo y tarjetas `.card-j` sin botones de añadir, mostrando todos los precios de tamaño/formato en filas limpias (`.menu-price-lines`; en móvil se apilan bajo la foto para no comprimir el texto) y un bloque final con dos botones alineados («Llamar para encargar» y «Catering y encargos»). La home incluye además una sección propia de Catering (`CateringSection`, `#catering`) con tres tarjetas fotográficas y doble CTA.

El carrito estilo Jijonenca (`components/order/`: `CartProvider`, `ProductSheet`, `CartDrawer`, `OrderDock`) **solo se monta en la ruta `/catering`** (`app/catering/page.tsx`), dedicada a catering y encargos. Su cajón permite elegir modalidad (recogida en local, envío a domicilio con dirección obligatoria, o catering/evento) y envía un único mensaje de WhatsApp con referencia `MT-XXXX`. El dock inferior (`OrderDock`) y el desplazamiento de los botones flotantes/cookies (`body.has-order-dock`) existen únicamente en esa ruta. Sin flechas decorativas ni `↗` en enlaces, direcciones o tarjetas.

### Origin Zigzag (`OriginStory`)
Cuatro capítulos alternos (Cafetería, Tortillería, Panadería, Catering — las cuatro palabras de la bio de Instagram) en retícula de doce columnas: imagen en columnas 1–6 y texto en 8–12, luego texto en 1–5 e imagen en 7–12. La foto se revela con `clip-path` desde `inset(12% 0 12% 0)` y el texto acompaña con una traslación vertical corta. El cuarto capítulo enlaza al catálogo de `/catering`.

### Reviews Marquee (`ReviewsMarquee`)
Tres grupos iguales (centro accesible con enlaces, laterales con `aria-hidden` y sin enlaces) dentro de un contenedor de scroll horizontal real (`overflow-x: auto`, sin scrollbar visible). Auto-scroll lento continuo (~32 px/s con `requestAnimationFrame` sobre `scrollLeft` y bucle sin costuras en el grupo central) que cede durante 4,5 s al arrastrar con ratón, deslizar táctil/trackpad, rueda, flechas «Anteriores/Siguientes» o foco de teclado, y no se congela solo por pasar el cursor por encima. Botón manual «Pausar/Reanudar reseñas» siempre disponible y auto-scroll desactivado por defecto con `prefers-reduced-motion` (manteniendo scroll manual y flechas). Cada tarjeta enlazada usa fuente y destino coherentes (Google a Google; Restaurant Guru a Restaurant Guru) y texto literal recortado sin cambiar el sentido.

### Map, Hours and Final CTA (`LocationHours`, `FinalCTA`)
Mapa vectorial personalizado con MapLibre GL + OpenFreeMap y estilo propio en madera espresso/dorado (`lib/maplibre-style.json`), marcador con el logo completo de Montes (`logo-montes.webp` sin recortar en insignia crema 84×84 sobre punta dorada) y popup limpio situado por encima del marcador sin tapar nunca el logo (en móvil se abre al pulsar el pin). La tarjeta inferior lleva miniatura del logo y CTA «Cómo llegar» a Google Maps. El horario resalta el día actual calculado en `Europe/Madrid`. La banda final invierte la jerarquía con fondo amarillo completo, texto espresso, botón oscuro y fotografía cálida de tortilla jugosa.

### Footer and Legal (`SiteFooter`, `/legal`)
Cuatro bloques sobre retícula de 12 columnas (marca, contacto, navegación y social) con enlaces reales de Instagram, WhatsApp y teléfono, más Aviso legal, Privacidad y Cookies con destino en `/legal`. El pie conserva el crédito del desarrollador.

## Do's and Don'ts

### Do:
- **Do** mantener un solo acento (`#DDA94B`) y texto crema `#F5EBD8` o `#D1C0A4` sobre maderas oscuras.
- **Do** conservar los tamaños de fuente fluidos con máximo de 6rem en display y tracking nunca inferior a −0,04em.
- **Do** describir en `alt` el contenido real de cada foto (corte, ingredientes visibles, vajilla, luz y superficie) y declarar como ilustrativas las fotos de proceso de stock.
- **Do** mantener la home como carta de consulta del local (sin carrito ni dock de pedidos) y reservar el flujo de cesta exclusivamente a `/catering` (catering, recogida y envíos a domicilio confirmados por WhatsApp), y botón flotante de WhatsApp amarillo abajo a la derecha bajo la flecha de volver arriba.
- **Do** ofrecer hover, pressed (`scale(0.94–0.98)` o desplazamiento leve) y foco `:focus-visible` exterior de 3 px en todo control interactivo.

### Don't:
- **Don't** usar texto con degradado, halos de neón, esquinas superiores a 16 px en tarjetas, sombras duras sin desenfoque ni emojis como iconos.
- **Don't** introducir una tercera tipografía, kickers o etiquetas encima de un titular de sección, ni rellenar precios o reseñas con datos inventados.
- **Don't** hacer que un enlace externo muestre un badge de fuente distinta (por ejemplo Google enlazando a Restaurant Guru).
- **Don't** hacer que las animaciones de entrada expandan el ancho del documento en móvil ni dejar un vídeo/marquee animado sin opción de pausa o alternativa de movimiento reducido.
