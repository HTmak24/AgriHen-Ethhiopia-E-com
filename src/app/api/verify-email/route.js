import { verifyToken } from '@/lib/emailTokens'
import { createClient } from '@supabase/supabase-js'

export async function GET(req) {
  try {
    const url = new URL(req.url)
    const token = url.searchParams.get('token')
    if (!token) return new Response('Missing token', { status: 400 })

    const secret = process.env.EMAIL_SIGNING_SECRET
    if (!secret) return new Response('Server not configured', { status: 500 })

    const { valid, payload, expired } = verifyToken(token, secret)
    if (!valid) return new Response(expired ? 'Token expired' : 'Invalid token', { status: 400 })

    // If service role key is available, mark profile as verified
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
    if (supabaseUrl && serviceKey && payload?.userId) {
      try {
        const supabase = createClient(supabaseUrl, serviceKey)
        // Try updating profiles table if exists
        await supabase.from('profiles').update({ email_verified: true }).eq('id', payload.userId)
      } catch (e) {
        // ignore update errors but log
        // eslint-disable-next-line no-console
        console.warn('profile update failed', e)
      }
    }

    const site = process.env.NEXT_PUBLIC_SITE_URL || ''
    const redirectTo = `${site.replace(/\/$/, '')}/auth/verify-success?email=${encodeURIComponent(payload.email || '')}`
    return Response.redirect(redirectTo)
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('verify-email error', err)
    return new Response('Server error', { status: 500 })
  }
}
