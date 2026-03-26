# Briefing del Proyecto — Womensworld

## Qué es esto

Una amiga mía, Johana Osorio, es maquilladora profesional en Barcelona. Lleva años en el sector de la belleza — se formó como estilista en Colombia, se vino a Europa, montó su propio negocio de moda, peluquería y estética durante cuatro años, y entre otras cosas fue la maquilladora de Miss Global España, Raquel Robles, acompañándola en sesiones fotográficas, entrevistas y eventos.

Ahora trabaja de forma más personalizada y exclusiva, ofreciendo servicios a domicilio. Vive en Barcelona, en el Eixample, pero se desplaza para bodas y eventos por toda España. Su Instagram es @Womensworld.bcn, su teléfono el 644147783, y su email Elpoderfemenino29@gmail.com.

Tiene un detalle especial que la diferencia de cualquier otra maquilladora: su Pomerania, Lulú Nina, participa como co-model en sesiones fotográficas y ha salido en revistas acompañando a modelos. Es un diferenciador de marca brutal que hay que aprovechar.

Me ha pedido que le haga un portfolio web. Pero no quiero hacer un portfolio cualquiera. Quiero hacer algo de nivel Awwwards, algo que cuando lo veas digas "esto es otra liga". Sofisticado, elegante, con efectos y transiciones que enamoren, con animaciones suaves y cinematográficas, pero sin sacrificar velocidad ni usabilidad. El mundo del makeup y la estética merece una web que esté a la altura visual.

## La referencia visual

He encontrado un sitio que me encanta como referencia: gsproductions.co.za, de Gavin Schneider Productions, un ganador de Awwwards. Me gusta todo de ese sitio: el smooth scroll con Lenis, el parallax en las imágenes, las animaciones de entrada con clip-path, el sistema tipográfico fluido que se adapta al viewport, la navegación fija con mix-blend-mode difference que se ve sobre cualquier fondo, el grid de 12 columnas, las transiciones entre páginas. He extraído todo el design system de ese sitio (está en el archivo styleWeb.md) con los tokens exactos, las easing curves, las clases de animación, todo.

No quiero copiar ese sitio, quiero usar su nivel de calidad y sofisticación como referencia para crear algo original que encaje con el mundo beauty y makeup.

## La referencia organizativa

Tengo otro proyecto, El Menú Del Grupo (EMDG), que es una aplicación de gestión de menús grupales en restaurantes. Ese proyecto tiene una organización documental brutal: un CLAUDE.md como constitución del proyecto, 11 contratos que son source of truth de cada área (visual, UX, Firebase, producto, testing...), reglas auto-load en .claude/rules/ que se cargan según el tipo de archivo que toquas, skills custom del proyecto, un backlog, un índice de documentación, handoffs de sesión, auditorías...

Quiero esa misma calidad organizativa para el proyecto de Johana, pero adaptada. EMDG es un monorepo con 3 aplicaciones React + Firebase + Stripe. Esto es un portfolio web con tienda y reservas — el stack es diferente, las necesidades son diferentes, pero el nivel de rigor documental tiene que ser el mismo.

No quiero copiar los contratos de EMDG, quiero diseñar los contratos óptimos desde cero para ESTE proyecto, pensando en las mejores prácticas 2026, en la reutilización de estilos, funciones, organismos y módulos.

## Qué tiene que hacer la web

Tiene que cumplir cuatro objetivos a la vez, no uno solo:

1. **Captar clientas directas** — que una novia o cualquier mujer que busque maquillaje profesional en Barcelona encuentre el sitio, vea el trabajo de Johana, y contacte para reservar.

2. **Servir como tarjeta de presentación profesional** — para que Johana pueda enviar el link a hoteles, fotógrafos y colaboradores como credencial de su trabajo. Que vean calidad.

3. **Construir marca personal** — posicionar "Womensworld" como marca, con contenido, blog, presencia. No solo un portfolio estático sino una plataforma viva.

4. **Plataforma completa de negocio** — con tienda online donde vender productos de belleza, gift cards y packs, y con un sistema de reservas de citas donde las clientas puedan reservar directamente sin tener que llamar.

## Idiomas

Trilingüe: español, inglés y catalán. Las tres lenguas completas con i18n, no traducciones a medias. Español porque es la lengua principal de Johana y la mayoría de clientas. Inglés porque trabaja con turistas en hoteles y el mundo de la moda es internacional. Catalán porque está en Barcelona y el posicionamiento local lo requiere.

## Mobile first

Esto es fundamental. El 90% de las clientas potenciales de Johana llegan desde Instagram al móvil. La experiencia móvil tiene que ser impecable, la primera que se diseña, no una adaptación del desktop.

## Las secciones de la web

- **Home** — una primera impresión cinematográfica, con un hero fullscreen que impacte, highlights del portfolio, servicios destacados, testimonios, CTAs claros.

- **Sobre mí** — la historia de Johana: cómo empezó en Colombia, su viaje a Europa, los cuatro años con su negocio, la experiencia con Miss Global España, su filosofía de que cada rostro es un lienzo único. Que se sienta cercana y profesional.

- **Portfolio / Galería** — sus trabajos organizados por categorías (novias, editorial, moda, hoteles). Con filtros animados, lightbox para ver en grande, lazy loading. Cada proyecto puede tener su propia página con detalles. Las 28 fotos que tengo son el material inicial.

- **Servicios** — los tres bloques principales:
  - Novias: prueba de maquillaje, maquillaje del día, desplazamiento, damas de honor, acompañamiento y retoques
  - Fotografía y moda: maquillaje para sesiones, preparación de modelo, acompañamiento durante shooting, retoques
  - Hoteles a domicilio: maquillaje, peinados, hidratación capilar, coloración, dirigido a empresarias, turistas, invitadas a eventos
  - Además incluye máscara LED facial como cortesía

- **Testimonios** — reseñas de clientas reales. Tienen que verse auténticas y con credibilidad.

- **Blog** — para SEO y para construir marca. Artículos sobre belleza, tips de maquillaje, behind the scenes, tendencias. Empieza vacío pero hay que tener la infraestructura lista.

- **Contacto** — formulario, botón de WhatsApp directo, enlace a Instagram, email, ubicación en mapa (Barcelona, Eixample).

- **Lulú Nina** — sección dedicada a la Pomerania co-model. Es un diferenciador de marca único. Fotos, bio, apariciones en revistas y sesiones.

- **Prensa y medios** — la experiencia con Miss Global España, cualquier aparición en medios, colaboraciones destacadas. Es un credencial potente.

- **Para profesionales** — una sección pensada para hoteles y fotógrafos que quieran contratarla. Con un kit de prensa descargable (PDF con fotos HD + bio), propuesta de colaboración, certificaciones si las tiene.

- **Localidades** — páginas de SEO programático por cada ciudad donde Johana se desplaza: Barcelona, Sitges, Tarragona, Girona, Costa Brava... Cada una es una keyword de búsqueda ("maquilladora novias Sitges"). Se generan automáticamente desde el CMS.

- **Recursos** — lead magnets tipo "5 errores que cometen las novias con el maquillaje", guías gratuitas que se descargan a cambio del email. Para construir lista de newsletter.

- **Tienda** — productos de belleza, gift cards, packs de servicios. Con carrito, checkout Stripe, confirmaciones por email.

- **Reservas** — calendario donde las clientas pueden ver disponibilidad y reservar directamente. Integrado con Cal.com o sistema propio.

- **Legal** — política de privacidad, política de cookies con banner y gestión de consentimiento, aviso legal. Todo en 3 idiomas. RGPD obligatorio en España.

## Cosas que van más allá del contenido

Hay muchas cosas que marcan la diferencia entre un portfolio bonito y un negocio digital que funciona:

**Conversión:**
- Un botón flotante de WhatsApp siempre visible en móvil, porque es el canal natural de Johana
- Un botón sticky de "Reservar ahora" en el header que nunca desaparezca
- Social proof: contadores de bodas realizadas, clientas atendidas
- Urgencia real: mostrar disponibilidad del calendario ("Solo quedan 3 sábados en junio")
- Un lead magnet que capture emails
- Google Reviews widget con las reseñas reales
- Instagram feed embebido para contenido fresco sin esfuerzo extra
- Programa de referidos: "Recomienda a una amiga, ambas recibís 10% descuento"

**SEO que nadie hace bien en este sector:**
- Páginas de localización para cada ciudad donde se desplaza
- Blog con intención de búsqueda real ("cuánto cuesta una maquilladora de novia en Barcelona")
- Google Business Profile integrado
- Schema markup de LocalBusiness + BeautySalon para rich results
- Keywords en los tres idiomas: "maquilladora novias barcelona", "makeup artist barcelona", "maquillatge nuvia barcelona"
- Long tail: "mejor maquilladora bodas cataluña", "servicio belleza hotel barcelona"

**Automatizaciones que ahorran tiempo a Johana:**
- Email automático cuando alguien reserva (con confirmación y qué preparar antes de la cita)
- Recordatorio 24 horas antes por email o WhatsApp
- Solicitud automática de reseña 48 horas después del servicio
- Recordatorio semanal a Johana de subir fotos nuevas al portfolio

**Analítica:**
- Heatmaps con Hotjar (gratis) para ver dónde hacen click las visitas
- Funnel de conversión: medir visita → reserva → servicio completado
- Attribution: saber si la clienta vino por Google, Instagram o recomendación
- Google Analytics 4 + Vercel Analytics

## El sistema de comunicaciones

Esto es muy importante. No es solo la web. Es todo el sistema de comunicación con las clientas:

**Emails (9 templates):**
1. Confirmación de reserva — fecha, hora, servicio, qué preparar, dirección
2. Recordatorio 24h antes
3. Post-servicio (48h después) — agradecimiento + pedir review en Google + compartir fotos
4. Confirmación de compra en tienda — producto, tracking, entrega
5. Bienvenida newsletter — lead magnet adjunto + presentación de Johana
6. Newsletter periódica — tips, behind the scenes, ofertas
7. Recuperación de carrito abandonado — recordatorio + posible descuento
8. Gift card enviada — código + diseño bonito para reenviar
9. Solicitud de reseña — link directo a Google Reviews

**WhatsApp (6 templates):**
1. Confirmación de reserva
2. Recordatorio 24h
3. Recordatorio 2h
4. Seguimiento post-servicio ("Qué tal quedó todo?")
5. Respuesta automática fuera de horario
6. Presupuesto (con PDF adjunto auto-generado con branding)

**Notificaciones para Johana (5):**
1. Nueva reserva (email + WhatsApp)
2. Nuevo pedido en tienda
3. Nuevo mensaje de contacto
4. Nueva review en Google
5. Recordatorio semanal de subir fotos

Todos los emails llevan branding Womensworld — misma paleta, tipografía y tono que la web. Responsive porque el 90% se leen en móvil. Footer legal con RGPD y link de baja. Los WhatsApp son texto con emojis (limitación API) pero los presupuestos incluyen PDF profesional auto-generado.

## El stack técnico

Después de evaluar tres opciones, elegimos:

- **Next.js 15** con App Router, Server Components e ISR — es el framework de la referencia visual y el mejor para SEO + rendimiento
- **Tailwind CSS v4** + CSS Modules para animaciones complejas
- **GSAP** (ScrollTrigger, SplitText) + **Lenis** (smooth scroll) + **Framer Motion** — la combinación que usan el 80% de sitios Awwwards
- **Sanity v3** como CMS headless — visual editing para que Johana pueda actualizar contenido sin tocar código, free tier generoso
- **next-intl** para los 3 idiomas con routing por prefijo (/es, /en, /ca)
- **Stripe** para pagos (checkout, gift cards, packs)
- **Cal.com** embebido o sistema propio para reservas
- **React Email + Resend** para emails transaccionales
- **Vercel** como hosting provisional gratuito (perfecto para Next.js)
- **Vitest + Playwright** para testing
- **Google Analytics 4 + Vercel Analytics + Hotjar** para analítica

## La documentación

Quiero una base documental sólida con contratos que sean source of truth de cada área:

1. **Contrato Visual** — paleta de colores (tonos beauty: rosados, nudes, dorados + neutrales elegantes), tipografía, espaciado, sombras, todo el design system
2. **Contrato UX** — user flows, arquitectura de información, estados UI, navegación, mobile first
3. **Contrato de Animaciones** — catálogo GSAP (fadeUp, clipReveal, parallax, stagger, textSplit), Lenis config, easings, performance
4. **Contrato CMS** — schemas Sanity, relaciones, queries GROQ, estrategia i18n en contenido
5. **Contrato SEO** — keywords por idioma, schema markup, sitemap, Google Business, páginas de localización
6. **Contrato E-commerce** — Stripe, productos, reservas, carrito, gift cards, referidos, cancelaciones
7. **Contrato Performance** — Core Web Vitals verdes (LCP <2.5s, CLS <0.1, INP <200ms), budgets de bundle, optimización imágenes
8. **Contrato Deployment** — Vercel config, CI/CD, variables de entorno, dominio, rollback
9. **Contrato i18n** — configuración next-intl, archivos de traducción, SEO por idioma, formateo local
10. **Contrato Legal** — RGPD, LSSI-CE, cookies, privacidad, condiciones de venta, todo en 3 idiomas
11. **Contrato Accesibilidad** — WCAG 2.2 AA, contraste, focus, alt text, navegación por teclado
12. **Contrato Comunicaciones** — todos los templates de email, WhatsApp y notificaciones con copy por idioma
13. **Spec Email Templates** — diseño visual de cada email
14. **Spec WhatsApp Flows** — flujos conversacionales completos

Más documentos de referencia:
- **Brand Brief** — marca Womensworld, misión, voz, tono, audiencia, posicionamiento
- **Content Map** — qué contenido necesita cada sección, copy, FAQs
- **Keyword Research** — investigación de keywords por idioma, servicio y localidad
- **Docs Index** — índice navegable de toda la documentación
- **Backlog** — fases del proyecto, estado, tareas pendientes

## La configuración de Claude Code

Quiero que el proyecto tenga su propia configuración de Claude Code optimizada:

- **CLAUDE.md** como constitución del proyecto (menos de 2.500 tokens para que no se pierda en el contexto)
- **4 reglas auto-load** en .claude/rules/ que se cargan automáticamente según el tipo de archivo que estés tocando (regla suprema para todo, frontend para .tsx/.ts, Sanity para schemas, SEO para páginas)
- **4 skills custom** del proyecto: /design-system (catálogo de componentes y tokens), /sanity-guide (schemas y queries), /inspector (verificación con Playwright de todas las páginas), /scanner (auditoría de calidad contra contratos)
- **settings.json** con los permisos configurados para pnpm, git, npx, y protección de .env

## Lo que NO es este proyecto

- No es un monorepo de múltiples aplicaciones como EMDG
- No es un MVP rápido — es un sitio premium desde el día 1
- No se sacrifica rendimiento por estética ni estética por rendimiento
- No es un template genérico de portfolio con diseño de IA — tiene que tener personalidad propia
- No tiene backend propio — Sanity es el CMS, Stripe los pagos, Cal.com las reservas, Resend los emails

## Requisitos técnicos no negociables

- TypeScript strict en todo: cero `any`, cero `@ts-ignore`, cero `as unknown as X`
- Core Web Vitals verdes en producción
- Mobile first: diseño para móvil primero, luego se adapta a tablet y desktop
- Cero console.log en código final
- Cero strings hardcodeados visibles — todo desde archivos de traducción i18n
- Error handling completo con try/catch en operaciones async
- Loading states en toda operación que tenga latencia
- Accesibilidad WCAG 2.2 AA (contraste, focus, alt text, aria-labels)
- Commits descriptivos en español con formato convencional
- Solo rama main, siempre en estado deployable
- Calidad 10/10 o no se entrega

## El material que tengo

- **28 fotos profesionales** en la carpeta pictures/ — novias con velo (close-ups preciosos), glamour, fashion, estudio con ring light, modelos diversas. Calidad alta.
- **PDF del portafolio** — biografía completa de Johana, todos sus servicios detallados, datos de contacto
- **styleWeb.md** — el design system completo extraído de gsproductions.co.za con tokens, animaciones, estructura HTML, todo

## Cómo quiero trabajar

Primero la base documental completa. Contratos, reglas, skills, CLAUDE.md, estructura. Todo documentado y definido antes de escribir una sola línea de código.

Después, fase por fase: infraestructura, design system, CMS, páginas, funcionalidades, comunicaciones, SEO, legal, testing, deploy.

Cada fase se planifica antes de ejecutarse. Se verifica antes de declararse completada. Se commitea con mensaje descriptivo. Se documenta.

Nivel Awwwards. Sin atajos. Sin genéricos. Que Johana abra su web y se le caigan las lágrimas de lo bonita que es.

---

*Briefing escrito el 26 de marzo de 2026*
*Proyecto para: Johana Osorio — Womensworld*
*Desarrollado por: Aitor*
