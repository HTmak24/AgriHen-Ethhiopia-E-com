// Contact page removed - redirecting to home anchor
"use client"
import { useEffect } from 'react'

export default function ContactPageRedirect() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.location.href = '/#contact'
    }
  }, [])
  return null
}
