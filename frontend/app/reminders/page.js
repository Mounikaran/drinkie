'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlus, FiClock } from 'react-icons/fi'
import { useAPI } from '@/hooks/useAPI'
import ProtectedRoute from '@/components/ProtectedRoute'
import BottomNavBar from '@/components/BottomNavBar'
import AquaCard from '@/components/AquaCard'
import AquaButton from '@/components/AquaButton'
import InputField from '@/components/InputField'
import ReminderCard from '@/components/ReminderCard'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'

export default function RemindersPage() {
  const { getReminders, createReminder, updateReminder, deleteReminder, toggleReminder, loading } = useAPI()
  
  const [reminders, setReminders] = useState([])
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingReminder, setEditingReminder] = useState(null)
  const [formData, setFormData] = useState({
    time: '',
    message: '',
    days: []
  })

  const daysOfWeek = [
    { id: 0, label: 'Sun', name: 'Sunday' },
    { id: 1, label: 'Mon', name: 'Monday' },
    { id: 2, label: 'Tue', name: 'Tuesday' },
    { id: 3, label: 'Wed', name: 'Wednesday' },
    { id: 4, label: 'Thu', name: 'Thursday' },
    { id: 5, label: 'Fri', name: 'Friday' },
    { id: 6, label: 'Sat', name: 'Saturday' },
  ]

  const loadReminders = async () => {
    try {
      const remindersData = await getReminders()
      setReminders(remindersData.reminders || [])
    } catch (error) {
      console.error('Error loading reminders:', error)
    }
  }

  useEffect(() => {
    loadReminders()
  }, [])

  const handleAddWater = async (amount) => {
    // This would typically come from a water logging hook/service
    toast.success(`Added ${amount}ml! 💧`)
  }

  const handleCreateReminder = () => {
    setEditingReminder(null)
    setFormData({
      time: '09:00',
      message: 'Time to hydrate! 💧',
      days: [1, 2, 3, 4, 5] // Weekdays by default
    })
    setShowCreateModal(true)
  }

  const handleEditReminder = (reminder) => {
    setEditingReminder(reminder)
    setFormData({
      time: reminder.time,
      message: reminder.message,
      days: reminder.days || []
    })
    setShowCreateModal(true)
  }

  const handleSaveReminder = async () => {
    if (!formData.time || !formData.message) {
      toast.error('Please fill in all required fields')
      return
    }

    if (formData.days.length === 0) {
      toast.error('Please select at least one day')
      return
    }

    try {
      if (editingReminder) {
        await updateReminder(editingReminder.id, formData)
        toast.success('Reminder updated successfully!')
      } else {
        await createReminder(formData)
        toast.success('Reminder created successfully!')
      }
      
      setShowCreateModal(false)
      await loadReminders()
    } catch (error) {
      console.error('Error saving reminder:', error)
    }
  }

  const handleToggleReminder = async (id, enabled) => {
    try {
      await toggleReminder(id, enabled)
      toast.success(enabled ? 'Reminder enabled' : 'Reminder disabled')
      await loadReminders()
    } catch (error) {
      console.error('Error toggling reminder:', error)
    }
  }

  const handleDeleteReminder = async (id) => {
    if (!confirm('Are you sure you want to delete this reminder?')) return
    
    try {
      await deleteReminder(id)
      toast.success('Reminder deleted successfully!')
      await loadReminders()
    } catch (error) {
      console.error('Error deleting reminder:', error)
    }
  }

  const toggleDay = (dayId) => {
    setFormData(prev => ({
      ...prev,
      days: prev.days.includes(dayId) 
        ? prev.days.filter(d => d !== dayId)
        : [...prev.days, dayId].sort()
    }))
  }

  const ReminderModal = () => (
    <AnimatePresence>
      {showCreateModal && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCreateModal(false)}
          />
          <motion.div
            className="fixed bottom-0 left-0 right-0 bg-white dark:bg-dark-card rounded-t-3xl p-6 z-50 max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <div className="w-12 h-1 bg-gray-300 dark:bg-dark-surface rounded-full mx-auto mb-6"></div>
            
            <h3 className="text-xl font-semibold text-navy dark:text-dark-text mb-6 text-center">
              {editingReminder ? 'Edit Reminder' : 'Create Reminder'}
            </h3>

            <div className="space-y-6 mb-6">
              <InputField
                label="Time"
                type="time"
                value={formData.time}
                onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                icon={FiClock}
                required
              />
              
              <InputField
                label="Message"
                type="text"
                value={formData.message}
                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                placeholder="Reminder message..."
                required
              />

              <div>
                <label className="block text-sm font-medium text-navy dark:text-dark-text mb-3">
                  Repeat on days <span className="text-coral">*</span>
                </label>
                <div className="grid grid-cols-7 gap-2">
                  {daysOfWeek.map(day => (
                    <motion.button
                      key={day.id}
                      type="button"
                      onClick={() => toggleDay(day.id)}
                      className={`p-3 rounded-xl text-sm font-medium transition-colors ${
                        formData.days.includes(day.id)
                          ? 'bg-aqua text-white'
                          : 'bg-gray-100 dark:bg-dark-surface text-navy dark:text-dark-text hover:bg-gray-200 dark:hover:bg-dark-muted'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {day.label}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <AquaButton
                variant="outline"
                className="flex-1"
                onClick={() => setShowCreateModal(false)}
              >
                Cancel
              </AquaButton>
              
              <AquaButton
                className="flex-1"
                onClick={handleSaveReminder}
                loading={loading}
              >
                {editingReminder ? 'Update' : 'Create'} Reminder
              </AquaButton>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-softWhite dark:bg-dark-bg pb-20">
        {/* Header */}
        <div className="bg-gradient-to-br from-aqua to-aqua-400 px-6 pt-12 pb-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-between items-center"
          >
            <div>
              <h1 className="text-2xl font-bold mb-2">Reminders ⏰</h1>
              <p className="text-white/80 text-sm">Never forget to stay hydrated</p>
            </div>
            
            <AquaButton
              onClick={handleCreateReminder}
              className="bg-white/20 hover:bg-white/30 text-white border-0"
              size="sm"
            >
              <FiPlus className="mr-2" />
              Add
            </AquaButton>
          </motion.div>
        </div>

        <div className="px-6 -mt-4 space-y-4">
          {/* Stats Card */}
          <AquaCard className="p-4">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-navy dark:text-dark-text">
                  {reminders.filter(r => r.enabled).length}
                </div>
                <div className="text-xs text-navy/60 dark:text-dark-muted">Active</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-navy dark:text-dark-text">{reminders.length}</div>
                <div className="text-xs text-navy/60 dark:text-dark-muted">Total</div>
              </div>
            </div>
          </AquaCard>

          {/* Reminders List */}
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-white dark:bg-dark-card rounded-2xl p-4 animate-pulse">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gray-200 dark:bg-dark-surface rounded-full"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 dark:bg-dark-surface rounded mb-2"></div>
                      <div className="h-3 bg-gray-200 dark:bg-dark-surface rounded w-2/3"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : reminders.length > 0 ? (
            <div className="space-y-4">
              {reminders.map(reminder => (
                <ReminderCard
                  key={reminder.id}
                  reminder={reminder}
                  onToggle={handleToggleReminder}
                  onEdit={handleEditReminder}
                  onDelete={handleDeleteReminder}
                />
              ))}
            </div>
          ) : (
            <AquaCard className="text-center py-12">
              <motion.span 
                className="text-6xl mb-4 block"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ⏰
              </motion.span>
              <h3 className="text-xl font-semibold text-navy dark:text-dark-text mb-2">No reminders yet</h3>
              <p className="text-navy/60 dark:text-dark-muted mb-6">
                Create your first reminder to stay on track with your hydration goals
              </p>
              <AquaButton onClick={handleCreateReminder}>
                <FiPlus className="mr-2" />
                Create First Reminder
              </AquaButton>
            </AquaCard>
          )}
        </div>

        <ReminderModal />
        <BottomNavBar onAddWater={handleAddWater} />
      </div>
    </ProtectedRoute>
  )
}