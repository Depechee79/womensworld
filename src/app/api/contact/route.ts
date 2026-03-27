import { type NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getResend, buildContactEmail } from '@/lib/resend'

const contactSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  phone: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(10).max(2000),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = contactSchema.parse(body)

    const toEmail = process.env.CONTACT_EMAIL_TO ?? 'Elpoderfemenino29@gmail.com'

    const { error } = await getResend().emails.send({
      from: 'Womensworld <noreply@resend.dev>',
      to: [toEmail],
      replyTo: data.email,
      subject: `Nuevo contacto: ${data.name}`,
      html: buildContactEmail(data),
    })

    if (error) {
      return NextResponse.json(
        { message: 'Error al enviar el mensaje' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: 'Datos invalidos', errors: error.issues },
        { status: 400 }
      )
    }

    const message = error instanceof Error ? error.message : 'Error desconocido'
    return NextResponse.json({ message }, { status: 500 })
  }
}
