# HANDOFF — Sesion #2 → Sesion #3

## Titulo de sesion: Fases 4+5+6 completas — CMS + Funcionalidades + Visual GSP (26 marzo 2026)

## Estado al cerrar

### Build
- `pnpm type-check`: OK, 0 errores
- `pnpm build`: OK, 0 errores, 54 paginas generadas
- 22 rutas (17 paginas + /studio + /api/contact + /api/revalidate + robots + sitemap)
- Dev server: `pnpm dev` → http://localhost:3000/es
- Studio: http://localhost:3000/studio

### Git
```
93c272a feat: refinamiento visual GSP — parallax, clip-path, spacing cinematografico
d1666a0 feat: componentes animacion avanzada GSP + tipografia dramatica
eda1efc feat: schema markup JSON-LD en home, servicios y contacto
574eb2c feat: integracion Cal.com en pagina de reservas
10aa31e feat: formulario contacto funcional con Resend API
00e38b9 feat(sanity): paginas conectadas a datos reales del CMS
57489ee feat(sanity): script seed con 28 fotos y contenido inicial
59c2573 feat(sanity): webhook revalidacion ISR con tag-based purge
e2d8de5 feat(sanity): client, queries GROQ tipadas, fetch ISR, tipos TS
715d09d feat(sanity): 6 schemas tipados + studio embebido + desk structure
a3ef0ab feat(sanity): instalar dependencias y configuracion base
```

### Que esta hecho (sesion #2)

**Fase 4 — Sanity CMS:**
- 6 schemas: portfolio, service, testimonial, pressItem, siteSettings (singleton), luluNina
- Studio embebido en /studio con desk structure y singletons
- Client next-sanity + urlFor helper
- 9 queries GROQ tipadas (portfolio list/featured/category/detail, services, testimonials, press, settings, lulu)
- Wrapper sanityFetch<T> con ISR tag-based revalidation
- Webhook POST /api/revalidate con tag-map por tipo de documento
- Script seed: 28 fotos subidas, 4 portfolios, 4 servicios, 3 testimonios, 3 prensa, siteSettings
- Todas las paginas conectadas a datos reales (Home, Portfolio, Servicios, Prensa, Lulu Nina)
- Fallbacks a placeholders cuando no hay datos
- Path alias @sanity/* en tsconfig

**Fase 5 — Funcionalidades:**
- API route POST /api/contact con zod validation + Resend email (template HTML inline)
- ContactForm conectado a API real (ya no es setTimeout placeholder)
- CalEmbed componente: iframe responsive con loading state, fallback sin URL
- JsonLd componente atom generico
- JSON-LD: LocalBusiness+BeautySalon (home), Service (servicios), contactPoint (contacto)

**Fase 6 — Refinamiento visual GSP:**
- ParallaxImage: GSAP ScrollTrigger scrub, height 111%, overflow clip
- ClipReveal: clip-path inset reveal 4 direcciones, 1.25s expo.out
- TextReveal: reveal por lineas con stagger 0.08s, power3.out
- LinkUnderline: underline gradient animado en hover
- Tipografia dramatica: hero clamp(3.25rem,9vw,7.5rem), display clamp(2.5rem,6vw,5rem)
- Spacing cinematografico: todas las secciones py-32/py-48 (antes py-24/py-32)
- Hero: animacion mas dramatica (y:50, duration:1, stagger:0.08, power3.out)
- PortfolioPreview: ParallaxImage + ClipReveal en grid editorial
- ServicesPreview + Testimonials + CTA: ClipReveal, spacing cinematografico
- Footer: LinkUnderline en links externos

### Que NO esta hecho
- Fase 7: Testing E2E (Playwright, Lighthouse)
- Fase 8: Deploy Vercel
- Filtrado interactivo en portfolio (pills son estaticas)
- Pagina de detalle de portfolio individual (/portfolio/[slug])
- Contenido EN y CA en Sanity (solo ES tiene seed)
- API key real de Resend (placeholder en .env.local)
- URL real de Cal.com (CalEmbed muestra fallback)
- Contenido legal real (placeholder generico)

### Cuentas y credenciales
- **Sanity:** projectId s6xdf11c, org owM2zfhVd, dataset production
- **GitHub:** womensworldbcn/womensworld (repo creado, NO conectado al repo local aun)
- **Vercel:** cuenta womensworldbcn, Pro Trial 14 dias, sin proyectos
- **Sanity API token:** en .env.local (SANITY_API_WRITE_TOKEN) — Editor permissions

### Acciones pendientes de Aitor
1. Crear cuenta Resend (resend.com) y reemplazar `re_placeholder_key` en .env.local
2. Crear cuenta Cal.com y configurar URL de reservas en Sanity siteSettings
3. Conectar repo local con GitHub remote (`git remote add origin ...`)
4. Conectar GitHub con Vercel para auto-deploy
5. Añadir variables de entorno en Vercel dashboard

### Proximas fases
1. **Fase 7: Testing** — Playwright smoke tests, Lighthouse audit
2. **Fase 8: Deploy** — Vercel, verificacion produccion
