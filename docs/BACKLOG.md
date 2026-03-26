# BACKLOG — Womensworld

> Estado del proyecto, fases, tareas, decisiones.
> Actualizar al completar cada fase/tarea.

## Estado general

| Fase | Estado | Descripcion |
|------|--------|-------------|
| **Fase 0** | ✅ Completada | Infraestructura: git, .claude/, docs |
| **Fase 1** | 🔲 Pendiente | Next.js + dependencias + estructura |
| **Fase 2** | 🔲 Pendiente | Design system + tokens + componentes base |
| **Fase 3** | 🔲 Pendiente | Sanity CMS: schemas + studio + contenido seed |
| **Fase 4** | 🔲 Pendiente | Paginas completas: Home, Portfolio, Servicios, etc. |
| **Fase 5** | 🔲 Pendiente | Funcionalidades: contacto, WhatsApp, Cal.com |
| **Fase 6** | 🔲 Pendiente | i18n: traducciones completas ES/EN/CA |
| **Fase 7** | 🔲 Pendiente | SEO: metadata, schema markup, sitemap |
| **Fase 8** | 🔲 Pendiente | Legal: RGPD, cookies, textos legales |
| **Fase 9** | 🔲 Pendiente | Testing: E2E, Lighthouse, cross-browser |
| **Fase 10** | 🔲 Pendiente | Deploy: Vercel, dominio, verificacion |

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

## Decisiones tomadas

| Decision | Elegido | Descartado | Razon |
|----------|---------|------------|-------|
| Animaciones | GSAP + Lenis | Framer Motion | Redundante, +32KB innecesarios |
| Text splitting | Splitting (MIT) | GSAP SplitText | SplitText requiere licencia pago |
| Smooth scroll | Lenis (lenis) | @studio-freight/lenis | Package deprecado, migrado a lenis |
| Heatmaps | Microsoft Clarity | Hotjar | Clarity gratis ilimitado, Hotjar free 35 sesiones/dia |
| Reviews | Sanity (manual) | Google Places API | API tiene coste, manual da control visual total |
| Instagram feed | Sanity (manual) | Instagram API | API restringida, manual mas fiable |
| Reservas | Cal.com free tier | Custom con Google Calendar | Cal.com gratis, menos desarrollo, disponibilidad real |
| Maps | OpenStreetMap / estatico | Google Maps | Google Maps requiere billing |
| Font display | Cormorant Garamond | Playfair Display | Mas elegante, menos sobreusada |
| Font body | Outfit | Inter | Mas moderna, mejor contraste con serif |
| Cookie consent | Custom componente | CookieBot / OneTrust | Gratis, control total, lightweight |
| Carousel | embla-carousel | Swiper | Mas ligero (~6KB vs ~40KB), mejor API |

## Dependencias del proyecto

### Bloqueantes (necesita Johana)
- [ ] Fotos originales HD (critico para calidad visual)
- [ ] Resenas reales de clientas
- [ ] Datos de negocio (anos, clientas atendidas)
- [ ] NIF/NIE para aviso legal
- [ ] Cuenta Cal.com configurada

### No bloqueantes (se avanza sin ellas)
- [ ] Dominio definitivo (se usa Vercel provisional)
- [ ] Precios orientativos (se pueden ocultar)
- [ ] Logo (se puede disenar despues)
- [ ] Fotos personales de Johana

## Notas de sesion

### Sesion #1 (26 marzo 2026)
- Revision completa del briefing y prompt
- Hallazgos criticos: 3 librerias animacion (reducido a 2), Lenis deprecado, fotos WhatsApp, scope enorme
- Decisiones de stack: GSAP+Lenis (sin Framer Motion), Splitting, Clarity, Cal.com free
- Creada base documental completa: CLAUDE.md, 4 rules, 4 skills, 9 contratos, 3 referencias
