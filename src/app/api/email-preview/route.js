import { welcomeTemplate, orderConfirmationTemplate } from '@/lib/emailTemplates'

export async function POST(req) {
  try {
    const body = await req.json()
    const { template, data } = body

    if (!template) return new Response('Missing template', { status: 400 })

    let rendered
    if (template === 'welcome') {
      const t = welcomeTemplate(data || {})
      rendered = t.html
    } else if (template === 'orderConfirmation' || template === 'order_confirmation') {
      const t = orderConfirmationTemplate(data || {})
      rendered = t.html
    } else {
      return new Response('Unknown template', { status: 400 })
    }

    return new Response(rendered, {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8' }
    })
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('email-preview error', err)
    return new Response('Server error', { status: 500 })
  }
}
