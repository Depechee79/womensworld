# BACKLOG — Womensworld

> Estado del proyecto, fases, tareas, decisiones.
> Actualizar al completar cada fase/tarea.

## Estado general

| Fase | Estado | Descripcion |
|------|--------|-------------|
| **Fase 0** | ✅ Completada | Documentacion: git, .claude/ (rules, skills, settings), 9 contratos, 3 refs |
| **Fase 1** | ✅ Completada | Next.js 16 + Tailwind v4 tokens + next-intl 3 idiomas + providers + hooks |
| **Fase 2** | ✅ Completada | Componentes: Nav, Footer, Button, Spinner, ScrollReveal, CookieBanner, WhatsApp |
| **Fase 3** | ✅ Completada | Paginas: Home (Hero GSAP + 4 secciones), 15 rutas, ContactForm, i18n completo |
| **Fase 4** | ✅ Completada | Sanity CMS: 6 schemas, studio /studio, 28 fotos seed, queries GROQ, ISR webhook |
| **Fase 5** | ✅ Completada | Funcionalidades: API contacto (Resend), Cal.com embed, Schema JSON-LD |
| **Fase 6** | ✅ Completada | Refinamiento visual: ParallaxImage, ClipReveal, TextReveal, spacing GSP |
| **Fase 7** | ✅ Completada | Testing: 87 tests E2E Playwright (smoke, nav, home, portfolio, servicios, contacto, RGPD, SEO, a11y) |
| **Fase 8** | 🔄 En progreso | Deploy: GitHub remote conectado, pendiente push + Vercel import |

## Fases futuras (post-MVP)

| Fase | Estado | Descripcion |
|------|--------|-------------|
| **F-A** | 🔲 Futuro | Blog: infraestructura + primeros articulos |
| **F-B** | 🔲 Futuro | Tienda: Stripe + productos + gift cards |
| **F-C** | 🔲 Futuro | SEO programatico: localidades (Sitges, Tarragona...) |
| **F-D** | 🔲 Futuro | Email automations: Resend + templates |
| **F-E** | 🔲 Futuro | Newsletter: signup + campanas |
| **F-F** | 🔲 Futuro | Lead magnets: guias descargables |
| **F-G** | 🔲 Futuro | Programa de referidos |
| **F-H** | 🔲 Futuro | WhatsApp Business API |

## Commits del proyecto

| Hash | Mensaje | Sesion |
|------|---------|--------|
| `9d042a4` | feat: base documental completa del proyecto Womensworld | #1 |
| `99d9bfe` | feat: Fase 1 completa — Next.js 16 + Tailwind v4 + next-intl + providers | #1 |
| `313337d` | feat: Fase 2 — componentes base (Nav, Footer, atoms, CookieBanner, WhatsApp) | #1 |
| `a0df77f` | feat: Fase 3 — paginas completas con animaciones GSAP y formulario contacto | #1 |
| `693f135` | docs: handoff sesion #1 + backlog actualizado con estado real | #1 |
| `a3ef0ab` | feat(sanity): instalar dependencias y configuracion base | #2 |
| `715d09d` | feat(sanity): 6 schemas tipados + studio embebido + desk structure | #2 |
| `e2d8de5` | feat(sanity): client, queries GROQ tipadas, fetch ISR, tipos TS | #2 |
| `59c2573` | feat(sanity): webhook revalidacion ISR con tag-based purge | #2 |
| `57489ee` | feat(sanity): script seed con 28 fotos y contenido inicial | #2 |
| `00e38b9` | feat(sanity): paginas conectadas a datos reales del CMS | #2 |
| `10aa31e` | feat: formulario contacto funcional con Resend API | #2 |
| `574eb2c` | feat: integracion Cal.com en pagina de reservas | #2 |
| `eda1efc` | feat: schema markup JSON-LD en home, servicios y contacto | #2 |
| `d1666a0` | feat: componentes animacion avanzada GSP + tipografia dramatica | #2 |
| `93c272a` | feat: refinamiento visual GSP — parallax, clip-path, spacing cinematografico | #2 |

## Decisiones tomadas

| Decision | Elegido | Descartado | Razon |
|----------|---------|------------|-------|
| Framework | Next.js 16.2.1 (latest) | Next.js 15 | 16 era la version estable al instalar |
| React | 19.2.4 | — | Latest |
| TypeScript | 6.0.2 strict | — | noUncheckedIndexedAccess habilitado |
| Animaciones | GSAP + Lenis | Framer Motion | Redundante, +32KB innecesarios |
| Text splitting | Manual spans (Hero) | Splitting / GSAP SplitText | Mas simple para MVP, SplitText requiere licencia |
| Smooth scroll | Lenis (lenis) | @studio-freight/lenis | Package deprecado |
| Heatmaps | Microsoft Clarity | Hotjar | Clarity gratis ilimitado |
| Reviews | Sanity (manual) | Google Places API | API tiene coste |
| Instagram feed | Sanity (manual) | Instagram API | API restringida |
| Reservas | Cal.com free tier | Custom Google Calendar | Menos desarrollo |
| Maps | OpenStreetMap / estatico | Google Maps | Google Maps requiere billing |
| Font display | Cormorant Garamond | Playfair Display | Mas elegante |
| Font body | Outfit | Inter | Mejor contraste con serif |
| Cookie consent | Custom componente | CookieBot | Gratis, lightweight |
| Carousel | embla-carousel | Swiper | 6KB vs 40KB |
| Formulario | react-hook-form + zod | Formik | Mas ligero, mejor DX |
| Sanity image-url | @sanity/image-url v2 | — | Deprecation warning default export, migrar a createImageUrlBuilder futuro |

## Dependencias del proyecto

### Bloqueantes (necesita Johana)
- [ ] Resenas reales de clientas
- [ ] Datos de negocio (anos, clientas atendidas)
- [ ] NIF/NIE para aviso legal
- [ ] Cuenta Cal.com configurada
- [x] ~~Fotos originales HD~~ — 28 fotos subidas a Sanity (sesion #2)

### No bloqueantes (se avanza sin ellas)
- [ ] Dominio definitivo (se usa Vercel provisional)
- [ ] Precios orientativos (se pueden ocultar)
- [ ] Logo (se puede disenar despues)
- [ ] Fotos personales de Johana
- [ ] API key real Resend (placeholder en .env.local)

## Feedback de Aitor

### Sesion #1
- El sitio se ha desviado del estilo de referencia (gsproductions.co.za / styleWeb.md)
- Falta: parallax real en imagenes, tipografia fluida tipo GSP, spacing cinematografico
- Necesita refinamiento visual para acercarse al nivel Awwwards de la referencia
- Las fotos placeholder hacen imposible juzgar la calidad visual final

## Notas de sesion

### Sesion #2 — Fases 4+5+6 completas (26 marzo 2026)
- Fase 4: Sanity CMS completo (6 schemas, studio /studio, 28 fotos seed, queries GROQ tipadas, ISR webhook, paginas conectadas)
- Fase 5: Resend API contacto, Cal.com embed, JSON-LD (LocalBusiness+BeautySalon, Service, contactPoint)
- Fase 6: ParallaxImage, ClipReveal, TextReveal, LinkUnderline + tipografia dramatica + spacing cinematografico en todos los organismos
- Build: 22 rutas, 54 paginas, 0 errores TypeScript
- 11 commits, Sanity project s6xdf11c con 28 assets
- Pendiente: Fase 7 (E2E tests) + Fase 8 (deploy Vercel)

### Sesion #1 — Setup completo (26 marzo 2026)
- Revision briefing + prompt: 16 hallazgos criticos (3 librerias animacion, Lenis deprecado, fotos WhatsApp, scope enorme, etc.)
- Fase 0: 9 contratos + 4 rules + 4 skills + CLAUDE.md
- Fase 1: Next.js 16 + Tailwind v4 @theme tokens + next-intl routing traducido + 3 providers + 3 hooks
- Fase 2: 4 atoms + 4 molecules (Nav mix-blend-mode, Footer, CookieBanner RGPD, WhatsApp CTA)
- Fase 3: Hero GSAP (text reveal stagger) + 4 home sections + 15 paginas rutas + ContactForm
- Build: 17 rutas, 52 paginas (3 idiomas), 0 errores TypeScript
- 4 commits, ~12.000 lineas de codigo
