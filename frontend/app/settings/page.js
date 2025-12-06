'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';
import AquaCard from '../../components/AquaCard';
import AquaButton from '../../components/AquaButton';
import api from '../../lib/api';
import styles from './page.module.css';

export default function SettingsPage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    hydrationGoal: 2000,
    reminderTone: 'friendly',
    notificationEnabled: true
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await api.getProfile();
      setProfile(data);
      setFormData({
        name: data.name || '',
        hydrationGoal: data.hydrationGoal || 2000,
        reminderTone: data.preferences?.reminderTone || 'friendly',
        notificationEnabled: data.preferences?.notificationEnabled !== false
      });
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      await api.updateSettings({
        name: formData.name,
        hydrationGoal: parseInt(formData.hydrationGoal),
        preferences: {
          reminderTone: formData.reminderTone,
          notificationEnabled: formData.notificationEnabled
        }
      });
      setMessage('✅ Settings saved successfully!');
    } catch (error) {
      setMessage('❌ Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    api.logout();
    window.location.href = '/login';
  };

  if (loading) {
    return (
      <div className={styles.page}>
        <Navbar />
        <main className={styles.main}>
          <div className={styles.loading}>Loading settings...</div>
        </main>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Navbar user={profile} />
      
      <main className={styles.main}>
        <div className={styles.container}>
          <h1 className={styles.title}>⚙️ Settings</h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <AquaCard className={styles.card}>
              <form onSubmit={handleSave} className={styles.form}>
                {message && (
                  <div className={message.includes('✅') ? styles.success : styles.error}>
                    {message}
                  </div>
                )}

                <div className={styles.section}>
                  <h3 className={styles.sectionTitle}>Profile</h3>
                  
                  <div className={styles.field}>
                    <label>Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Your name"
                    />
                  </div>

                  <div className={styles.field}>
                    <label>Email</label>
                    <input
                      type="email"
                      value={profile?.email || ''}
                      disabled
                      className={styles.disabled}
                    />
                  </div>
                </div>

                <div className={styles.section}>
                  <h3 className={styles.sectionTitle}>Hydration Goal</h3>
                  
                  <div className={styles.field}>
                    <label>Daily Goal (ml)</label>
                    <input
                      type="number"
                      value={formData.hydrationGoal}
                      onChange={(e) => setFormData({...formData, hydrationGoal: e.target.value})}
                      min="500"
                      max="10000"
                    />
                  </div>

                  <div className={styles.goalPresets}>
                    {[1500, 2000, 2500, 3000].map(goal => (
                      <button
                        key={goal}
                        type="button"
                        className={`${styles.presetBtn} ${formData.hydrationGoal == goal ? styles.active : ''}`}
                        onClick={() => setFormData({...formData, hydrationGoal: goal})}
                      >
                        {goal}ml
                      </button>
                    ))}
                  </div>
                </div>

                <div className={styles.section}>
                  <h3 className={styles.sectionTitle}>Notification Preferences</h3>
                  
                  <div className={styles.field}>
                    <label>Reminder Tone</label>
                    <select
                      value={formData.reminderTone}
                      onChange={(e) => setFormData({...formData, reminderTone: e.target.value})}
                    >
                      <option value="cute">🌸 Cute</option>
                      <option value="friendly">😊 Friendly</option>
                      <option value="encouraging">💪 Encouraging</option>
                      <option value="strict">📢 Strict</option>
                    </select>
                  </div>

                  <div className={styles.toggle}>
                    <span>Enable Notifications</span>
                    <label className={styles.switch}>
                      <input
                        type="checkbox"
                        checked={formData.notificationEnabled}
                        onChange={(e) => setFormData({...formData, notificationEnabled: e.target.checked})}
                      />
                      <span className={styles.slider}></span>
                    </label>
                  </div>
                </div>

                <AquaButton type="submit" fullWidth loading={saving}>
                  Save Settings
                </AquaButton>
              </form>
            </AquaCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <AquaCard className={styles.card}>
              <h3 className={styles.sectionTitle}>Account</h3>
              <p className={styles.subtle}>Signed in as {profile?.email}</p>
              <AquaButton variant="outline" onClick={handleLogout} fullWidth>
                Log Out
              </AquaButton>
            </AquaCard>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
