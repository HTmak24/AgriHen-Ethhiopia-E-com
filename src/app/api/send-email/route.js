import nodemailer from 'nodemailer'
import { welcomeTemplate, orderConfirmationTemplate } from '@/lib/emailTemplates'

export async function POST(req) {
  try {
    const body = await req.json()
    let { to, subject, text, html, template, data } = body

    // If a template name is provided, render it server-side
    if (template) {
      if (template === 'welcome') {
        const t = welcomeTemplate(data || {})
        subject = subject || t.subject
        text = text || t.text
        html = html || t.html
      } else if (template === 'orderConfirmation' || template === 'order_confirmation') {
        const t = orderConfirmationTemplate(data || {})
        subject = subject || t.subject
        text = text || t.text
        html = html || t.html
      }
    }

    if (!to || !subject || (!text && !html)) {
      return new Response(JSON.stringify({ error: 'Missing email fields' }), { status: 400 })
    }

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
      auth: {
        user,
        pass,
      },
    })

    const info = await transporter.sendMail({
      from,
      to,
      subject,
      text,
      html,
    })

    return new Response(JSON.stringify({ ok: true, info }), { status: 200 })
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('send-email error', err)
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500 })
  }
}
