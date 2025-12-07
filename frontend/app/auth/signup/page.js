'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import AquaButton from '@/components/AquaButton'
import InputField from '@/components/InputField'
import AquaCard from '@/components/AquaCard'

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const { signup } = useAuth()
  const router = useRouter()

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name) {
      newErrors.name = 'Name is required'
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setLoading(true)
    try {
      await signup({
        name: formData.name,
        email: formData.email,
        password: formData.password
      })
      
      // Navigate to verification page
      router.push(`/auth/verify?email=${encodeURIComponent(formData.email)}`)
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
              scale: [1, 1.1, 1],
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              repeatType: "reverse" 
            }}
          >
            <span className="text-4xl">💧</span>
          </motion.div>
          
          <h1 className="text-3xl font-bold text-navy dark:text-dark-text mb-2">Join Drinkie!</h1>
          <p className="text-navy/60 dark:text-dark-muted">Start your hydration journey today</p>
        </motion.div>

        <AquaCard>
          <form onSubmit={handleSubmit} className="space-y-6">
            <InputField
              label="Full Name"
              type="text"
              value={formData.name}
              onChange={handleChange('name')}
              placeholder="Enter your full name"
              icon={FiUser}
              error={errors.name}
              required
            />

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
                placeholder="Create a password"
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

            <div className="relative">
              <InputField
                label="Confirm Password"
                type={showConfirmPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={handleChange('confirmPassword')}
                placeholder="Confirm your password"
                icon={FiLock}
                error={errors.confirmPassword}
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-9 text-navy/50 dark:text-dark-muted hover:text-navy dark:hover:text-dark-text"
              >
                {showConfirmPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
              </button>
            </div>

            <AquaButton
              type="submit"
              size="lg"
              className="w-full"
              loading={loading}
            >
              Create Account
            </AquaButton>
          </form>

          <div className="mt-6 text-center">
            <p className="text-navy/60 dark:text-dark-muted">
              Already have an account?{' '}
              <Link href="/auth/login" className="text-aqua font-medium hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </AquaCard>
      </div>
    </div>
  )
}