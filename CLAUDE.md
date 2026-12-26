# CLAUDE.md — Guía para Claude Code

## Proyecto

Web de **Café & Tortilla Montes**, cafetería especializada en tortillas (C/ Postas, 2, San Agustín del Guadalix). Next.js 15 + Vercel stack. Landing editorial oscura con vídeo de espresso, carta bento, desayunos en el local, catering y encargos directos por WhatsApp. Diseño documentado en `DESIGN.md` y `PRODUCT.md`.

## Comandos esenciales

```bash
# Desarrollo — usar CMD (no PowerShell, bloqueado por GPO corporativa)
npm run dev

# Lint
npm run lint

# Build
npm run build
```

## Arquitectura clave

- **`app/page.tsx`** — Landing editorial de Café & Tortilla Montes. Contiene `SABORES_DEMO` y `SABOR_TORRIJAS` y compone `SiteHeader` (con scroll progress bar y enlace activo por sección), `HeroVideo`, `CartaBento`, `BreakfastSpotlight` (`#desayunos`), `OriginStory` (historia adaptada de la bio de Instagram: cafetería, tortillería, panadería + banda de catering), `ReviewsMarquee`, `LocationHours`, `FinalCTA` y `SiteFooter`. Tokens en `app/globals.css`; Cormorant Garamond (`wght` 300–700, titulares en 700 y precios/wordmark en champán `#F0DCB4`, siguiendo la carta oficial de Google Maps) y Manrope autoalojadas en `app/fonts/`.
- **Dirección y Maps**: cualquier mención clic de `C/ Postas, 2` enlaza a `GOOGLE_MAPS_URL` en `lib/contacto.ts` (`target="_blank"`).
- **Horario real**: **mar–dom 07:00–14:00, lunes cerrado** (`esDiaLaboral` en `lib/horario.ts`), verificado en la bio oficial de Instagram (`@cafeytortillamontes`) y en `openingHours` de Restaurant Guru.
- **Pedidos con carrito propio (estilo Jijonenca)**: `components/order/` (`CartProvider`, `ProductSheet`, `CartDrawer`, `OrderDock`) y `CartaBento` como listado con buscador/categorías. No se crean pedidos desde enlaces sueltos de WhatsApp: solo se abre un único WhatsApp al final con la solicitud completa y referencia `MT-XXXX` (pago en local al recoger). Botón cabecera «Pedido» con radio 12px como `.menu-toggle`. Dock inferior con Carta/Llamar/Cómo llegar/Pedido; flecha+WhatsApp flotantes y microbanner de cookies van por encima del dock.
- **`CustomMap.tsx`** — Mapa vectorial MapLibre GL v6 + OpenFreeMap (estilo `lib/maplibre-style.json`). Usa worker local en `public/maplibre/` con `setWorkerUrl` (re-copiar al actualizar versión de `maplibre-gl`). Pin con logo Montes.
- **`lib/features.ts`** — Feature flags. Lee de Edge Config en prod, de `.env.local` en dev. NO añadir lógica de negocio aquí.
- **`lib/temporada.ts`** — Calcula Pascua (algoritmo Gregoriano Anónimo). No tocar el algoritmo.
- **`lib/types.ts`** — Tipos TypeScript. `esTemporada?: boolean` = no reservable. `Encargo`, `LineaEncargo`, `EstadoEncargo` ya implementados.
- **`lib/horario.ts`** — Horario mar–dom 07:00–14:00 (lunes cerrado) Europe/Madrid. Validación en Edge Runtime.
- **`lib/kv.ts`** — Stock atómico con Vercel KV. `MAX_TORTILLAS_DIA = 8`. Helpers de encargos incluidos.
- **`lib/encargos.ts`** — Lógica de encargos: validación Zod, regla 48h, cálculo total servidor, emails Resend.
- **`app/api/encargos/route.ts`** — POST Edge Runtime para crear encargos.
- **`components/encargo/`** — Wizard completo: catálogo, resumen, formulario, confirmación.

---

## Sistema de Feature Flags

### Cómo funciona (estado actual: pedidos por WhatsApp)

La landing ya **no usa `featureEncargos`**: todos los botones de pedido abren WhatsApp directamente (mensaje pre-rellenado, sin pasarela ni pago online; se paga al recoger en el local). `/encargo` redirige a `/#carta` y el `DemoSwitch` ya no se renderiza en home.

El flag `featureEncargos` solo se conserva como referencia del código legacy del wizard. Cuando está `false` (defecto):
- `/encargo` **redirige a WhatsApp** (independientemente del flag)
- La API `/api/encargos` existe en el código pero la web no la enlaza

### Activar en producción (sin redeploy)
```
Dashboard Vercel → Storage → Edge Config → Editar JSON
Añadir: { "featureEncargos": true }
```
Activo en ~5 segundos. Sin tocar código, sin redeploy.

### Activar en desarrollo local
```bash
# .env.local
FEATURE_ENCARGOS=true
```

---

## Hoja de ruta por fases

### ✅ FASE 1 — Landing editorial (REDISEÑADA)
- Header sticky (`SiteHeader`) + hero full-screen con vídeo real de café (`HeroVideo`, pausa y `prefers-reduced-motion`)
- Carta bento con filtros y precios reales (`CartaBento`) y origen en zigzag (`OriginStory`)
- Marquee infinito de reseñas (`ReviewsMarquee`, botón de pausa accesible)
- Mapa con horario mar–dom 07:00–14:00, lunes cerrado (`LocationHours`), más sección protagonista de desayunos, CTA final (`FinalCTA`), footer completo y `/legal`
- Marca unificada Café & Tortilla Montes; contacto C/ Postas 2 · 633 77 11 63; fuentes Cormorant Garamond + Manrope autoalojadas (guía visual: carta oficial de Google Maps)
- Acento único dorado antiguo `#DDA94B` (champán `#F0DCB4` solo para precios/wordmark) sobre fondos espresso; contraste WCAG AA verificado con axe-core (0 violaciones)

**Indexación bloqueada en prelanzamiento:** `robots.index = false` en `app/layout.tsx` y `disallow: '/'` en `app/robots.ts`. Desbloquear solo al confirmar dominio definitivo (`NEXT_PUBLIC_SITE_URL`, por defecto `https://tortillasmontes.es`).

---

### ✅ FASE 2 — Sistema de Encargos (COMPLETADA)

> **Plan detallado en [`FASE2.md`](./FASE2.md)** — tipos, KV schema, API spec, árbol de componentes, emails, reglas de negocio y checklist completo.

**Activación:** cambiar `featureEncargos = true` en Edge Config (sin redeploy).

#### Fase 2A ✅ — Tipos + Storage + API
- `lib/types.ts` — `LineaEncargo`, `Encargo`, `EstadoEncargo`, `CrearEncargoInput`, `CrearEncargoResponse`
- `lib/kv.ts` — keys `encargo:*`, helpers `guardarEncargo()`, `getEncargo()`, `getEncargosPorFecha()`
- `lib/encargos.ts` — validación Zod, regla 48h (date-fns-tz), total en servidor, emails Resend
- `app/api/encargos/route.ts` — POST Edge Runtime

Reglas de negocio implementadas:
- Mínimo **48h de antelación** (zona Europe/Madrid)
- Máximo **30 días** en el futuro
- Slots de recogida: **08:00 – 13:30**
- Total siempre recalculado en servidor

#### Fase 2B ✅ — Cart UI
- `EncargoWizard.tsx` — shell con `useReducer`, 4 stages, progress bar, layout desktop/mobile
- `TortillaLineaCard.tsx` — stepper mediana + grande, subtotal en vivo
- `CatalogoPedido.tsx` — grid de cards
- `ResumenEncargo.tsx` — sidebar sticky (desktop) + vista resumen (stage 1)
- `CartDrawerMobile.tsx` — barra flotante + cajón Framer Motion slide-up

#### Fase 2C ✅ — Formulario + Confirmación
- `FormDatosContacto.tsx` — nombre, teléfono, email con validación inline
- `PickerFechaEncargo.tsx` — calendario hoy+2 hasta hoy+30, estilo CalendarioSemana
- `PickerHoraEncargo.tsx` — slots 08:00 a 13:30
- `StepDatos.tsx` — compone form + pickers + llamada a API
- `ConfirmacionEncargo.tsx` — ID encargo, tabla, botón WhatsApp deep link, descarga .ics

#### Fase 2D ✅ — Emails (incluidos en 2A)
- Email admin: `Nuevo encargo — [Nombre] · [Fecha] [Hora]`
- Email cliente: `¡Encargo confirmado! — Recogida el [Fecha]`
- Ambos en `lib/encargos.ts`, fire & forget (no bloquea la respuesta)

---

## Paleta de colores

| Uso | Color |
|-----|-------|
| Fondo espresso | `#140C06` |
| Superficie madera | `#1E140B` / `#281A0F` |
| Texto principal | `#F5EBD8` |
| Texto secundario AA | `#D1C0A4` |
| Dorado champán (precios/wordmark) | `#F0DCB4` |
| Acento único dorado antiguo | `#DDA94B` (hover `#EBC067`) |
| Texto sobre acento | `#1A1006` |
| Borde sutil / destacado | `rgba(221,169,75,0.2)` / `rgba(221,169,75,0.42)` |

## Imágenes

- Formato: **WebP** en `/public/tortillas/`
- Convertir: `npm install sharp` → convertir → `npm uninstall sharp` → `pnpm install`
- **No dejar `sharp` en `package.json`** — Vercel usa pnpm y el lockfile se desincroniza

## Reglas importantes

- **No usar PowerShell** — usar CMD (GPO corporativa bloquea scripts).
- **Home usa los componentes nuevos de `components/ui/`** (`SiteHeader`, `HeroVideo`, `CartaBento`, `OriginStory`, `ReviewsMarquee`, `LocationHours`, `FinalCTA`, `SiteFooter`). `Hero3D`, `BentoCatalogo` y demás componentes antiguos quedan sin usar en home.
- **No modificar el algoritmo de Pascua** en `lib/temporada.ts`.
- **No añadir `sharp` a `package.json`** — ver sección Imágenes.
- `.mcp.json` y `.claude/settings.local.json` en `.gitignore` — contienen tokens.
- **Archivos sensibles y git**: estar en `.gitignore` no retira un archivo que ya fue commiteado. Si eso ocurre, ejecutar `git rm --cached <archivo>` y hacer commit. El historial anterior seguirá teniendo el token — rotar la clave inmediatamente en ese caso.
- **Commits**: no incluir línea `Co-Authored-By: Claude` en los mensajes de commit.

## Deploy

- Rama `main` → Vercel (auto-deploy).
- Vercel usa **pnpm**. Si instalas algo con npm, ejecuta `pnpm install` antes del push.

## Archivos sensibles

| Archivo | Contenido | En git |
|---------|-----------|--------|
| `.env.local` | Variables de entorno | No |
| `.mcp.json` | Token API nano-banana MCP | No |
| `.claude/settings.local.json` | Config local Claude Code | No |

## Cookies / Google Analytics y patrocinio

- Nunca cargar `gtag.js` sin consentimiento: el consentimiento por defecto está en `<head>` (`app/layout.tsx`) en `denied` (Consent Mode v2). `components/ui/CookieConsent.tsx` gestiona aceptar/rechazar/guardar (`montes_cookie_consent`) y abrir el aviso desde `CookieSettingsTrigger` (evento `montes:open-cookie-settings`).
- Los CTAs no llevan flechas (quitar `arrow` en `CtaLink` y SVG en `.card-action`).
- Banda final estática de patrocinio `components/ui/SponsorBand.tsx` («Web patrocinada por webpc.es», enlace a `https://webpc.es`).
