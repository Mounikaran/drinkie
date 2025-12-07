'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { useAuth } from '@/hooks/useAuth'
import AquaButton from '@/components/AquaButton'
import AquaCard from '@/components/AquaCard'

function VerifyContent() {
  const [code, setCode] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)
  const [email, setEmail] = useState('')
  
  const { verifyEmail, resendCode } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const emailParam = searchParams.get('email')
    if (emailParam) {
      setEmail(emailParam)
    }
  }, [searchParams])

  const handleCodeChange = (index, value) => {
    if (value.length > 1) return // Only allow single digit
    
    const newCode = [...code]
    newCode[index] = value
    setCode(newCode)
    
    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`)
      if (nextInput) nextInput.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`)
      if (prevInput) prevInput.focus()
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const verificationCode = code.join('')
    if (verificationCode.length !== 6) {
      return
    }
    
    setLoading(true)
    try {
      await verifyEmail({
        email,
        code: verificationCode
      })
      router.push('/dashboard')
    } catch (error) {
      // Reset code on error
      setCode(['', '', '', '', '', ''])
      document.getElementById('code-0')?.focus()
    } finally {
      setLoading(false)
    }
  }

  const handleResendCode = async () => {
    if (!email) return
    
    setResending(true)
    try {
      await resendCode(email)
    } catch (error) {
      // Error handling is done in auth context
    } finally {
      setResending(false)
    }
  }

  return (
    <div className="min-h-screen bg-softWhite dark:bg-dark-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <motion.div
            className="w-24 h-24 bg-coral rounded-3xl flex items-center justify-center mx-auto mb-4"
            animate={{ 
              rotate: [0, 10, -10, 0],
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              repeatType: "reverse" 
            }}
          >
            <span className="text-4xl">📧</span>
          </motion.div>
          
          <h1 className="text-3xl font-bold text-navy dark:text-dark-text mb-2">Check Your Email</h1>
          <p className="text-navy/60 dark:text-dark-muted">
            We sent a verification code to{' '}
            <span className="font-medium text-navy dark:text-dark-text">{email}</span>
          </p>
        </motion.div>

        <AquaCard>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-navy dark:text-dark-text mb-4 text-center">
                Enter verification code
              </label>
              
              <div className="flex space-x-3 justify-center">
                {code.map((digit, index) => (
                  <motion.input
                    key={index}
                    id={`code-${index}`}
                    type="text"
                    value={digit}
                    onChange={(e) => handleCodeChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-12 h-12 text-center text-lg font-semibold border-2 border-gray-200 rounded-xl focus:border-aqua focus:ring-2 focus:ring-aqua/20 transition-all"
                    maxLength={1}
                    inputMode="numeric"
                    pattern="[0-9]"
                    whileFocus={{ scale: 1.1 }}
                  />
                ))}
              </div>
            </div>

            <AquaButton
              type="submit"
              size="lg"
              className="w-full"
              loading={loading}
              disabled={code.join('').length !== 6}
            >
              Verify Email
            </AquaButton>
          </form>

          <div className="mt-6 text-center">
            <p className="text-navy/60 dark:text-dark-muted mb-2">Didn't receive the code?</p>
            <AquaButton
              variant="ghost"
              onClick={handleResendCode}
              loading={resending}
              disabled={!email}
            >
              Resend Code
            </AquaButton>
          </div>
        </AquaCard>
      </div>
    </div>
  )
}

export default function VerifyPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-softWhite dark:bg-dark-bg flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <AquaCard className="text-center">
            <div className="animate-pulse">
              <div className="w-24 h-24 bg-gray-200 dark:bg-dark-surface rounded-3xl mx-auto mb-4"></div>
              <div className="h-8 bg-gray-200 dark:bg-dark-surface rounded mb-2"></div>
              <div className="h-4 bg-gray-200 dark:bg-dark-surface rounded w-3/4 mx-auto"></div>
            </div>
          </AquaCard>
        </div>
      </div>
    }>
      <VerifyContent />
    </Suspense>
  )
}