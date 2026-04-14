import { Resend } from 'resend'
import { NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      buyer_name,
      buyer_email,
      product_title,
      download_token,
      purchase_id,
      amount,
    } = body

    const baseUrl = process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'
    const downloadUrl = `${baseUrl}/descarga/${download_token}`

    const html = `<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Tu compra en MedDemo</title></head>
<body style="margin:0;padding:0;background-color:#000000;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#000000;">
    <tr>
      <td align="center" style="padding:40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#000000;">

          <!-- Header -->
          <tr>
            <td style="background-color:#111111;border-bottom:1px solid #1A1A1A;padding:24px 32px;">
              <span style="color:#ffffff;font-size:18px;font-weight:600;letter-spacing:-0.5px;">MedDemo</span>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px 32px;">
              <p style="color:#ffffff;font-size:16px;margin:0 0 8px 0;">Hola ${buyer_name},</p>
              <p style="color:#888888;font-size:14px;margin:0 0 24px 0;">Tu compra fue exitosa. Tu material está listo para descargar.</p>

              <!-- Product card -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#111111;border:1px solid #1A1A1A;border-radius:8px;margin:0 0 24px 0;">
                <tr>
                  <td style="padding:20px;">
                    <p style="color:#ffffff;font-size:18px;font-weight:600;margin:0 0 8px 0;">${product_title}</p>
                    <p style="color:#888888;font-size:14px;margin:0;">Monto pagado: $${amount} MXN</p>
                  </td>
                </tr>
              </table>

              <!-- CTA button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <a href="${downloadUrl}" style="display:inline-block;background-color:#ffffff;color:#000000;text-decoration:none;text-align:center;padding:14px 32px;border-radius:8px;font-weight:600;font-size:15px;width:100%;box-sizing:border-box;">
                      Descargar mi material →
                    </a>
                  </td>
                </tr>
              </table>

              <p style="color:#555555;font-size:12px;text-align:center;margin:16px 0 0 0;">
                Este enlace es personal e intransferible. Válido por 30 días.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="border-top:1px solid #1A1A1A;padding:24px 32px;text-align:center;">
              <p style="color:#555555;font-size:12px;margin:0;">MedDemo — Material clínico de especialistas</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'no-reply@amoxtli.tech',
      to: buyer_email,
      subject: `Tu material está listo — ${product_title}`,
      html,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Email error:', error)
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}
