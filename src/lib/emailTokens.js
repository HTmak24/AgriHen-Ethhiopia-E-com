import crypto from 'crypto'

const ALGO = 'sha256'

function base64Url(buf) {
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function signToken(payload, secret, expiresInSeconds = 60 * 60 * 24) {
  const header = base64Url(Buffer.from(JSON.stringify({ alg: ALGO, typ: 'JWT' })))
  const exp = Math.floor(Date.now() / 1000) + expiresInSeconds
  const body = base64Url(Buffer.from(JSON.stringify({ ...payload, exp })))
  const toSign = `${header}.${body}`
  const sig = crypto.createHmac(ALGO, secret).update(toSign).digest()
  const signature = base64Url(sig)
  return `${toSign}.${signature}`
}

export function verifyToken(token, secret) {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return { valid: false }
    const [header, body, signature] = parts
    const toSign = `${header}.${body}`
    const expectedSig = base64Url(crypto.createHmac(ALGO, secret).update(toSign).digest())
    if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSig))) return { valid: false }
    const payload = JSON.parse(Buffer.from(body, 'base64').toString())
    if (payload.exp && Math.floor(Date.now() / 1000) > payload.exp) return { valid: false, expired: true }
    return { valid: true, payload }
  } catch (err) {
    return { valid: false, error: err.message }
  }
}

export default { signToken, verifyToken }
