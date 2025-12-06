const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

class ApiClient {
  constructor() {
    this.baseUrl = API_URL;
  }

  getToken() {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('accessToken');
    }
    return null;
  }

  async request(endpoint, options = {}) {
    const token = this.getToken();
    
    const config = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    };

    const response = await fetch(`${this.baseUrl}${endpoint}`, config);
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Request failed' }));
      throw new Error(error.message || `HTTP error ${response.status}`);
    }

    return response.json();
  }

  // Auth
  async signup(data) {
    return this.request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async login(data) {
    const result = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    
    if (result.accessToken) {
      localStorage.setItem('accessToken', result.accessToken);
      localStorage.setItem('idToken', result.idToken);
      localStorage.setItem('refreshToken', result.refreshToken);
    }
    
    return result;
  }

  logout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('idToken');
    localStorage.removeItem('refreshToken');
  }

  // User
  async getProfile() {
    return this.request('/user/profile');
  }

  async updateSettings(data) {
    return this.request('/user/settings', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Water
  async logWater(amount, unit = 'ml') {
    return this.request('/water/log', {
      method: 'POST',
      body: JSON.stringify({ amount, unit }),
    });
  }

  async getTodayWater() {
    return this.request('/water/today');
  }

  // Reminders
  async createReminder(data) {
    return this.request('/reminder/create', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getReminders() {
    return this.request('/reminder/list');
  }

  async updateReminder(id, data) {
    return this.request(`/reminder/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteReminder(id) {
    return this.request(`/reminder/${id}`, {
      method: 'DELETE',
    });
  }

  // AI
  async generateMessage(tone = 'friendly', messageType = 'reminder') {
    return this.request('/ai/generate-message', {
      method: 'POST',
      body: JSON.stringify({ tone, messageType }),
    });
  }

  async getTodaySummary() {
    return this.request('/ai/today-summary');
  }

  async getMessageHistory() {
    return this.request('/ai/messages');
  }
}

export const api = new ApiClient();
export default api;
