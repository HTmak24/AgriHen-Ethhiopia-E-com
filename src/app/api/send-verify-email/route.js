import nodemailer from 'nodemailer'
import { welcomeTemplate } from '@/lib/emailTemplates'
import { signToken } from '@/lib/emailTokens'

export async function POST(req) {
  try {
    const body = await req.json()
    const { email, name, userId } = body

    if (!email) return new Response(JSON.stringify({ error: 'Missing email' }), { status: 400 })

    const secret = process.env.EMAIL_SIGNING_SECRET
    if (!secret) return new Response(JSON.stringify({ error: 'EMAIL_SIGNING_SECRET not configured' }), { status: 500 })

    const token = signToken({ email, userId }, secret, 60 * 60 * 24) // 24h

    const site = process.env.NEXT_PUBLIC_SITE_URL || req.headers.get('origin') || ''
    const verifyUrl = `${site.replace(/\/$/, '')}/api/verify-email?token=${encodeURIComponent(token)}`

    // send email using SMTP (reuse transporter pattern)
    const host = process.env.SMTP_HOST
    const port = parseInt(process.env.SMTP_PORT || '587', 10)
    const user = process.env.SMTP_USER
    const pass = process.env.SMTP_PASS
    const from = process.env.FROM_EMAIL || user

    if (!host || !user || !pass) {
      return new Response(JSON.stringify({ error: 'SMTP not configured on server' }), { status: 500 })
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass }
    })

    const t = welcomeTemplate({ name, verifyUrl })

    await transporter.sendMail({
      from,
      to: email,
      subject: t.subject,
      text: t.text,
      html: t.html,
    })

    return new Response(JSON.stringify({ ok: true }), { status: 200 })
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('send-verify-email error', err)
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500 })
  }
}
