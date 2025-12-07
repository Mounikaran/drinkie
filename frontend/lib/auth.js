'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { authAPI, userAPI } from './api'
import toast from 'react-hot-toast'
import Cookies from 'js-cookie'

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Check if user is authenticated on app load
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const accessToken = Cookies.get('accessToken')
        const refreshToken = Cookies.get('refreshToken')
        
        if (accessToken) {
          try {
            const userData = await userAPI.getProfile()
            setUser(userData.user || userData)
          } catch (error) {
            // Access token might be expired, try refreshing
            if (refreshToken && error.response?.status === 401) {
              try {
                await refreshAccessToken()
                const userData = await userAPI.getProfile()
                setUser(userData.user || userData)
              } catch (refreshError) {
                // Refresh failed, clear tokens
                clearTokens()
              }
            } else {
              clearTokens()
            }
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error)
        clearTokens()
      } finally {
        setLoading(false)
      }
    }

    initializeAuth()
  }, [])

  // Helper function to clear tokens
  const clearTokens = () => {
    Cookies.remove('accessToken')
    Cookies.remove('refreshToken')
    setUser(null)
  }

  // Helper function to refresh access token
  const refreshAccessToken = async () => {
    const refreshToken = Cookies.get('refreshToken')
    if (!refreshToken) throw new Error('No refresh token')
    
    try {
      const response = await authAPI.refreshToken(refreshToken)
      const newAccessToken = response.accessToken || response.access_token || response.token
      
      if (newAccessToken) {
        Cookies.set('accessToken', newAccessToken, { 
          expires: 7, // 7 days
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict'
        })
        return newAccessToken
      }
      throw new Error('No access token in refresh response')
    } catch (error) {
      clearTokens()
      throw error
    }
  }

  const signup = async (userData) => {
    try {
      const response = await authAPI.signup(userData)
      toast.success('Account created! Please check your email for verification.')
      return response
    } catch (error) {
      const message = error.response?.data?.message || 'Signup failed'
      toast.error(message)
      throw error
    }
  }

  const login = async (credentials) => {
    try {
      const response = await authAPI.login(credentials)
      
      // Log the response for debugging
      console.log('Login response:', response)
      
      // Handle different possible response structures
      const accessToken = response.accessToken || response.access_token || response.token
      const refreshToken = response.refreshToken || response.refresh_token
      const userData = response.user || response.data?.user || response
      
      if (accessToken) {
        // Save tokens in cookies
        Cookies.set('accessToken', accessToken, { 
          expires: 7, // 7 days
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict'
        })
        
        if (refreshToken) {
          Cookies.set('refreshToken', refreshToken, { 
            expires: 30, // 30 days
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
          })
        }
        
        setUser(userData)
        toast.success(`Welcome back, ${userData?.name || 'User'}!`)
      } else {
        console.error('No token found in response:', response)
        toast.error('Login successful but no authentication token received')
      }
      
      return response
    } catch (error) {
      console.error('Login error:', error)
      const message = error.response?.data?.message || 'Login failed'
      toast.error(message)
      throw error
    }
  }

  const verifyEmail = async (verificationData) => {
    try {
      const response = await authAPI.verifyEmail(verificationData)
      
      const accessToken = response.accessToken || response.access_token || response.token
      const refreshToken = response.refreshToken || response.refresh_token
      const userData = response.user || response.data?.user || response
      
      if (accessToken) {
        // Save tokens in cookies
        Cookies.set('accessToken', accessToken, { 
          expires: 7,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict'
        })
        
        if (refreshToken) {
          Cookies.set('refreshToken', refreshToken, { 
            expires: 30,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
          })
        }
        
        setUser(userData)
        toast.success('Email verified successfully!')
      }
      
      return response
    } catch (error) {
      const message = error.response?.data?.message || 'Verification failed'
      toast.error(message)
      throw error
    }
  }

  const resendCode = async (email) => {
    try {
      const response = await authAPI.resendCode(email)
      toast.success('Verification code sent!')
      return response
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to resend code'
      toast.error(message)
      throw error
    }
  }

  const logout = async () => {
    try {
      // Note: No logout API endpoint in backend, just clear tokens
      clearTokens()
      toast.success('Logged out successfully')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const updateProfile = async (userData) => {
    try {
      const response = await userAPI.updateProfile(userData)
      setUser(response.user)
      toast.success('Profile updated successfully!')
      return response
    } catch (error) {
      const message = error.response?.data?.message || 'Update failed'
      toast.error(message)
      throw error
    }
  }

  const value = {
    user,
    loading,
    signup,
    login,
    verifyEmail,
    resendCode,
    logout,
    updateProfile,
    isAuthenticated: !!user,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}