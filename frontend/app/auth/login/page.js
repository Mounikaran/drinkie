'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import AquaButton from '@/components/AquaButton'
import InputField from '@/components/InputField'
import AquaCard from '@/components/AquaCard'

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const { login } = useAuth()
  const router = useRouter()

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setLoading(true)
    try {
      await login(formData)
      router.push('/dashboard')
    } catch (error) {
      // Error handling is done in auth context
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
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
            className="w-24 h-24 bg-aqua rounded-3xl flex items-center justify-center mx-auto mb-4"
            animate={{ 
              rotate: [0, 5, -5, 0],
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              repeatType: "reverse" 
            }}
          >
            <span className="text-4xl">💧</span>
          </motion.div>
          
          <h1 className="text-3xl font-bold text-navy dark:text-dark-text mb-2">Welcome back!</h1>
          <p className="text-navy/60 dark:text-dark-muted">Let's keep you hydrated today</p>
        </motion.div>

        <AquaCard>
          <form onSubmit={handleSubmit} className="space-y-6">
            <InputField
              label="Email"
              type="email"
              value={formData.email}
              onChange={handleChange('email')}
              placeholder="Enter your email"
              icon={FiMail}
              error={errors.email}
              required
            />

            <div className="relative">
              <InputField
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange('password')}
                placeholder="Enter your password"
                icon={FiLock}
                error={errors.password}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-navy/50 dark:text-dark-muted hover:text-navy dark:hover:text-dark-text"
              >
                {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
              </button>
            </div>

            <AquaButton
              type="submit"
              size="lg"
              className="w-full"
              loading={loading}
            >
              Sign In
            </AquaButton>
          </form>

          <div className="mt-6 text-center">
            <p className="text-navy/60 dark:text-dark-muted">
              Don't have an account?{' '}
              <Link href="/auth/signup" className="text-aqua font-medium hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </AquaCard>
      </div>
    </div>
  )
}