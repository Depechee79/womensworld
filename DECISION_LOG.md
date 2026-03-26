# Decision Log — Womensworld by Johana Osorio

> Registro de todas las decisiones tomadas durante el brainstorming.
> Fecha: 26 marzo 2026

---

## D-001: Objetivos del sitio
- **Decisión**: Los 4 objetivos simultáneamente (captación directa + credencial profesional + marca personal + plataforma completa)
- **Alternativas**: Solo portfolio estático, solo e-commerce, solo marca
- **Razón**: Johana necesita una plataforma integral que cubra todos los frentes de su negocio

## D-002: Idiomas
- **Decisión**: Trilingüe ES/EN/CAT con i18n completo
- **Alternativas**: Solo español, bilingüe ES/EN
- **Razón**: Barcelona requiere catalán para posicionamiento local, inglés para turistas y sector moda internacional

## D-003: Stack tecnológico
- **Decisión**: Next.js 15 + Sanity CMS + Stripe + GSAP + Lenis (Opción A)
- **Alternativas**: Astro 5 + Decap CMS (Opción B), Nuxt 4 + Storyblok (Opción C)
- **Razón**: Stack idéntico a la referencia gsproductions.co.za. Vercel como hosting natural. Sanity tiene visual editing para no-técnicos. GSAP + Lenis es el estándar Awwwards. Free tiers generosos.

## D-004: Hosting
- **Decisión**: Vercel free tier como provisional
- **Alternativas**: Firebase Hosting, Netlify, AWS
- **Razón**: Perfecto para Next.js, free tier generoso, deploy automático, preview deployments

## D-005: Mobile first
- **Decisión**: Mobile first obligatorio en todo el diseño y desarrollo
- **Razón**: El 90% de las clientas potenciales de Johana navegan desde móvil (Instagram → web)

## D-006: Secciones del sitio
- **Decisión**: 8 secciones base + prensa + para-profesionales + localidades SEO + recursos
- **Razón**: Cubre los 4 objetivos. Las secciones extra (prensa, localidades, recursos) son diferenciadores de conversión y SEO

## D-007: Reservas + Tienda
- **Decisión**: Sistema completo de reservas online + tienda con productos/gift cards/packs
- **Alternativas**: Solo formulario de contacto, solo tienda sin reservas
- **Razón**: Maximiza conversión y autonomía del negocio. Reduce trabajo manual de Johana.

## D-008: Sistema de comunicaciones
- **Decisión**: 9 emails + 6 WhatsApp + 5 notificaciones admin + PDF presupuestos
- **Razón**: Automatiza el ciclo completo cliente (reserva → servicio → review). Ahorra tiempo a Johana.

## D-009: Páginas de localización SEO
- **Decisión**: Páginas programáticas por ciudad (/maquilladora-novias-[ciudad])
- **Razón**: Johana se desplaza para eventos. Cada ciudad es una keyword de búsqueda. SEO programático escala sin esfuerzo.

## D-010: Lulú Nina
- **Decisión**: Sección dedicada para la Pomerania co-model
- **Razón**: Diferenciador único de marca. Genera engagement y es memorable.

## D-011: CMS para gestión sin código
- **Decisión**: Sanity con visual editing
- **Alternativas**: WordPress, Contentful, Strapi
- **Razón**: Johana no es técnica. Sanity permite editar contenido visualmente. Free tier generoso (3 usuarios, 500K API calls/mes).

## D-012: Features de conversión
- **Decisión**: WhatsApp CTA flotante, booking sticky, social proof, urgencia calendario, lead magnet, programa referidos
- **Razón**: Sube el proyecto de "portfolio bonito" a "máquina de captar clientas". Cada feature tiene ROI demostrado.

## D-013: Documentación tipo contratos
- **Decisión**: 14 contratos + 3 referencias como source of truth
- **Razón**: Mantiene calidad consistente, evita derivas, permite handoff entre sesiones sin pérdida de contexto

## D-014: Skills custom del proyecto
- **Decisión**: 4 skills (/design-system, /sanity-guide, /inspector, /scanner)
- **Razón**: Equivalentes a los skills EMDG pero adaptados a este proyecto. Automatizan verificación y mantienen estándares.

## D-015: Referencia visual
- **Decisión**: gsproductions.co.za (Gavin Schneider Productions, Awwwards winner)
- **Razón**: Estética editorial, minimal, cinematográfica. Sistema de parallax, smooth scroll y animaciones que encaja perfectamente con el mundo beauty/makeup.

---

*Generado durante sesión de brainstorming · 26 marzo 2026*
