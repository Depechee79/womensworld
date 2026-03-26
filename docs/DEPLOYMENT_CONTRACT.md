# CONTRATO DEPLOYMENT — Womensworld

> Source of truth para Vercel, CI/CD, variables de entorno, dominio.
> Free tier: 100GB bandwidth, 6000 build minutes/mes, serverless functions.

## 1. Vercel config

### vercel.json
```json
{
  "framework": "nextjs",
  "regions": ["cdg1"],
  "headers": [
    {
      "source": "/fonts/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    },
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
      ]
    }
  ]
}
```
- Region: `cdg1` (Paris — mas cerca de Barcelona que las US regions)

## 2. Variables de entorno

### Requeridas
```
NEXT_PUBLIC_SANITY_PROJECT_ID=     # ID del proyecto Sanity
NEXT_PUBLIC_SANITY_DATASET=        # "production"
NEXT_PUBLIC_SANITY_API_VERSION=    # "2026-03-26"
SANITY_API_TOKEN=                  # Token lectura (server-side only)
SANITY_WEBHOOK_SECRET=             # Secret para webhook de revalidacion
RESEND_API_KEY=                    # API key de Resend (email)
NEXT_PUBLIC_GA_ID=                 # Google Analytics 4 measurement ID
NEXT_PUBLIC_SITE_URL=              # URL del sitio (para canonical, OG)
```

### Opcionales (cuando se activen)
```
NEXT_PUBLIC_CALCOM_URL=            # URL embed de Cal.com
NEXT_PUBLIC_CLARITY_ID=            # Microsoft Clarity project ID
```

### Reglas
- Variables con `NEXT_PUBLIC_` son visibles en el cliente (no poner secrets)
- Variables sin prefijo son solo server-side
- NUNCA commitear .env, .env.local, .env.production.local
- En Vercel: configurar en Project Settings > Environment Variables

## 3. CI/CD

### Git workflow
- Solo rama `main`
- Cada push a main → deploy automatico en Vercel
- PRs → preview deployment automatico (URL unica)
- Commits descriptivos en espanol, formato convencional

### Pre-deploy checklist
1. `pnpm build` pasa sin errores
2. `pnpm lint` pasa sin errores
3. `tsc --noEmit` pasa sin errores
4. Tests pasan (vitest + playwright)
5. No hay console.log en el codigo
6. No hay secrets expuestos

## 4. Dominio

### Provisional
- Vercel genera un dominio gratuito: `womensworld-xxx.vercel.app`
- Usar este como `NEXT_PUBLIC_SITE_URL` inicialmente

### Definitivo (cuando se compre)
- Configurar en Vercel: Project Settings > Domains
- Redirect del dominio provisional al definitivo
- Actualizar `NEXT_PUBLIC_SITE_URL`
- Actualizar canonical URLs
- Actualizar Google Search Console
- Actualizar Sanity CORS origins

## 5. Rollback

- Vercel guarda cada deployment como snapshot inmutable
- Rollback instantaneo desde el dashboard de Vercel (1 click)
- Maxima paz mental: si algo sale mal, rollback en 10 segundos

## 6. Free tier limits

| Recurso | Limite | Riesgo |
|---------|--------|--------|
| Bandwidth | 100GB/mes | Bajo (sitio portfolio) |
| Serverless functions | 100GB-hours/mes | Bajo |
| Build minutes | 6000/mes | Bajo |
| Image optimization | 1000 source images/mes | Medio (monitorear con portfolio grande) |
| Team members | 1 | OK (solo Aitor) |
| Deployments | Sin limite | OK |
