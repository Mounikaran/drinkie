'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiUser, FiTarget, FiBell, FiLogOut, FiSave, FiMoon } from 'react-icons/fi'
import { useAuth } from '@/hooks/useAuth'
import { useTheme } from '@/lib/theme'
import { userAPI } from '@/lib/api'
import ProtectedRoute from '@/components/ProtectedRoute'
import BottomNavBar from '@/components/BottomNavBar'
import AquaCard from '@/components/AquaCard'
import AquaButton from '@/components/AquaButton'
import InputField from '@/components/InputField'
import ThemeToggle from '@/components/ThemeToggle'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

export default function SettingsPage() {
  const { user, logout, updateProfile } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const router = useRouter()
  
  const [loading, setLoading] = useState(false)
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    dailyGoal: 2000
  })
  const [notificationSettings, setNotificationSettings] = useState({
    reminderNotifications: true,
    achievementNotifications: true,
    weeklyReports: false
  })

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        email: user.email || '',
        dailyGoal: user.dailyGoal || 2000
      })
      
      // Load user settings if available
      setNotificationSettings({
        reminderNotifications: user.settings?.reminderNotifications ?? true,
        achievementNotifications: user.settings?.achievementNotifications ?? true,
        weeklyReports: user.settings?.weeklyReports ?? false
      })
    }
  }, [user])

  const handleAddWater = async (amount) => {
    toast.success(`Added ${amount}ml! 💧`)
  }

  const handleSaveProfile = async () => {
    try {
      setLoading(true)
      await updateProfile(profileData)
      toast.success('Profile updated successfully!')
    } catch (error) {
      console.error('Error updating profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSaveSettings = async () => {
    try {
      setLoading(true)
      await userAPI.updateSettings(notificationSettings)
      toast.success('Settings updated successfully!')
    } catch (error) {
      console.error('Error updating settings:', error)
      toast.error('Failed to update settings')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    if (confirm('Are you sure you want to log out?')) {
      await logout()
      router.push('/auth/login')
    }
  }

  const toggleNotification = (key) => {
    setNotificationSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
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
            <div className="text-center">
              <motion.div
                className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4"
                animate={{ 
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity 
                }}
              >
                <FiUser className="text-2xl" />
              </motion.div>
              
              <h1 className="text-2xl font-bold mb-2">Settings ⚙️</h1>
              <p className="text-white/80 text-sm">Customize your Drinkie experience</p>
            </div>
          </motion.div>
        </div>

        <div className="px-6 -mt-4 space-y-6">
          {/* Profile Settings */}
          <AquaCard>
            <div className="flex items-center mb-4">
              <FiUser className="text-aqua mr-3" />
              <h2 className="text-lg font-semibold text-navy dark:text-dark-text">Profile Settings</h2>
            </div>

            <div className="space-y-4">
              <InputField
                label="Full Name"
                type="text"
                value={profileData.name}
                onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter your name"
                icon={FiUser}
              />
              
              <InputField
                label="Email"
                type="email"
                value={profileData.email}
                onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="Enter your email"
                disabled
                className="opacity-75"
              />
              
              <InputField
                label="Daily Goal (ml)"
                type="number"
                value={profileData.dailyGoal}
                onChange={(e) => setProfileData(prev => ({ ...prev, dailyGoal: parseInt(e.target.value) || 0 }))}
                placeholder="Daily hydration goal"
                icon={FiTarget}
                min="500"
                max="5000"
                step="250"
              />
              
              <AquaButton
                onClick={handleSaveProfile}
                loading={loading}
                className="w-full"
              >
                <FiSave className="mr-2" />
                Save Profile
              </AquaButton>
            </div>
          </AquaCard>

          {/* Goal Presets */}
          <AquaCard>
            <div className="flex items-center mb-4">
              <FiTarget className="text-coral mr-3" />
              <h2 className="text-lg font-semibold text-navy dark:text-dark-text">Quick Goal Setup</h2>
            </div>
            
            <p className="text-navy/60 dark:text-dark-muted text-sm mb-4">
              Choose a daily hydration goal based on your lifestyle
            </p>

            <div className="grid grid-cols-2 gap-3">
              {[
                { amount: 1500, label: 'Light', desc: '6 cups' },
                { amount: 2000, label: 'Moderate', desc: '8 cups' },
                { amount: 2500, label: 'Active', desc: '10 cups' },
                { amount: 3000, label: 'Intense', desc: '12 cups' }
              ].map(preset => (
                <motion.button
                  key={preset.amount}
                  onClick={() => setProfileData(prev => ({ ...prev, dailyGoal: preset.amount }))}
                  className={`p-3 rounded-2xl border-2 transition-all ${
                    profileData.dailyGoal === preset.amount
                      ? 'border-aqua bg-aqua/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="text-lg font-semibold text-navy dark:text-dark-text">{preset.amount}ml</div>
                  <div className="text-sm text-aqua font-medium">{preset.label}</div>
                  <div className="text-xs text-navy/60 dark:text-dark-muted">{preset.desc}</div>
                </motion.button>
              ))}
            </div>
          </AquaCard>

          {/* Theme Settings */}
          <AquaCard>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <FiMoon className="text-coral mr-3" />
                <div>
                  <h2 className="text-lg font-semibold text-navy dark:text-dark-text">Appearance</h2>
                  <p className="text-sm text-navy/60 dark:text-dark-muted">
                    {isDark ? 'Dark mode is enabled' : 'Light mode is enabled'}
                  </p>
                </div>
              </div>
              <ThemeToggle />
            </div>
          </AquaCard>

          {/* Notification Settings */}
          <AquaCard>
            <div className="flex items-center mb-4">
              <FiBell className="text-coral mr-3" />
              <h2 className="text-lg font-semibold text-navy dark:text-dark-text">Notifications</h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  key: 'reminderNotifications',
                  title: 'Reminder Notifications',
                  description: 'Get notified when it\'s time to drink water'
                },
                {
                  key: 'achievementNotifications',
                  title: 'Achievement Notifications',
                  description: 'Celebrate when you reach your daily goals'
                },
                {
                  key: 'weeklyReports',
                  title: 'Weekly Reports',
                  description: 'Receive weekly hydration summaries'
                }
              ].map(setting => (
                <div key={setting.key} className="flex items-center justify-between py-3">
                  <div className="flex-1">
                    <h3 className="font-medium text-navy dark:text-dark-text">{setting.title}</h3>
                    <p className="text-sm text-navy/60 dark:text-dark-muted">{setting.description}</p>
                  </div>
                  
                  <motion.button
                    onClick={() => toggleNotification(setting.key)}
                    className={`w-12 h-6 rounded-full transition-colors relative ${
                      notificationSettings[setting.key] ? 'bg-aqua' : 'bg-gray-300'
                    }`}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      className="w-5 h-5 bg-white rounded-full absolute top-0.5"
                      animate={{ x: notificationSettings[setting.key] ? 26 : 2 }}
                      transition={{ duration: 0.2 }}
                    />
                  </motion.button>
                </div>
              ))}
            </div>
            
            <AquaButton
              onClick={handleSaveSettings}
              loading={loading}
              variant="secondary"
              className="w-full mt-4"
            >
              <FiSave className="mr-2" />
              Save Notification Settings
            </AquaButton>
          </AquaCard>

          {/* App Info */}
          <AquaCard>
            <h2 className="text-lg font-semibold text-navy dark:text-dark-text mb-4">About Drinkie</h2>
            
            <div className="text-center py-6">
              <motion.div
                className="w-16 h-16 bg-aqua rounded-2xl flex items-center justify-center mx-auto mb-4"
                animate={{ 
                  rotate: [0, 10, -10, 0],
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity 
                }}
              >
                <span className="text-2xl">💧</span>
              </motion.div>
              
              <h3 className="font-semibold text-navy dark:text-dark-text mb-2">Drinkie v1.0.0</h3>
              <p className="text-navy/60 dark:text-dark-muted text-sm mb-4">
                Your friendly hydration companion, helping you stay healthy and hydrated every day.
              </p>
              
              <div className="text-xs text-navy/50 dark:text-dark-muted">
                Made with ❤️ for your health
              </div>
            </div>
          </AquaCard>

          {/* Logout */}
          <AquaCard>
            <AquaButton
              onClick={handleLogout}
              variant="outline"
              className="w-full border-coral text-coral hover:bg-coral hover:text-white"
            >
              <FiLogOut className="mr-2" />
              Log Out
            </AquaButton>
          </AquaCard>
        </div>

        <BottomNavBar onAddWater={handleAddWater} />
      </div>
    </ProtectedRoute>
  )
}