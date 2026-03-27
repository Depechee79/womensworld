import { Resend } from 'resend'

let _resend: Resend | null = null

export function getResend(): Resend {
  if (!_resend) {
    _resend = new Resend(process.env.RESEND_API_KEY ?? '')
  }
  return _resend
}

interface ContactEmailParams {
  name: string
  email: string
  phone?: string
  service?: string
  message: string
}

export function buildContactEmail({ name, email, phone, service, message }: ContactEmailParams): string {
  return `
    <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px;">
      <h2 style="color: #2A2523; margin-bottom: 24px;">Nuevo mensaje de contacto</h2>

      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; color: #8C8279; width: 120px;">Nombre</td>
          <td style="padding: 8px 0; color: #2A2523; font-weight: 500;">${name}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #8C8279;">Email</td>
          <td style="padding: 8px 0; color: #2A2523;">${email}</td>
        </tr>
        ${phone ? `<tr><td style="padding: 8px 0; color: #8C8279;">Telefono</td><td style="padding: 8px 0; color: #2A2523;">${phone}</td></tr>` : ''}
        ${service ? `<tr><td style="padding: 8px 0; color: #8C8279;">Servicio</td><td style="padding: 8px 0; color: #2A2523;">${service}</td></tr>` : ''}
      </table>

      <div style="margin-top: 24px; padding: 16px; background: #FAF7F2; border-radius: 4px;">
        <p style="color: #8C8279; margin: 0 0 8px; font-size: 14px;">Mensaje</p>
        <p style="color: #2A2523; margin: 0; white-space: pre-wrap;">${message}</p>
      </div>

      <p style="margin-top: 24px; font-size: 12px; color: #8C8279;">
        Enviado desde womensworld.vercel.app
      </p>
    </div>
  `
}
