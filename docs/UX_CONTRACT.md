# CONTRATO UX — Womensworld

> Source of truth para navegacion, user flows, estados UI y arquitectura de informacion.
> Mobile first: todo se disena para 375px primero.

## 1. Arquitectura de informacion

### Navegacion principal (7 items max)
```
Portfolio | Servicios | Sobre Mi | Lulu Nina | Prensa | Contacto | [Reservar]
```
- "Reservar" es CTA primario (boton destacado, siempre visible)
- En movil: hamburger menu con transicion slide-from-right
- En desktop: nav horizontal fija top, mix-blend-mode: difference

### Mapa del sitio
```
/[locale]/                          → Home
/[locale]/portfolio/                → Portfolio (grid con filtros)
/[locale]/portfolio/[slug]/         → Proyecto individual
/[locale]/servicios/                → Overview servicios
/[locale]/servicios/novias/         → Detalle novias
/[locale]/servicios/fotografia/     → Detalle fotografia
/[locale]/servicios/hoteles/        → Detalle hoteles
/[locale]/servicios/led-facial/     → Detalle LED facial
/[locale]/sobre-mi/                 → Historia de Johana
/[locale]/lulu-nina/                → Seccion Lulu Nina
/[locale]/prensa/                   → Apariciones en medios
/[locale]/para-profesionales/       → Kit prensa para hoteles/fotografos
/[locale]/reservas/                 → Calendario Cal.com
/[locale]/contacto/                 → Formulario + WhatsApp + mapa
/[locale]/legal/privacidad/         → Politica de privacidad
/[locale]/legal/cookies/            → Politica de cookies
/[locale]/legal/aviso-legal/        → Aviso legal
```

### Slugs traducidos por idioma
| ES | EN | CA |
|----|----|----|
| /sobre-mi | /about | /sobre-mi |
| /servicios | /services | /serveis |
| /servicios/novias | /services/bridal | /serveis/nuvies |
| /servicios/fotografia | /services/photography | /serveis/fotografia |
| /servicios/hoteles | /services/hotels | /serveis/hotels |
| /servicios/led-facial | /services/led-facial | /serveis/led-facial |
| /prensa | /press | /premsa |
| /para-profesionales | /for-professionals | /per-a-professionals |
| /reservas | /booking | /reserves |
| /contacto | /contact | /contacte |
| /legal/privacidad | /legal/privacy | /legal/privacitat |
| /legal/cookies | /legal/cookies | /legal/cookies |
| /legal/aviso-legal | /legal/legal-notice | /legal/avis-legal |

## 2. User flows principales

### Flow 1: Novia busca maquilladora
```
Google "maquilladora novias barcelona"
  → Landing (Home o Servicios/Novias via SEO)
    → Ve portfolio de novias (filtro "Novias")
      → Le gusta el trabajo
        → Click "Reservar" (CTA sticky)
          → Cal.com: selecciona "Prueba de maquillaje"
            → Confirma fecha y hora
              → Email confirmacion automatico
```

### Flow 2: Fotografo busca MUA
```
Johana envia link de su web
  → Para Profesionales
    → Ve portfolio + prensa + credenciales
      → Descarga kit de prensa (PDF)
        → Contacta via formulario o WhatsApp
```

### Flow 3: Turista busca servicio en hotel
```
Google "beauty service hotel barcelona"
  → Servicios/Hoteles (SEO en ingles)
    → Ve servicios a domicilio
      → Click WhatsApp (CTA floating)
        → Mensaje pre-filled: "Hi, I'd like to book..."
```

## 3. Navegacion

### Header (fixed, siempre visible)
- **Desktop**: nav horizontal, logo izquierda, links centro-derecha, CTA "Reservar" derecha
- **Movil**: logo izquierda, hamburger derecha, CTA "Reservar" como pill pequeno
- **Efecto**: mix-blend-mode: difference (texto blanco que se adapta al fondo)
- **Scroll behavior**: visible siempre, sin hide-on-scroll (el CTA debe estar siempre accesible)
- **Transicion**: al abrir menu movil, overlay fullscreen con links animados stagger

### Language switcher
- Posicion: dentro del menu (movil) o final del nav (desktop)
- Formato: ES | EN | CA (3 letras, separadas por pipe)
- Activo: peso bold + underline
- Click: cambia idioma manteniendo la pagina actual

### Footer
- Columnas: Logo + tagline | Navegacion | Servicios | Contacto | Legal
- Redes sociales: Instagram (icono)
- Copyright: "© 2026 Womensworld by Johana Osorio"
- Mismo mix-blend-mode que nav si fondo es imagen

### WhatsApp CTA (floating)
- Posicion: bottom-right fijo
- Movil: icono circular 56px con badge "WhatsApp"
- Desktop: pill con texto "Escríbeme por WhatsApp"
- Link: wa.me/34644147783?text=[mensaje pre-filled segun idioma]
- Z-index: nivel whatsapp (60)
- Animacion: entrada suave con delay 2s despues de page load

## 4. Estados UI

### Loading
- Skeleton con shimmer animado (no spinner generico)
- Color skeleton: var(--brand-sand) con shimmer var(--brand-ivory)
- Para imagenes: blur placeholder (hash de Sanity)
- Para secciones completas: skeleton que replica el layout

### Empty
- Ilustracion minimalista o icono Lucide grande
- Texto explicativo breve
- CTA si aplica ("Vuelve pronto, estamos anadiendo contenido")

### Error
- Mensaje claro en el idioma del usuario
- Boton de reintentar si es recuperable
- Nunca mostrar stack traces ni codigos tecnicos

### Success
- Feedback visual inmediato (check animado, toast)
- Toast position: top-center en desktop, bottom-center en movil
- Duracion: 3 segundos, con dismiss manual

## 5. Formularios

### Contacto
Campos: nombre (required), email (required), telefono (optional), servicio (select), mensaje (required), consentimiento RGPD (checkbox required)

### Newsletter (futuro)
Campos: email (required), consentimiento (checkbox required)

### Reglas de formulario
- Labels siempre visibles (no solo placeholder)
- Validacion inline al perder focus (no solo al submit)
- Mensajes de error debajo del campo, en rojo suave (#C45B5D)
- Boton submit deshabilitado hasta que el form sea valido
- Loading state en el boton durante envio
- Success toast al completar
- Nunca recargar la pagina al enviar

## 6. Scroll behavior

- Smooth scroll global con Lenis
- Parallax sutil en imagenes hero y portfolio (max 10-15% de desplazamiento)
- Scroll progress: linea fina en top de la pagina o indicador lateral
- Back to top: boton sutil que aparece tras scroll > 50vh
- Anclas internas con scroll suave + offset para el nav fijo
