# CONTRATO LEGAL — Womensworld

> Source of truth para RGPD, LSSI-CE, cookies y textos legales.
> Jurisdiccion: Espana (normativa UE). Textos en 3 idiomas.

## 1. Normativa aplicable

| Ley | Ambito | Obligaciones principales |
|-----|--------|-------------------------|
| **RGPD** (UE 2016/679) | Proteccion datos personales | Consentimiento, derechos ARCO+, DPO si aplica |
| **LSSI-CE** (Ley 34/2002) | Servicios sociedad informacion | Aviso legal, cookies, comunicaciones comerciales |
| **LOPDGDD** (LO 3/2018) | Complementa RGPD en Espana | Edad consentimiento (14 anos), derechos digitales |

## 2. Paginas legales obligatorias

### Aviso Legal (/legal/aviso-legal)
Contenido obligatorio (LSSI-CE art. 10):
- Nombre completo del titular: Johana Osorio
- NIF/NIE (cuando lo proporcione)
- Domicilio: Barcelona
- Email: Elpoderfemenino29@gmail.com
- Telefono: 644147783
- Actividad: Servicios de maquillaje profesional

### Politica de Privacidad (/legal/privacidad)
Contenido obligatorio (RGPD art. 13):
- Responsable del tratamiento: Johana Osorio
- Datos que se recogen: nombre, email, telefono (formulario contacto)
- Finalidad: responder consultas, gestionar reservas
- Base juridica: consentimiento explicito
- Destinatarios: no se ceden datos a terceros (excepto Resend para emails, Cal.com para reservas)
- Plazo conservacion: mientras dure la relacion + plazo legal
- Derechos: acceso, rectificacion, supresion, portabilidad, oposicion, limitacion
- Como ejercer derechos: email a Elpoderfemenino29@gmail.com
- Derecho a reclamar ante AEPD (www.aepd.es)

### Politica de Cookies (/legal/cookies)
Contenido obligatorio (LSSI-CE + RGPD):
- Que son las cookies
- Cookies que usa el sitio (tabla)
- Como gestionar/rechazar cookies
- Actualizacion de la politica

## 3. Cookies utilizadas

| Cookie | Tipo | Finalidad | Duracion | Requiere consentimiento |
|--------|------|-----------|----------|------------------------|
| NEXT_LOCALE | Tecnica | Recordar idioma del usuario | 1 ano | NO (estrictamente necesaria) |
| _ga, _ga_* | Analitica | Google Analytics 4 | 2 anos | SI |
| _clck, _clsk | Analitica | Microsoft Clarity | 1 ano | SI |

### Banner de cookies
- Aparece en primera visita (si hay cookies que requieren consentimiento)
- Opciones: "Aceptar todas" | "Solo necesarias" | "Configurar"
- Configurar: checkboxes por categoria (Necesarias [locked], Analitica)
- Guardar preferencia en localStorage (no requiere cookie extra)
- NO cargar GA4 ni Clarity hasta que el usuario acepte
- El banner NO debe bloquear el contenido (bottom bar, no modal)

### Implementacion
```typescript
// Estado de consentimiento
type CookieConsent = {
  necessary: true        // Siempre true, no editable
  analytics: boolean     // GA4 + Clarity
}

// Guardar en localStorage
localStorage.setItem('cookie-consent', JSON.stringify(consent))

// Cargar scripts condicionalmente
if (consent.analytics) {
  // Cargar GA4
  // Cargar Clarity
}
```

## 4. Formularios y consentimiento

### Formulario de contacto
```
☐ He leido y acepto la Politica de Privacidad [link]
   (checkbox obligatorio, no pre-marcado)
```

### Newsletter (futuro)
```
☐ Acepto recibir comunicaciones comerciales de Womensworld [link politica]
   (checkbox obligatorio, no pre-marcado, separado del de privacidad)
```

### Datos recogidos por formulario
| Formulario | Datos | Base juridica |
|------------|-------|--------------|
| Contacto | nombre, email, telefono, mensaje | Consentimiento (checkbox) |
| Newsletter | email | Consentimiento (checkbox) |
| Reservas (Cal.com) | nombre, email, fecha | Consentimiento (en Cal.com) |

## 5. Textos en 3 idiomas

Los textos legales completos se almacenan en archivos i18n:
- `messages/es.json` → namespace `legal`
- `messages/en.json` → namespace `legal`
- `messages/ca.json` → namespace `legal`

Cada pagina legal usa `useTranslations('legal')` para renderizar.

## 6. Servicios de terceros (data processors)

| Servicio | Datos que procesa | Ubicacion | Mecanismo legal |
|----------|-------------------|-----------|-----------------|
| Vercel | IP, logs | Global (Edge) | Clausulas contractuales tipo |
| Sanity | Contenido CMS | UE/US | DPA Sanity |
| Resend | Email destinatario | US | Clausulas contractuales tipo |
| Cal.com | Nombre, email, fecha reserva | UE | DPA Cal.com |
| Google Analytics | IP anonimizada, comportamiento | US | Consentimiento usuario |
| Microsoft Clarity | Comportamiento, heatmaps | US | Consentimiento usuario |

Todos estos servicios tienen DPA (Data Processing Agreement) disponible.
Se mencionan en la politica de privacidad como encargados del tratamiento.
