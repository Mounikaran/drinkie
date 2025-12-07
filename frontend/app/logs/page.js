'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format, subDays, isToday, isYesterday } from 'date-fns'
import { FiCalendar, FiFilter, FiEdit3, FiTrash2 } from 'react-icons/fi'
import { useAPI } from '@/hooks/useAPI'
import ProtectedRoute from '@/components/ProtectedRoute'
import BottomNavBar from '@/components/BottomNavBar'
import AquaCard from '@/components/AquaCard'
import AquaButton from '@/components/AquaButton'
import InputField from '@/components/InputField'
import WaterLogCard from '@/components/WaterLogCard'
import toast from 'react-hot-toast'

export default function LogsPage() {
  const { getLogs, logWater, loading } = useAPI()
  
  const [logs, setLogs] = useState([])
  const [filteredLogs, setFilteredLogs] = useState([])
  const [selectedDate, setSelectedDate] = useState('')

  const loadLogs = async (params = {}) => {
    try {
      const logsData = await getLogs(params)
      setLogs(logsData.logs || [])
      setFilteredLogs(logsData.logs || [])
    } catch (error) {
      console.error('Error loading logs:', error)
    }
  }

  useEffect(() => {
    loadLogs()
  }, [])

  useEffect(() => {
    // For now, we only have today's logs, so date filtering shows today or empty
    if (selectedDate) {
      const today = format(new Date(), 'yyyy-MM-dd')
      if (selectedDate === today) {
        setFilteredLogs(logs)
      } else {
        setFilteredLogs([]) // No logs for other dates yet
      }
    } else {
      setFilteredLogs(logs)
    }
  }, [selectedDate, logs])

  const handleAddWater = async (amount) => {
    try {
      await logWater({
        amount,
        timestamp: new Date().toISOString()
      })
      
      toast.success(`Added ${amount}ml! 💧`)
      await loadLogs() // Refresh logs
    } catch (error) {
      console.error('Error adding water:', error)
    }
  }

  // Note: Edit and delete functionality not available yet
  const handleEditLog = (log) => {
    toast('Edit functionality coming soon!', { icon: '🚧' })
  }

  const handleDeleteLog = (logId) => {
    toast('Delete functionality coming soon!', { icon: '🚧' })
  }

  const clearDateFilter = () => {
    setSelectedDate('')
  }

  const formatLogDate = (timestamp) => {
    const date = new Date(timestamp)
    if (isToday(date)) return 'Today'
    if (isYesterday(date)) return 'Yesterday'
    return format(date, 'MMM d, yyyy')
  }

  const groupLogsByDate = (logs) => {
    const grouped = {}
    logs.forEach(log => {
      const dateKey = format(new Date(log.timestamp), 'yyyy-MM-dd')
      if (!grouped[dateKey]) {
        grouped[dateKey] = []
      }
      grouped[dateKey].push(log)
    })
    return grouped
  }

  const groupedLogs = groupLogsByDate(filteredLogs)
  const sortedDates = Object.keys(groupedLogs).sort((a, b) => new Date(b) - new Date(a))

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
            <h1 className="text-2xl font-bold mb-2">Water Logs 📊</h1>
            <p className="text-white/80 text-sm">Track your hydration history</p>
          </motion.div>
        </div>

        <div className="px-6 -mt-4 space-y-4">
          {/* Filter Card */}
          <AquaCard className="p-4">
            <div className="flex items-center space-x-3 mb-2">
              <FiCalendar className="text-aqua text-lg" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-200 dark:border-dark-surface rounded-xl focus:border-aqua focus:ring-2 focus:ring-aqua/20 transition-all bg-white dark:bg-dark-surface text-navy dark:text-dark-text"
                max={format(new Date(), 'yyyy-MM-dd')}
              />
              {selectedDate && (
                <AquaButton
                  size="sm"
                  variant="ghost"
                  onClick={clearDateFilter}
                >
                  Clear
                </AquaButton>
              )}
            </div>
            <p className="text-xs text-navy/60 dark:text-dark-muted">
              📝 Currently showing today's logs only. Historical logs coming soon!
            </p>
          </AquaCard>

          {/* Stats Card */}
          <AquaCard className="p-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-navy dark:text-dark-text">
                  {filteredLogs.reduce((sum, log) => sum + log.amount, 0)}ml
                </div>
                <div className="text-xs text-navy/60 dark:text-dark-muted">Total</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-navy dark:text-dark-text">{filteredLogs.length}</div>
                <div className="text-xs text-navy/60 dark:text-dark-muted">Logs</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-navy dark:text-dark-text">
                  {filteredLogs.length > 0 ? Math.round(filteredLogs.reduce((sum, log) => sum + log.amount, 0) / filteredLogs.length) : 0}ml
                </div>
                <div className="text-xs text-navy/60 dark:text-dark-muted">Average</div>
              </div>
            </div>
          </AquaCard>

          {/* Logs List */}
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-white dark:bg-dark-card rounded-2xl p-4 animate-pulse">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gray-200 dark:bg-dark-surface rounded-full"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 dark:bg-dark-surface rounded mb-2"></div>
                      <div className="h-3 bg-gray-200 dark:bg-dark-surface rounded w-1/2"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : sortedDates.length > 0 ? (
            <div className="space-y-6">
              {sortedDates.map(date => (
                <motion.div
                  key={date}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-navy dark:text-dark-text">
                      {formatLogDate(groupedLogs[date][0].timestamp)}
                    </h3>
                    <span className="text-sm text-aqua font-medium">
                      {groupedLogs[date].reduce((sum, log) => sum + log.amount, 0)}ml total
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    {groupedLogs[date].map(log => (
                      <WaterLogCard
                        key={log.logId}
                        log={log}
                        onEdit={handleEditLog}
                        onDelete={handleDeleteLog}
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <AquaCard className="text-center py-12">
              <span className="text-6xl mb-4 block">💧</span>
              <h3 className="text-xl font-semibold text-navy dark:text-dark-text mb-2">No logs found</h3>
              <p className="text-navy/60 dark:text-dark-muted mb-6">
                {selectedDate 
                  ? selectedDate === format(new Date(), 'yyyy-MM-dd')
                    ? 'No water logged today yet'
                    : 'Historical logs not available yet - only today\'s logs are shown'
                  : 'Start logging your water intake to see your history here'
                }
              </p>
              {!selectedDate && (
                <AquaButton onClick={() => handleAddWater(250)}>
                  Log Your First Drink
                </AquaButton>
              )}
            </AquaCard>
          )}
        </div>

        <BottomNavBar onAddWater={handleAddWater} />
      </div>
    </ProtectedRoute>
  )
}