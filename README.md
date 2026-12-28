# Café & Tortilla Montes

Web para **Café & Tortilla Montes**, cafetería especializada en tortillas artesanales en San Agustín del Guadalix. Landing principal de consulta (vídeo de espresso, carta con precios, desayunos, historia, opiniones, mapa y horario) y sección/página dedicada de **catering y encargos** (`/catering`) con carrito y envío de la solicitud por WhatsApp.

## Stack

| Capa | Tecnología |
|------|-----------|
| Framework | Next.js 15 App Router + React 19 |
| Estilos | Tailwind CSS v4 + tokens propios en `app/globals.css` (ver `DESIGN.md`) |
| Tipografías | Fraunces + Manrope autoalojadas en `app/fonts/` (`next/font/local`) |
| Animaciones | Framer Motion 11 + transiciones CSS (con soporte `prefers-reduced-motion`) |
| Stock en tiempo real | Vercel KV (Redis) |
| Configuración dinámica | Vercel Edge Config |
| Almacenamiento de fotos | Vercel Blob |
| Emails | Resend |
| Deploy | Vercel (rama `main`, auto-deploy) |

---

## Inicio rápido

```bash
# Instalar dependencias
npm install

# Descargar variables de entorno desde Vercel
vercel env pull

# Desarrollo (usar CMD, no PowerShell)
npm run dev
```

> En equipos con PowerShell bloqueado por GPO, usar **Command Prompt (CMD)**.

---

## Variables de entorno

Todas se configuran en Vercel y se descargan con `vercel env pull`:

```env
# Vercel KV (Redis) — stock de tortillas
KV_REST_API_URL=
KV_REST_API_TOKEN=

# Vercel Edge Config — sabores, precios, horario
EDGE_CONFIG=

# Vercel Blob — fotos de las tortillas
BLOB_READ_WRITE_TOKEN=

# Resend — emails de confirmación
RESEND_API_KEY=

# Email del administrador (recibe notificación de cada encargo)
ADMIN_EMAIL=hola@webpc.es

# Email remitente para los envíos
FROM_EMAIL=encargos@webpc.es

# URL pública del sitio (metadata, Open Graph y JSON-LD). Por defecto: https://tortillasmontes.es
NEXT_PUBLIC_SITE_URL=
```

Para desarrollo local sin Vercel:

```env
# .env.local
FEATURE_ENCARGOS=true   # activa la sección de encargos en local
```

---

## Infraestructura Vercel

### 1. Vercel KV (Redis)

1. Dashboard Vercel → **Storage** → **Create KV Database**
2. Nombre: `montes-kv` · Región: `fra1` (Frankfurt)
3. Click en **Connect** al proyecto — las env vars se añaden solas
4. Verificar: `vercel env pull && node -e "require('@vercel/kv').kv.ping().then(console.log)"`

### 2. Vercel Edge Config

1. Dashboard → **Storage** → **Create Edge Config** → nombre `montes-config`
2. Conectar al proyecto (se añade `EDGE_CONFIG` automáticamente)
3. Pegar el JSON de configuración (ver sección siguiente)

### 3. Vercel Blob

1. Dashboard → **Storage** → **Create Blob Store** → nombre `montes-fotos`
2. Conectar al proyecto (`BLOB_READ_WRITE_TOKEN` disponible)
3. Subir fotos de tortillas con la UI o con el SDK

---

## Edge Config — JSON de configuración

Pegar en el editor de Edge Config del dashboard:

```json
{
  "featureEncargos": false,
  "horario": {
    "apertura": "07:00",
    "cierre": "14:00",
    "zona": "Europe/Madrid"
  },
  "stockDiario": 8,
  "diasReservaVentana": 7,
  "diasReservaCupon": 14,
  "sabores": [
    {
      "id": "clasica-con",
      "nombre": "Clásica con Cebolla",
      "descripcion": "La receta de siempre. Huevo, patata y cebolla pochada a fuego lento. Jugosa por dentro, dorada por fuera.",
      "emoji": "🥚",
      "precio": 8.00,
      "precioGrande": 14.50,
      "nota": "6 huevos · 12 huevos disponible",
      "activo": true,
      "imagenUrl": "/tortillas/clasica-abierta.webp"
    },
    {
      "id": "clasica-sin",
      "nombre": "Clásica sin Cebolla",
      "descripcion": "La pureza del huevo y la patata. Para los que prefieren el sabor más directo y tradicional.",
      "emoji": "🍳",
      "precio": 8.00,
      "precioGrande": 14.50,
      "nota": "6 huevos · 12 huevos disponible",
      "activo": true,
      "imagenUrl": "/tortillas/clasica-sin-cebolla.webp"
    },
    {
      "id": "jamon-queso",
      "nombre": "Jamón York y Queso",
      "descripcion": "Tortilla de patata rellena con jamón york y queso fundido en el centro.",
      "emoji": "🧀",
      "precio": 10.00,
      "precioGrande": 18.50,
      "nota": "Rellena · 6 huevos · 12 huevos disponible",
      "activo": true,
      "imagenUrl": "/tortillas/jamon-queso.webp"
    },
    {
      "id": "chorizo",
      "nombre": "Chorizo",
      "descripcion": "Rellena de chorizo casero. Sabor intenso y tradicional en cada corte.",
      "emoji": "🌶️",
      "precio": 10.00,
      "precioGrande": 18.50,
      "nota": "Rellena · 6 huevos · 12 huevos disponible",
      "activo": true,
      "imagenUrl": "/tortillas/chorizo.webp"
    },
    {
      "id": "morcilla",
      "nombre": "Morcilla",
      "descripcion": "Tortilla rellena de morcilla. Sabor profundo y contundente.",
      "emoji": "🫙",
      "precio": 10.00,
      "precioGrande": 18.50,
      "nota": "Rellena · 6 huevos · 12 huevos disponible",
      "activo": true,
      "imagenUrl": "/tortillas/morcilla.webp"
    },
    {
      "id": "cebolla-caramelizada",
      "nombre": "Cebolla Caramelizada",
      "descripcion": "Rellena de cebolla caramelizada a fuego lento. Dulce, tierna y melosa en el centro.",
      "emoji": "🧅",
      "precio": 10.00,
      "precioGrande": 18.50,
      "nota": "Rellena · 6 huevos · 12 huevos disponible",
      "activo": true,
      "imagenUrl": "/tortillas/clasica-abierta.webp"
    }
  ]
}
```

### Campos del JSON

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `featureEncargos` | `boolean` | `true` activa la sección de encargos sin redeploy |
| `horario.apertura` | `"HH:MM"` | Hora de apertura para reservas |
| `horario.cierre` | `"HH:MM"` | Hora de cierre para reservas |
| `stockDiario` | `number` | Tortillas disponibles por día (actualmente 8) |
| `diasReservaVentana` | `number` | Días hacia el futuro que el cliente puede reservar |
| `sabores[].activo` | `boolean` | `false` oculta el sabor del catálogo |
| `sabores[].esTemporada` | `boolean` | `true` = solo disponible en local, no reservable |
| `sabores[].imagenUrl` | `string` | Ruta en `/public/` o URL de Vercel Blob |

---

## Feature Flags

### Canales de contacto y encargos actuales (sin pasarela de pago)

- **Carta principal y reservas de local (home `/`)**: la web es principalmente de cafetería. `CartaBento` es una carta de consulta con buscador, filtros y todos los precios de tamaño visibles, **sin carrito ni botones de añadir**. Para llevar o reservar una tortilla se llama al `633 77 11 63` o se escribe por WhatsApp directo (CTA final con mensaje pre-rellenado de reserva).
- **Catering y encargos (`/catering`)**: única ruta donde se monta el carrito estilo **Jijonenca** (`CartProvider` local a esa página, `ProductSheet`, `CartDrawer`, `OrderDock`) con el catálogo `CateringCatalog` (tortillas y croquetas con precios exactos de carta). La home presenta este servicio en la sección `#catering` (`CateringSection`).
- **Modalidades en la cesta**: recogida en local (C/ Postas, 2), envío a domicilio (exige dirección; el local confirma zona y portes por WhatsApp) o catering/evento. Al confirmar se abre **un único WhatsApp** (`633 77 11 63`) con la solicitud completa y referencia `MT-XXXX`, y se muestra la pantalla «Tu solicitud está lista» con vista previa del mensaje. El local confirma siempre respondiendo en ese chat.
- La ruta `/encargo` redirige a `/catering` (307). El wizard online anterior (`components/encargo/`, `/api/encargos`, `featureEncargos` en Edge Config) queda conservado en el código pero desconectado de la navegación.

---

## Sistema de encargos (wizard legacy desconectado)

> La home no usa carrito y `/encargo` redirige a `/catering` (que usa su propio carrito de catering en `components/order/`). El siguiente flujo corresponde al wizard online conservado en el código por si se reactiva en el futuro:

```
Stage 0 — Catálogo
  ├── Desktop: catálogo izquierda + resumen sticky derecha
  └── Mobile: catálogo + cajón flotante con total

Stage 1 — Resumen
  └── Revisión del pedido antes de introducir datos

Stage 2 — Datos
  ├── Nombre, email, teléfono
  ├── Fecha de recogida (hoy+2 hasta hoy+30)
  └── Hora de recogida: 08:00 · 09:00 · 10:00 · 11:00 · 12:00 · 13:00 · 13:30

Stage 3 — Confirmación
  ├── ID de encargo (ej: enc_xKp3mN8qYz)
  ├── Tabla resumen con precios
  ├── Botón WhatsApp (mensaje pre-rellenado con ID y fecha)
  └── Descarga .ics para añadir al calendario
```

### Reglas de negocio

| Regla | Valor |
|-------|-------|
| Antelación mínima | 48 horas (validado en servidor con zona Europe/Madrid) |
| Antelación máxima | 30 días |
| Tamaños | Mediana (6 huevos) · Grande (12 huevos) |
| Pago | En el local el día de la recogida |
| Total | Siempre calculado en servidor, no se confía en el cliente |

### Emails automáticos

Al confirmar un encargo se envían dos emails vía Resend (fire & forget):

**Al administrador** — `ADMIN_EMAIL`
- Subject: `Nuevo encargo — [Nombre] · [Fecha] [Hora]`
- Tabla completa del pedido, teléfono clickable, ID encargo

**Al cliente**
- Subject: `¡Encargo confirmado! — Recogida el [Fecha]`
- Resumen del pedido, dirección de recogida, teléfono del local

---

## Productos de temporada

### Torrijas (automático)

`lib/temporada.ts` calcula la fecha de Pascua con el **algoritmo Gregoriano Anónimo** y activa la card de torrijas automáticamente. No requiere intervención manual.

| Año | Pascua | Disponibles desde | Hasta |
|-----|--------|-------------------|-------|
| 2025 | 20 abr | 21 mar | 27 abr |
| 2026 | 5 abr | 6 mar | 12 abr |
| 2027 | 28 mar | 26 feb | 4 abr |

Las torrijas tienen `esTemporada: true` — aparecen en el catálogo de la homepage pero **no son encargables**.

---

## Imágenes de tortillas

Todas en `/public/tortillas/` en formato **WebP**.

Para añadir o actualizar una imagen:

```bash
# 1. Convertir PNG a WebP (instalar sharp temporalmente)
npm install sharp
node -e "require('sharp')('public/tortillas/nueva.png').webp({quality:87}).toFile('public/tortillas/nueva.webp').then(console.log)"
npm uninstall sharp
pnpm install   # restaurar lockfile de pnpm para Vercel

# 2. Actualizar imagenUrl en Edge Config o en SABORES_DEMO de app/page.tsx
```

> **Importante:** no dejar `sharp` en `package.json`. Vercel usa pnpm y el lockfile se desincroniza.

---

## Datos de negocio publicados

| Dato | Valor |
|------|-------|
| Marca | Café & Tortilla Montes (desde 2011) |
| Dirección | C/ Postas, 2 · 28750 San Agustín del Guadalix (Madrid) |
| Teléfono / WhatsApp | 633 77 11 63 (`+34633771163`) |
| Instagram | `@cafeytortillamontes` |
| Horario | Martes a domingo de 07:00 a 14:00; **lunes cerrado** (`Europe/Madrid`, confirmado por bio oficial de Instagram y JSON-LD de Restaurant Guru) |
| Pilares (bio Instagram) | Cafetería · Tortillería · Panadería · Catering · Desde 2011 |
| Catering | Comunidad de Madrid |

Estos datos se sincronizaron en home, metadata, JSON-LD (`components/JsonLd.tsx`), wizard/confirmación de encargos, emails (`.ics` incluido) y `/legal`.

---

## Estructura del proyecto

```
├── app/
│   ├── page.tsx                      # Home cafetería: vídeo hero + carta consulta + desayunos + catering (presentación) + origen + reseñas + mapa + CTA final
│   ├── catering/page.tsx             # Página dedicada de catering y encargos con carrito (CartProvider) y WhatsApp
│   ├── layout.tsx                    # Metadata, OG, JSON-LD, fuentes locales (Fraunces + Manrope)
│   ├── legal/page.tsx                # Aviso legal y condiciones (sin NIF/CIF inventado)
│   ├── propuesta/page.tsx            # Página comercial de propuesta (solo dev o acceso directo)
│   ├── fonts/                        # Fraunces (normal/itálica) y Manrope (variable) en WOFF2
│   ├── encargo/page.tsx              # Wizard de encargos (protegido por featureEncargos)
│   ├── api/
│   │   ├── reservas/route.ts         # POST — crear reserva de mostrador
│   │   ├── encargos/route.ts         # POST — crear encargo grande
│   │   └── stock/[sabor]/route.ts    # GET — stock actual de un sabor
│   └── globals.css                   # Design tokens + estilos de landing y compatibilidad wizard
│
├── components/
│   ├── JsonLd.tsx                    # Datos estructurados Restaurant/CafeOrCoffeeShop
│   ├── ui/                           # Landing actual:
│   │   ├── SiteHeader.tsx            # Header sticky con logo, 5 enlaces y CTA
│   │   ├── HeroVideo.tsx             # Hero full-screen con vídeo de espresso y control de pausa
│   │   ├── CartaBento.tsx            # Listado de carta estilo Jijonenca (buscador, chips y tarjetas que abren ProductSheet)
│   │   ├── BreakfastSpotlight.tsx    # Desayunos de barra en el local (productos reales, Maps y WhatsApp)
│   │   ├── OriginStory.tsx           # Historia en zigzag (cafetería, tortillería, panadería) + banda de catering
│   │   ├── ReviewsMarquee.tsx        # Carrusel lento auto-scroll + scroll/arrastre manual, flechas y pausa
│   │   ├── LocationHours.tsx         # Mapa, dirección, horario y estado abierto/cerrado
│   │   ├── FinalCTA.tsx              # Banda final de llamada a la acción
│   │   ├── SiteFooter.tsx            # Footer con contacto, redes y enlaces legales
│   │   ├── CtaLink.tsx / Icons.tsx   # Enlaces con estados y iconografía compartida
│   │   ├── FloatingActions.tsx       # Stack derecho elevado sobre el dock: flecha subir + WhatsApp de consulta
│   │   # Componentes de la iteración anterior conservados sin uso en home:
│   │   # Hero3D.tsx, BentoCatalogo.tsx, MarqueeTicker.tsx, CartaSection.tsx, Footer.tsx…
│   └── encargo/
│       ├── EncargoWizard.tsx         # Shell del wizard (useReducer, 4 stages)
│       ├── CatalogoPedido.tsx        # Grid de tortillas con steppers
│       ├── TortillaLineaCard.tsx     # Card por sabor: mediana + grande
│       ├── ResumenEncargo.tsx        # Sidebar/página de resumen
│       ├── CartDrawerMobile.tsx      # Cajón inferior móvil (Framer Motion)
│       ├── StepDatos.tsx             # Formulario + pickers + llamada API
│       ├── FormDatosContacto.tsx     # Campos nombre/email/teléfono/notas
│       ├── PickerFechaEncargo.tsx    # Selector de fecha (hoy+2 a hoy+30)
│       ├── PickerHoraEncargo.tsx     # Selector de hora (slots fijos)
│       └── ConfirmacionEncargo.tsx   # Pantalla final + WhatsApp + .ics
│
├── lib/
│   ├── types.ts                      # Todos los tipos: Sabor, Reserva, Encargo…
│   ├── kv.ts                         # Stock atómico + CRUD reservas + encargos
│   ├── edge-config.ts                # Sabores y config desde Edge Config
│   ├── features.ts                   # Feature flags (cookie > Edge Config > .env)
│   ├── horario.ts                    # Lógica de horario Europe/Madrid
│   ├── reservas.ts                   # Lógica de negocio de reservas
│   ├── encargos.ts                   # Lógica de encargos: validación + emails
│   └── temporada.ts                  # Cálculo Pascua + torrijas automáticas
│
└── public/
    ├── tortillas/                    # Imágenes WebP de cada tortilla
    ├── origin/                       # Fotografía cálida de origen (con sidecar .webp.json de procedencia)
    ├── video/                        # cafe-vertido.webm (VP9, ~390 KB) + .mp4 (H.264) + póster WebP
    └── logo-montes.webp              # Logotipo oficial recortado sin fondo

# Documentación de diseño: PRODUCT.md, DESIGN.md y .impeccable/design.json
```

---

## Deploy

```bash
# Auto-deploy: cualquier push a main → Vercel despliega automáticamente
git push origin main

# Deploy manual alternativo
vercel --prod
```

> Vercel usa **pnpm**. Si instalas algo con `npm`, ejecuta `pnpm install` antes del push para sincronizar el lockfile (`package.json` y `pnpm-lock.yaml` no cambian de dependencias en este rediseño).

### Checklist antes de abrir al público (indexación SEO)

La landing es visible en la URL de producción, pero **bloquea a los buscadores** de forma deliberada durante el prelanzamiento:

- `app/layout.tsx` → `robots: { index: false, follow: false }`
- `app/robots.ts` → `disallow: '/'`

Para abrir la indexación cuando se confirme el dominio definitivo:

1. Confirmar el dominio real y configurarlo en Vercel (**Domains**) y en `NEXT_PUBLIC_SITE_URL` (por defecto el código usa `https://tortillasmontes.es`, pendiente de confirmar).
2. Cambiar `index: true, follow: true` en `app/layout.tsx` y `allow: '/'` en `app/robots.ts`, descomentando la línea de `sitemap` con ese dominio (no existe `sitemap.ts` todavía: crearlo o no referenciarlo).
3. Confirmar antes con el negocio dirección (`C/ Postas, 2`) y teléfono (`633 77 11 63`), que sustituyeron a los datos antiguos de `Av. de Madrid` y `600 36 72 17`.
4. Completar razón social/NIF en `app/legal/page.tsx` y precios de café, bebidas y bollería si se quieren publicar en la bento (ahora muestran «Precio en local»).

---

## Checklist para puesta en marcha

- [ ] Vercel KV creado y conectado al proyecto
- [ ] Edge Config creado con el JSON de sabores y `featureEncargos: false`
- [ ] `RESEND_API_KEY` configurada en Vercel
- [ ] `ADMIN_EMAIL` y `FROM_EMAIL` configuradas en Vercel
- [ ] Dominio verificado en Resend (necesario para enviar emails en producción)
- [ ] Imágenes WebP de cada tortilla en `/public/tortillas/`
- [ ] Probado en móvil real (iPhone + Android)
- [ ] Flag `featureEncargos` activado cuando el cliente quiera lanzar la Fase 2

---

## Cookies, Google Analytics y patrocinio

- **Google Analytics (`G-KK5L75K446`) solo carga tras consentimiento.** En `app/layout.tsx` hay un script síncrono temprano que inicializa `dataLayer` y Consent Mode v2 con `analytics_storage: 'denied'` (y `ad_storage` / `ad_user_data` / `ad_personalization` denegados). El componente `components/ui/CookieConsent.tsx` solo inyecta `gtag.js` si el usuario pulsa **Aceptar**; con **Rechazar** o la **×** no se instalan cookies `_ga`.
- La elección se guarda en la cookie técnica `montes_cookie_consent` (180 días). Se puede cambiar o retirar desde «Configurar cookies» en el pie (`CookieSettingsTrigger`) o desde el botón de `/legal#cookies`, que borra las cookies `_ga` del dominio al pasar a rechazar.
- Microbanner discreto y no modal abajo a la izquierda (sin backdrop ni bloqueo de scroll), dimensionado en móvil para no solapar los botones flotantes de la derecha.
- **Patrocinio:** `SponsorBand` en `app/layout.tsx` muestra al final del documento la banda estática «Web patrocinada por webpc.es» con enlace a `https://webpc.es` y `rel="sponsored"`.
- Los botones CTA (`CtaLink` y acciones de tarjeta `.card-action`) no llevan iconos de flecha.

### Precios y variedades según carta oficial (Google Maps)

Sincronizados con la carta gráfica del negocio en Google Maps: clásicas (con/sin cebolla) 8,00 € mediana (6 huevos) y 14,50 € grande (12 huevos); rellenas (jamón york y queso, cebolla caramelizada, chorizo y morcilla) 10,00 € mediana y 18,50 € grande; croquetas caseras de jamón 6 uds 6,00 € y 12 uds 12,00 €. Café, bollería, pan y bebidas muestran «Precio en local» porque la carta de barra no publica tarifa en esa imagen.

## Sistema de catering y encargos con carrito (solo en `/catering`, patrón Jijonenca)

- **Ámbito**: `CartProvider` se monta únicamente en `app/catering/page.tsx` (ya no en `app/layout.tsx`). La home (`CartaBento`) no importa el carrito y muestra todos los precios en `.menu-price-lines`; `SiteHeader` tiene 5 enlaces y CTA «Cómo llegar» sin badge de cesta.
- `components/order/CartProvider.tsx`: estado del carrito (`montes_cart_v1`) y formulario (`montes_order_form_v1` con `modality`: `local` | `domicilio` | `evento` y `address`) persistidos en `localStorage`; líneas con `productId`, tamaño/variante, unidad y nota opcional; referencia `MT-XXXX`; mensaje único de WhatsApp con formato `*...*` y `_..._`. Al montarse añade `document.body.classList.add('has-order-dock')` (y lo limpia al desmontar). `formatEuro` vive en `components/order/format.ts`.
- `CateringCatalog.tsx` + `ProductSheet.tsx`: catálogo de catering con buscador/categorías y botón `+`; hoja `<dialog>` con foto, radio de tamaño/precio, stepper de unidades, nota de línea y botón «Añadir al encargo · importe».
- `CartDrawer.tsx`: cesta con steppers, quitar, vaciar con doble confirmación de 3 s, selector de modalidad (recogida en local, envío a domicilio con dirección obligatoria o catering/evento), formulario validado (nombre ≥2 caracteres, teléfono ≥9 dígitos, dirección ≥5 si es domicilio), honeypot anti-bot, bloqueo de doble envío y espera inicial de 900 ms tras abrir. Vista `sent` con reabrir/copiar/nuevo pedido y burbuja de vista previa de WhatsApp.
- `OrderDock.tsx`: menú inferior fijo (Catálogo `#catalogo-catering`, Llamar, Cómo llegar + botón Pedido con contador e importe); barra completa en móvil (<700px) y píldora centrada en escritorio (≥700px). Solo cuando existe `body.has-order-dock` se levantan la pila de flecha/WhatsApp, el microbanner de cookies y el `padding-bottom` del `body`.

## Mapa personalizado (MapLibre GL + OpenFreeMap)

- La sección de local y horario usa `components/ui/CustomMap.tsx` con `maplibre-gl` (v6) y teselas vectoriales públicas de **OpenFreeMap** (sin API key ni cookies de Google Maps embebido).
- Estilo vectorial propio en `lib/maplibre-style.json` (derivado de OpenMapTiles `liberty` con paleta madera espresso, bronce y champán). Marcador con el logo completo de Montes (`/logo-montes.webp` sin recortar dentro de insignia crema 84×84 con borde dorado y punta) y popup limpio posicionado por encima del pin (`anchor: 'bottom'`, `offset: [0, -108]` en escritorio; `anchor: 'top'` en móvil) para que nunca tape el logo. La tarjeta inferior también muestra miniatura del logo. Controles propios de zoom/centrar y rueda sin secuestrar el scroll de página.
- **Importante al actualizar `maplibre-gl`**: MapLibre v6 necesita worker externo y Next no resuelve su URL automáticamente. Se sirve desde `public/maplibre/maplibre-gl-worker.mjs` vía `maplibregl.setWorkerUrl('/maplibre/maplibre-gl-worker.mjs')`. Si se sube la versión del paquete, volver a copiar `node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs` a `public/maplibre/`.
