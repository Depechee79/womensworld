import type { ReactNode } from 'react'

export const metadata = {
  title: 'Womensworld Studio',
  description: 'Panel de administración de contenido',
}

export default function StudioLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}
