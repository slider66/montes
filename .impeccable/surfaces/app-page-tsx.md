---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Surface brief — Café & Tortilla Montes home

- **Primary target:** `app/page.tsx`
- **Mode:** Persuade
- **Audience / job:** clientes locales que quieren comprobar variedades y precios y encargar su tortilla para recogerla, además de organizadores que buscan catering.
- **Proof:** receta artesanal diaria desde 2011, fotos reales de producto, tamaños y precios reales, valoración 4,8/5 en Google (+300 valoraciones), reseñas literales y datos físicos del local.
- **Constraints:** preservar feature flag de encargos, stock, torrijas, `/encargo`, DemoSwitch en desarrollo, dos tipografías, un acento amarillo, contraste WCAG AA, retícula 12 columnas con 80px laterales a 1920px y sistema de espaciado de 8px.
- **Build path:** code-first (no hay generador de imagen nativo disponible); decisión no guardada como default.

## Direction contract

- **THESIS:** La calidez de una barra de pueblo elevada a ritual contemporáneo: café espresso en movimiento a pantalla completa y madera oscura de taberna, sin caer en el tablero corporativo claro ni en la carta oscura estrecha de móvil que había.
- **OWN-WORLD:** espresso casi negro `#17110B`, madera `#24180F` y `#322114`, crema `#F7EFE3`, texto secundario `#D8C7B0` y un único acento amarillo huevo/patata `#F2C14E`; serif orgánica Fraunces para titulares y sans limpia Manrope para lectura; bordes finos de madera cálida y fotografía con luz lateral cálida.
- **STORY:** Desde el primer segundo se entiende que Montes es la cafetería especialista en tortillas jugosas de San Agustín del Guadalix, con nota 4,8 en Google; el visitante explora la carta con precios, conoce la historia desde 2011 y el viaje del grano, lee opiniones reales y llega al mapa y horario antes del cierre de encargo.
- **FIRST VIEWPORT:** header sticky de 88px con logo transparente, nombre Montes, 4 enlaces y CTA único «Encargar»; debajo, vídeo full-bleed de espresso sirviéndose con veladura cálida y composición asimétrica en columnas 1–8: titular «Tu tortilla jugosa, lista al llegar.» (7 palabras), subtítulo, CTA amarillo y prueba social 4,8/5 enlazada; control de pausa del vídeo abajo a la derecha.
- **FORM:** Composición editorial cinematográfica sobre retícula de 12 columnas; brief fijado por el usuario, `seed: none (pinned)` a partir de «Premium dark style with warm photography», «Full-screen video hero of coffee being poured», «Bento grid for the menu with photos and prices», «Zigzag section», «Infinite marquee with customer reviews», «Map with opening hours» y «paleta de marrones y amarillos (madera huevo y patatas)».
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
