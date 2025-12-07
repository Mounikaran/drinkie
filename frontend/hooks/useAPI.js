'use client'

import { useState, useCallback } from 'react'
import { waterAPI, reminderAPI, aiAPI } from '@/lib/api'
import toast from 'react-hot-toast'

export const useAPI = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const executeAPI = useCallback(async (apiFunction, ...args) => {
    try {
      setLoading(true)
      setError(null)
      const result = await apiFunction(...args)
      return result
    } catch (err) {
      setError(err)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Water API hooks
  const logWater = useCallback((data) => executeAPI(waterAPI.logWater, data), [executeAPI])
  const getTodayLogs = useCallback(() => executeAPI(waterAPI.getTodayLogs), [executeAPI])
  const getLogs = useCallback((params) => executeAPI(waterAPI.getLogs, params), [executeAPI])

  // Reminder API hooks
  const getReminders = useCallback(() => executeAPI(reminderAPI.getReminders), [executeAPI])
  const createReminder = useCallback((data) => executeAPI(reminderAPI.createReminder, data), [executeAPI])
  const updateReminder = useCallback((id, data) => executeAPI(reminderAPI.updateReminder, id, data), [executeAPI])
  const deleteReminder = useCallback((id) => executeAPI(reminderAPI.deleteReminder, id), [executeAPI])
  const toggleReminder = useCallback((id, enabled) => executeAPI(reminderAPI.toggleReminder, id, enabled), [executeAPI])

  // AI API hooks
  const getMotivationalMessage = useCallback(() => executeAPI(aiAPI.getMotivationalMessage), [executeAPI])
  const getDailySummary = useCallback((date) => executeAPI(aiAPI.getDailySummary, date), [executeAPI])

  return {
    loading,
    error,
    // Water methods
    logWater,
    getTodayLogs,
    getLogs,
    // Reminder methods
    getReminders,
    createReminder,
    updateReminder,
    deleteReminder,
    toggleReminder,
    // AI methods
    getMotivationalMessage,
    getDailySummary,
  }
}