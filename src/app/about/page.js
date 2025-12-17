// About page removed - redirecting to home anchor
"use client"
import { useEffect } from 'react'

export default function AboutPageRedirect() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.location.href = '/#about'
    }
  }, [])
  return null
}
