// lib/supabase.js
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'

const noopAsync = async () => ({ data: null, error: null })

function createSupabaseClient() {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (!url || !key || !/^https?:\/\//i.test(url)) {
      throw new Error('Invalid or missing Supabase env vars')
    }

    return createClientComponentClient()
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn('[supabase] using stub client because of missing/invalid env vars')

    const stub = {
      auth: {
        signUp: noopAsync,
        signInWithPassword: noopAsync,
        signOut: async () => ({ error: null }),
        getUser: async () => ({ data: { user: null }, error: null }),
        getSession: async () => ({ data: { session: null }, error: null }),
        resetPasswordForEmail: noopAsync,
        updateUser: noopAsync,
        onAuthStateChange: (callback) => {
          const handler = (e) => {
            callback(e.detail.event, e.detail.session)
          }
          if (typeof window !== 'undefined') {
            window.addEventListener('mockAuthChange', handler)
          }
          return { data: { subscription: { unsubscribe: () => {
            if (typeof window !== 'undefined') {
              window.removeEventListener('mockAuthChange', handler)
            }
          } } } }
        },
      },
      from: () => ({
        select: async () => ({ data: null, error: null }),
        insert: async () => ({ data: null, error: null }),
        update: async () => ({ data: null, error: null }),
        eq: function () { return this },
        order: function () { return this },
        single: async () => ({ data: null, error: null }),
      }),
    }

    // mark stub so callers can detect it
    Object.defineProperty(stub, '__isStub', { value: true, enumerable: false })
    return stub
  }
}

export const supabase = createSupabaseClient()
export const usingStubSupabase = !!supabase.__isStub

// Auth functions
export async function signUp(email, password, fullName) {
  if (usingStubSupabase) {
    if (typeof window !== 'undefined') {
      const mockUser = { id: 'local-user', email, user_metadata: { full_name: fullName } }
      localStorage.setItem('mockUser', JSON.stringify(mockUser))
      window.dispatchEvent(new CustomEvent('mockAuthChange', { detail: { event: 'SIGNED_UP', session: { user: mockUser } } }))
    }
    return { data: { user: { email } }, error: null }
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  })
  return { data, error }
}

export async function signIn(email, password) {
  if (usingStubSupabase) {
    if (typeof window !== 'undefined') {
      const mockUser = { id: 'local-user', email }
      localStorage.setItem('mockUser', JSON.stringify(mockUser))
      window.dispatchEvent(new CustomEvent('mockAuthChange', { detail: { event: 'SIGNED_IN', session: { user: mockUser } } }))
    }
    return { data: { user: { email } }, error: null }
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  return { data, error }
}

export async function signOut() {
  if (usingStubSupabase) {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('mockUser')
      window.dispatchEvent(new CustomEvent('mockAuthChange', { detail: { event: 'SIGNED_OUT', session: { user: null } } }))
    }
    return { error: null }
  }

  const { error } = await supabase.auth.signOut()
  return { error }
}

export async function getCurrentUser() {
  if (usingStubSupabase) {
    if (typeof window === 'undefined') return { user: null, error: null }
    try {
      const u = localStorage.getItem('mockUser')
      return { user: u ? JSON.parse(u) : null, error: null }
    } catch (e) {
      return { user: null, error: e }
    }
  }

  const { data: { user }, error } = await supabase.auth.getUser()
  return { user, error }
}

export async function getSession() {
  if (usingStubSupabase) {
    if (typeof window === 'undefined') return { session: null, error: null }
    try {
      const u = localStorage.getItem('mockUser')
      return { session: u ? { user: JSON.parse(u) } : null, error: null }
    } catch (e) {
      return { session: null, error: e }
    }
  }

  const { data: { session }, error } = await supabase.auth.getSession()
  return { session, error }
}

// Password Reset functions
export async function sendPasswordResetEmail(email) {
  if (usingStubSupabase) {
    return { data: { message: 'reset email simulated' }, error: null }
  }

  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/Auth/reset-password`,
  })
  return { data, error }
}

export async function updatePassword(newPassword) {
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword
  })
  return { data, error }
}

// Profile functions
export async function getProfile(userId) {
  if (usingStubSupabase) {
    return { data: null, error: null }
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()
  return { data, error }
}

export async function updateProfile(userId, updates) {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
  return { data, error }
}

// Order functions
export async function createOrder(userId, items, total) {
  if (usingStubSupabase) {
    // stub client returns simple responses, avoid chaining .select()
    const { data, error } = await supabase.from('orders').insert([
      {
        user_id: userId,
        items: items,
        total: total,
        status: 'pending'
      }
    ])
    return { data, error }
  }

  const { data, error } = await supabase
    .from('orders')
    .insert([
      {
        user_id: userId,
        items: items,
        total: total,
        status: 'pending'
      }
    ])
    .select()
  return { data, error }
}

export async function getUserOrders(userId) {
  if (usingStubSupabase) {
    return { data: null, error: null }
  }

  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  return { data, error }
}