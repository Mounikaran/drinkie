'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import Cookies from 'js-cookie'

const ThemeContext = createContext({})

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get saved theme from cookie or system preference
    const savedTheme = Cookies.get('theme')
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    
    const initialTheme = savedTheme || systemTheme
    setTheme(initialTheme)
    
    // Apply theme to document
    document.documentElement.classList.toggle('dark', initialTheme === 'dark')
    
    setLoading(false)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    
    // Save to cookie
    Cookies.set('theme', newTheme, { 
      expires: 365, // 1 year
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict'
    })
    
    // Apply to document
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  const setDarkMode = (isDark) => {
    const newTheme = isDark ? 'dark' : 'light'
    setTheme(newTheme)
    
    // Save to cookie
    Cookies.set('theme', newTheme, { 
      expires: 365,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict'
    })
    
    // Apply to document
    document.documentElement.classList.toggle('dark', isDark)
  }

  const value = {
    theme,
    loading,
    isDark: theme === 'dark',
    toggleTheme,
    setDarkMode,
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}