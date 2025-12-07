import axiosInstance from './axiosInstance'

// Auth APIs
export const authAPI = {
  signup: async (userData) => {
    const response = await axiosInstance.post('/auth/signup', userData)
    return response.data
  },
  
  login: async (credentials) => {
    const response = await axiosInstance.post('/auth/login', credentials)
    return response.data
  },
  
  verifyEmail: async (verificationData) => {
    const response = await axiosInstance.post('/auth/verify', verificationData)
    return response.data
  },
  
  resendCode: async (email) => {
    const response = await axiosInstance.post('/auth/resend-code', { email })
    return response.data
  },
  
  refreshToken: async (refreshToken) => {
    const response = await axiosInstance.post('/auth/refresh', { refreshToken })
    return response.data
  }
}

// User APIs
export const userAPI = {
  getProfile: async () => {
    const response = await axiosInstance.get('/user/profile')
    return response.data
  },
  
  updateSettings: async (settings) => {
    const response = await axiosInstance.put('/user/settings', settings)
    return response.data
  }
}

// Water logging APIs
export const waterAPI = {
  logWater: async (waterData) => {
    const response = await axiosInstance.post('/water/log', waterData)
    return response.data
  },
  
  getTodayLogs: async () => {
    const response = await axiosInstance.get('/water/today')
    return response.data
  },
  
  // For now, use getTodayLogs for all logs until we implement date range endpoints
  getLogs: async (params = {}) => {
    const response = await axiosInstance.get('/water/today')
    return response.data
  }
}

// Reminder APIs
export const reminderAPI = {
  getReminders: async () => {
    const response = await axiosInstance.get('/reminder/list')
    return response.data
  },
  
  createReminder: async (reminderData) => {
    const response = await axiosInstance.post('/reminder/create', reminderData)
    return response.data
  },
  
  updateReminder: async (reminderId, updateData) => {
    const response = await axiosInstance.put(`/reminder/${reminderId}`, updateData)
    return response.data
  },
  
  deleteReminder: async (reminderId) => {
    const response = await axiosInstance.delete(`/reminder/${reminderId}`)
    return response.data
  },
  
  toggleReminder: async (reminderId, enabled) => {
    const response = await axiosInstance.put(`/reminder/${reminderId}`, { enabled })
    return response.data
  }
}

// AI APIs
export const aiAPI = {
  getMotivationalMessage: async () => {
    const response = await axiosInstance.post('/ai/generate-message', {
      tone: 'encouraging',
      messageType: 'motivational'
    })
    return response.data
  },
  
  getDailySummary: async () => {
    const response = await axiosInstance.get('/ai/today-summary')
    return response.data
  }
}