'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { FiRefreshCw, FiCalendar } from 'react-icons/fi'
import { useAPI } from '@/hooks/useAPI'
import { useAuth } from '@/hooks/useAuth'
import ProtectedRoute from '@/components/ProtectedRoute'
import BottomNavBar from '@/components/BottomNavBar'
import AquaCard from '@/components/AquaCard'
import AquaButton from '@/components/AquaButton'
import AIMessageBubble from '@/components/AIMessageBubble'
import toast from 'react-hot-toast'

export default function AIPage() {
  const { user } = useAuth()
  const { getMotivationalMessage, getDailySummary, logWater } = useAPI()
  
  const [motivationalMessage, setMotivationalMessage] = useState('')
  const [dailySummary, setDailySummary] = useState('')
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [loadingMessage, setLoadingMessage] = useState(false)
  const [loadingSummary, setLoadingSummary] = useState(false)

  const loadMotivationalMessage = async () => {
    try {
      setLoadingMessage(true)
      const response = await getMotivationalMessage()
      setMotivationalMessage(response.message || "Keep up the great work! Stay hydrated! 💧")
    } catch (error) {
      console.error('Error loading motivational message:', error)
      setMotivationalMessage("Keep up the great work! Stay hydrated! 💧")
    } finally {
      setLoadingMessage(false)
    }
  }

  const loadDailySummary = async (date) => {
    try {
      setLoadingSummary(true)
      const response = await getDailySummary(date)
      setDailySummary(response.summary || "No summary available for this date.")
    } catch (error) {
      console.error('Error loading daily summary:', error)
      setDailySummary("Unable to load summary for this date.")
    } finally {
      setLoadingSummary(false)
    }
  }

  useEffect(() => {
    loadMotivationalMessage()
  }, [])

  useEffect(() => {
    loadDailySummary(selectedDate)
  }, [selectedDate])

  const handleAddWater = async (amount) => {
    try {
      await logWater({
        amount,
        timestamp: new Date().toISOString()
      })
      
      toast.success(`Added ${amount}ml! 💧`)
    } catch (error) {
      console.error('Error adding water:', error)
    }
  }

  const handleRefreshMessage = () => {
    loadMotivationalMessage()
  }

  const handleRefreshSummary = () => {
    loadDailySummary(selectedDate)
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    const name = user?.name?.split(' ')[0] || 'there'
    
    if (hour < 12) return `Good morning, ${name}! 🌅`
    if (hour < 17) return `Good afternoon, ${name}! ☀️`
    return `Good evening, ${name}! 🌙`
  }

  const formatSelectedDate = (dateString) => {
    const date = new Date(dateString)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)
    
    if (dateString === format(today, 'yyyy-MM-dd')) return 'Today'
    if (dateString === format(yesterday, 'yyyy-MM-dd')) return 'Yesterday'
    return format(date, 'MMMM d, yyyy')
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-softWhite dark:bg-dark-bg pb-20">
        {/* Header */}
        <div className="bg-gradient-to-br from-aqua via-aqua-400 to-coral px-6 pt-12 pb-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center mb-6">
              <motion.div
                className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4"
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  repeatType: "reverse" 
                }}
              >
                <span className="text-3xl">🤖</span>
              </motion.div>
              
              <h1 className="text-2xl font-bold mb-2">AI Assistant</h1>
              <p className="text-white/80 text-sm">{getGreeting()}</p>
            </div>
          </motion.div>
        </div>

        <div className="px-6 -mt-4 space-y-6">
          {/* Motivational Message Card */}
          <AquaCard className="bg-gradient-to-br from-aqua/5 to-coral/5">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-lg font-semibold text-navy dark:text-dark-text">Daily Motivation</h2>
              <AquaButton
                size="sm"
                variant="ghost"
                onClick={handleRefreshMessage}
                disabled={loadingMessage}
              >
                <motion.div
                  animate={{ rotate: loadingMessage ? 360 : 0 }}
                  transition={{ duration: 1, repeat: loadingMessage ? Infinity : 0 }}
                >
                  <FiRefreshCw />
                </motion.div>
              </AquaButton>
            </div>

            <div className="flex items-start space-x-3">
              <motion.div
                className="w-12 h-12 bg-aqua rounded-full flex items-center justify-center text-white flex-shrink-0"
                animate={{ 
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity 
                }}
              >
                🤖
              </motion.div>
              
              <div className="flex-1">
                <AIMessageBubble 
                  message={motivationalMessage}
                  loading={loadingMessage}
                  className="bg-white shadow-sm"
                />
              </div>
            </div>
          </AquaCard>

          {/* Daily Summary Card */}
          <AquaCard>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-navy dark:text-dark-text">Daily Summary</h2>
              <AquaButton
                size="sm"
                variant="ghost"
                onClick={handleRefreshSummary}
                disabled={loadingSummary}
              >
                <motion.div
                  animate={{ rotate: loadingSummary ? 360 : 0 }}
                  transition={{ duration: 1, repeat: loadingSummary ? Infinity : 0 }}
                >
                  <FiRefreshCw />
                </motion.div>
              </AquaButton>
            </div>

            {/* Date Selector */}
            <div className="flex items-center space-x-3 mb-6">
              <FiCalendar className="text-aqua" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-200 rounded-xl focus:border-aqua focus:ring-2 focus:ring-aqua/20 transition-all"
                max={format(new Date(), 'yyyy-MM-dd')}
              />
            </div>

            <div className="bg-gradient-to-r from-aqua/5 to-coral/5 dark:from-aqua/10 dark:to-coral/10 rounded-2xl p-4">
              <h3 className="font-medium text-navy dark:text-dark-text mb-3">
                Summary for {formatSelectedDate(selectedDate)}
              </h3>
              
              {loadingSummary ? (
                <div className="space-y-2">
                  <motion.div
                    className="h-4 bg-gray-200 dark:bg-dark-surface rounded animate-pulse"
                    style={{ width: '80%' }}
                  />
                  <motion.div
                    className="h-4 bg-gray-200 dark:bg-dark-surface rounded animate-pulse"
                    style={{ width: '60%' }}
                  />
                  <motion.div
                    className="h-4 bg-gray-200 dark:bg-dark-surface rounded animate-pulse"
                    style={{ width: '90%' }}
                  />
                </div>
              ) : (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-navy/80 dark:text-dark-text leading-relaxed"
                >
                  {dailySummary}
                </motion.p>
              )}
            </div>
          </AquaCard>

          {/* AI Tips Card */}
          <AquaCard className="bg-gradient-to-br from-coral/5 to-aqua/5">
            <h2 className="text-lg font-semibold text-navy dark:text-dark-text mb-4">Hydration Tips 💡</h2>
            
            <div className="space-y-3">
              {[
                { icon: '🌅', text: 'Start your day with a glass of water to kickstart your metabolism' },
                { icon: '⏰', text: 'Set regular reminders throughout the day to maintain consistent hydration' },
                { icon: '🥗', text: 'Eat water-rich foods like fruits and vegetables to supplement your intake' },
                { icon: '🏃‍♂️', text: 'Increase your water intake during and after exercise' }
              ].map((tip, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-start space-x-3 p-3 bg-white/50 dark:bg-dark-surface/50 rounded-xl"
                >
                  <span className="text-xl flex-shrink-0">{tip.icon}</span>
                  <p className="text-sm text-navy/80 dark:text-dark-text">{tip.text}</p>
                </motion.div>
              ))}
            </div>
          </AquaCard>

          {/* Quick Actions Card */}
          <AquaCard>
            <h2 className="text-lg font-semibold text-navy dark:text-dark-text mb-4">Quick Actions</h2>
            
            <div className="grid grid-cols-2 gap-3">
              <AquaButton
                variant="outline"
                onClick={handleRefreshMessage}
                loading={loadingMessage}
                className="flex flex-col items-center py-4"
              >
                <span className="text-2xl mb-1">🎯</span>
                <span className="text-sm">New Motivation</span>
              </AquaButton>
              
              <AquaButton
                variant="secondary"
                onClick={() => handleAddWater(250)}
                className="flex flex-col items-center py-4"
              >
                <span className="text-2xl mb-1">💧</span>
                <span className="text-sm">Log Water</span>
              </AquaButton>
            </div>
          </AquaCard>
        </div>

        <BottomNavBar onAddWater={handleAddWater} />
      </div>
    </ProtectedRoute>
  )
}