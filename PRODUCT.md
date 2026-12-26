# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Clientes de San Agustín del Guadalix y visitantes que buscan tortilla de patata casera, desayuno o café, y quieren ver variedades, precios y horario antes de pasar a recoger o hacer un encargo. También organizadores de reuniones, eventos y celebraciones que necesitan encargos grandes o catering.

## Product Purpose

Presentar Café & Tortilla Montes con su identidad real, facilitar el encargo online de tortillas con antelación, ofrecer contacto directo por teléfono y WhatsApp y convertir visitas a la página en recogidas en el local o encargos de catering.

## Positioning

Cafetería de San Agustín del Guadalix especializada en tortillas artesanales desde 2011, con producción diaria, variedades clásicas y rellenas, café y desayunos, venta para llevar y catering.

## Operating Context

Horario publicado en los materiales del negocio: todos los días de 07:00 a 14:00 (Europe/Madrid). Recogida en el local y pago en el local el día de la recogida. Encargos grandes con 48 horas de antelación y hasta 30 días vista, slots de recogida de 08:00 a 13:30. Stock diario máximo configurado de 8 tortillas y ventana estándar de 7 días para reservas. Pedidos por teléfono y WhatsApp.

## Capabilities and Constraints

- Catálogo de tortillas con tamaños mediana (6 huevos) y grande (12 huevos), precios desde 8,00 € (clásicas) y 10,00 € (rellenas); grandes 14,50 € y 18,50 € respectivamente.
- Croquetas caseras: 6 unidades por 6,00 € y 12 unidades por 12,00 €.
- Carta complementaria de café, bollería, pan y bebidas; precios de bebidas y bollería consultables en local.
- Sistema de encargos online controlado por `featureEncargos` (Edge Config, cookie de demo o variable de entorno). Si el flag está desactivado, `/encargo` redirige a `/`.
- Producto de temporada (torrijas de Semana Santa) visible solo en su periodo y no encargable online.
- No hay entrega a domicilio confirmada; sí venta para llevar y catering en la Comunidad de Madrid.
- No inventar orígenes geográficos de los granos, certificaciones, precios no documentados ni testimonios.

## Brand Commitments

- Nombre confirmado por el propietario: **Café & Tortilla Montes**.
- Industria y oferta confirmadas: cafetería especializada en tortillas.
- Paleta confirmada por el propietario: marrones de madera y amarillos inspirados en el huevo y la patata; en el brief también se pide estética oscura premium y un único color de acento.
- Logo existente en `public/logo.png` (contiene fondo de cuadrícula incrustado en el PNG original; se usa una versión limpiada con transparencia).
- Voz en español, cercana, artesanal y directa; reclamo gráfico existente: «Sabor tradicional».

## Evidence on Hand

- Fotografías WebP de tortillas en `public/tortillas/` y de café, bollería, croquetas, pan y refrescos en `public/carta/`.
- Carteles del negocio publicados en Restaurant Guru confirman: «desde 2011», C/ Postas 2, 28750 San Agustín del Guadalix, teléfono y WhatsApp `633 77 11 63`, Instagram `@cafeytortillamontes`, «Abierto todos los días de 7:00 a 14:00» y «Catering en toda la Comunidad de Madrid».
- Reseñas públicas reales localizadas en la ficha de Restaurant Guru: 4,8/5 en Google (más de 300 valoraciones; la ficha consultada mostraba 349 votos y texto de Google con 348 reseñas). Textos literales disponibles de Joaquín Curretti González, Rebeca Blanco, Fernando Gordo López y extractos de opiniones de clientes sin autor visible.
- Enlaces reales: ficha Google Maps con CID `0x48b5f64482687d4b`, Instagram `https://www.instagram.com/cafeytortillamontes/`, WhatsApp `https://wa.me/34633771163`.
- No se ha suministrado NIF, razón social fiscal, email público ni URL social de Facebook.

## Product Principles

1. La tortilla y su punto de cocinado son la prueba principal; el café y la madera construyen el ambiente.
2. Encargar debe ser rápido y siempre llevar a un canal operativo, respetando el feature flag.
3. Solo se muestran precios, reseñas, horarios y datos comerciales verificables.
4. La experiencia debe sentirse artesanal y cálida sin sacrificar legibilidad ni velocidad móvil.

## Accessibility & Inclusion

Requisito explícito de contraste WCAG AA, estados hover y pressed en todo elemento interactivo, foco de teclado visible y alternativas para movimiento reducido. Textos alternativos que describan con precisión cada fotografía.
