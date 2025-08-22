'use client'

import { useEffect } from 'react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'

interface AuthSuccessProps {
  userName?: string | null
}

export function AuthSuccess({ userName }: AuthSuccessProps) {
  const router = useRouter()

  useEffect(() => {
    // Show welcome message
    toast.success(`Welcome back, ${userName || 'User'}!`, {
      duration: 3000,
      position: 'bottom-right',
      style: {
        background: 'white',
        color: '#333',
        padding: '16px',
        borderRadius: '10px',
      },
    })

    // Redirect to homepage
    router.push('/')
  }, [userName, router])

  return null
}
