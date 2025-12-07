'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { useAuth } from '@/hooks/useAuth'
import { useAPI } from '@/hooks/useAPI'
import ProtectedRoute from '@/components/ProtectedRoute'
import BottomNavBar from '@/components/BottomNavBar'
import AquaCard from '@/components/AquaCard'
import ProgressCircle from '@/components/ProgressCircle'
import AIMessageBubble from '@/components/AIMessageBubble'
import WaterLogCard from '@/components/WaterLogCard'
import toast from 'react-hot-toast'

export default function DashboardPage() {
  const { user } = useAuth()
  const { logWater, getTodayLogs, getMotivationalMessage, loading } = useAPI()
  
  const [todayLogs, setTodayLogs] = useState([])
  const [dailyGoal] = useState(2000) // Default goal, should come from user settings
  const [aiMessage, setAiMessage] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  const totalWaterToday = todayLogs.reduce((sum, log) => sum + log.amount, 0)
  const progressPercentage = Math.min((totalWaterToday / dailyGoal) * 100, 100)

  const loadTodayData = async () => {
    try {
      const logsData = await getTodayLogs()
      setTodayLogs(logsData.logs || [])
    } catch (error) {
      console.error('Error loading today data:', error)
    }
  }

  const loadAIMessage = async () => {
    try {
      setAiLoading(true)
      const aiData = await getMotivationalMessage()
      setAiMessage(aiData.message || "Keep up the great work! Stay hydrated! 💧")
    } catch (error) {
      console.error('Error loading AI message:', error)
      setAiMessage("Keep up the great work! Stay hydrated! 💧")
    } finally {
      setAiLoading(false)
    }
  }

  useEffect(() => {
    loadTodayData()
    loadAIMessage()
  }, [])

  const handleAddWater = async (amount) => {
    try {
      await logWater({
        amount,
        timestamp: new Date().toISOString()
      })
      
      toast.success(`Added ${amount}ml! 💧`)
      await loadTodayData() // Refresh data
    } catch (error) {
      console.error('Error adding water:', error)
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await Promise.all([
      loadTodayData(),
      loadAIMessage()
    ])
    setRefreshing(false)
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-softWhite dark:bg-dark-bg pb-20">
        {/* Header */}
        <div className="bg-gradient-to-br from-aqua to-aqua-400 px-6 pt-12 pb-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold">
                  {getGreeting()}, {user?.name?.split(' ')[0]}! 👋
                </h1>
                <p className="text-white/80 text-sm">
                  {format(new Date(), 'EEEE, MMMM d')}
                </p>
              </div>
              
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
              >
                <motion.div
                  animate={{ rotate: refreshing ? 360 : 0 }}
                  transition={{ duration: 1, repeat: refreshing ? Infinity : 0 }}
                >
                  🔄
                </motion.div>
              </button>
            </div>
          </motion.div>
        </div>

        <div className="px-6 -mt-4 space-y-6">
          {/* Progress Card */}
          <AquaCard className="text-center">
            <h2 className="text-xl font-semibold text-navy dark:text-dark-text mb-4">Today's Progress</h2>
            
            <div className="flex items-center justify-center mb-6">
              <ProgressCircle
                progress={progressPercentage}
                size={140}
                color="#00C2D1"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-navy dark:text-dark-text">
                    {Math.round(progressPercentage)}%
                  </div>
                  <div className="text-sm text-navy/60 dark:text-dark-muted">
                    {totalWaterToday}ml / {dailyGoal}ml
                  </div>
                </div>
              </ProgressCircle>
            </div>

            {progressPercentage >= 100 ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", bounce: 0.6 }}
                className="bg-aqua/10 dark:bg-aqua/20 rounded-2xl p-4"
              >
                <span className="text-2xl">🎉</span>
                <p className="text-navy dark:text-dark-text font-medium mt-2">
                  Congratulations! You've reached your daily goal!
                </p>
              </motion.div>
            ) : (
              <div className="text-navy/60 dark:text-dark-muted">
                <span className="font-medium text-aqua">
                  {dailyGoal - totalWaterToday}ml
                </span> left to reach your goal
              </div>
            )}
          </AquaCard>

          {/* AI Message */}
          <AquaCard className="bg-gradient-to-br from-aqua/5 to-coral/5">
            <div className="flex items-start space-x-3">
              <motion.div
                className="w-10 h-10 bg-aqua rounded-full flex items-center justify-center text-white flex-shrink-0"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                🤖
              </motion.div>
              
              <div className="flex-1">
                <AIMessageBubble 
                  message={aiMessage}
                  loading={aiLoading}
                  className="bg-white shadow-sm"
                />
              </div>
            </div>
          </AquaCard>

          {/* Today's Logs */}
          <AquaCard>
            <h3 className="text-lg font-semibold text-navy dark:text-dark-text mb-4">Today's Water Logs</h3>
            
            {todayLogs.length > 0 ? (
              <div className="space-y-3">
                {todayLogs.slice(0, 3).map((log, index) => (
                  <WaterLogCard 
                    key={log.id || `log-${index}-${log.timestamp || Date.now()}`} 
                    log={log}
                    onEdit={() => {}} // TODO: Implement edit functionality
                    onDelete={() => {}} // TODO: Implement delete functionality
                  />
                ))}
                
                {todayLogs.length > 3 && (
                  <div className="text-center pt-2">
                    <button className="text-aqua font-medium text-sm">
                      View all {todayLogs.length} logs
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8 text-navy/60 dark:text-dark-muted">
                <span className="text-4xl mb-2 block">💧</span>
                <p>No water logged today yet</p>
                <p className="text-sm">Tap the + button to log your first drink!</p>
              </div>
            )}
          </AquaCard>
        </div>

        <BottomNavBar onAddWater={handleAddWater} />
      </div>
    </ProtectedRoute>
  )
}