'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'

export default function HomePage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading) {
      if (user) {
        router.replace('/dashboard')
      } else {
        router.replace('/auth/login')
      }
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-softWhite flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-aqua rounded-full animate-pulse mb-4 mx-auto"></div>
          <p className="text-navy/60 text-lg">Loading Drinkie...</p>
        </div>
      </div>
    )
  }

  return null
}