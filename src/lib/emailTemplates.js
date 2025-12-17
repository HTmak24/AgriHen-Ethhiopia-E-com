export function welcomeTemplate({ name, verifyUrl }) {
  const displayName = name || 'Customer'
  const subject = 'Welcome to AgriHen — Verify your email'
  const text = `Hi ${displayName},\n\nThanks for joining AgriHen. ${verifyUrl ? `Please verify your email: ${verifyUrl}` : ''}\n\nWelcome aboard!`;
  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#111">
      <h2>Hi ${displayName},</h2>
      <p>Thanks for joining <strong>AgriHen</strong>. We're excited to have you.</p>
      ${verifyUrl ? `<p>Please verify your email by clicking the button below:</p>
      <p><a href="${verifyUrl}" style="display:inline-block;padding:10px 16px;background:#10B981;color:#fff;border-radius:6px;text-decoration:none">Verify Email</a></p>` : ''}
      <p>If the button doesn't work paste this link into your browser:</p>
      <p style="word-break:break-all;color:#555">${verifyUrl || ''}</p>
      <hr />
      <small style="color:#6b7280">If you didn't sign up, you can ignore this email.</small>
    </div>
  `

  return { subject, text, html }
}

export function orderConfirmationTemplate({ name, orderId, items = [], total }) {
  const displayName = name || 'Customer'
  const subject = `Order Confirmation — ${orderId ? `#${orderId}` : ''}`
  const itemsHtml = items.map(i => `<li>${i.name} x ${i.quantity} — ${(i.price * i.quantity).toFixed(2)} Birr</li>`).join('')
  const text = `Hi ${displayName},\n\nThanks for your order. Order total: ${total.toFixed(2)} Birr\n\nItems:\n${items.map(i => `${i.name} x ${i.quantity} — ${(i.price * i.quantity).toFixed(2)} Birr`).join('\n')}`
  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#111">
      <h2>Hi ${displayName},</h2>
      <p>Thank you for your order ${orderId ? `(<strong>#${orderId}</strong>)` : ''}.</p>
      <p>Order details:</p>
      <ul>${itemsHtml}</ul>
      <p><strong>Total: ${total.toFixed(2)} Birr</strong></p>
      <p>We will notify you when your order ships.</p>
      <hr />
      <small style="color:#6b7280">Questions? Reply to this email.</small>
    </div>
  `

  return { subject, text, html }
}

export default {
  welcomeTemplate,
  orderConfirmationTemplate,
}
