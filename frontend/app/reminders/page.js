'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../../components/Navbar';
import AquaCard from '../../components/AquaCard';
import AquaButton from '../../components/AquaButton';
import ReminderCard from '../../components/ReminderCard';
import EmptyState from '../../components/EmptyState';
import api from '../../lib/api';
import styles from './page.module.css';

export default function RemindersPage() {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    type: 'hydration',
    times: ['09:00', '12:00', '15:00', '18:00'],
    message: ''
  });

  useEffect(() => {
    loadReminders();
  }, []);

  const loadReminders = async () => {
    try {
      const data = await api.getReminders();
      setReminders(data.reminders || []);
    } catch (error) {
      console.error('Failed to load reminders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.createReminder({
        type: formData.type,
        schedule: {
          times: formData.times.filter(t => t),
          frequency: 'daily'
        },
        message: formData.message
      });
      loadReminders();
      setShowForm(false);
      setFormData({ type: 'hydration', times: ['09:00', '12:00', '15:00', '18:00'], message: '' });
    } catch (error) {
      console.error('Failed to create reminder:', error);
    }
  };

  const handleToggle = async (reminderId, active) => {
    try {
      await api.updateReminder(reminderId, { active });
      loadReminders();
    } catch (error) {
      console.error('Failed to toggle reminder:', error);
    }
  };

  const handleDelete = async (reminderId) => {
    try {
      await api.deleteReminder(reminderId);
      loadReminders();
    } catch (error) {
      console.error('Failed to delete reminder:', error);
    }
  };

  const addTimeSlot = () => {
    setFormData({ ...formData, times: [...formData.times, ''] });
  };

  const updateTime = (index, value) => {
    const newTimes = [...formData.times];
    newTimes[index] = value;
    setFormData({ ...formData, times: newTimes });
  };

  return (
    <div className={styles.page}>
      <Navbar />
      
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1 className={styles.title}>⏰ Reminders</h1>
            <AquaButton onClick={() => setShowForm(!showForm)}>
              {showForm ? 'Cancel' : '+ New Reminder'}
            </AquaButton>
          </div>

          {/* Create Form */}
          <AnimatePresence>
            {showForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <AquaCard className={styles.formCard}>
                  <form onSubmit={handleCreate} className={styles.form}>
                    <div className={styles.field}>
                      <label>Type</label>
                      <select 
                        value={formData.type} 
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                      >
                        <option value="hydration">💧 Hydration</option>
                        <option value="wellness">🧘 Wellness</option>
                        <option value="custom">✨ Custom</option>
                      </select>
                    </div>

                    <div className={styles.field}>
                      <label>Times</label>
                      <div className={styles.timesGrid}>
                        {formData.times.map((time, index) => (
                          <input
                            key={index}
                            type="time"
                            value={time}
                            onChange={(e) => updateTime(index, e.target.value)}
                          />
                        ))}
                        <button type="button" className={styles.addTime} onClick={addTimeSlot}>
                          + Add
                        </button>
                      </div>
                    </div>

                    <div className={styles.field}>
                      <label>Custom Message (optional)</label>
                      <input
                        type="text"
                        placeholder="Your custom reminder message..."
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                      />
                    </div>

                    <AquaButton type="submit" fullWidth>Create Reminder</AquaButton>
                  </form>
                </AquaCard>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Reminders List */}
          {loading ? (
            <div className={styles.loading}>Loading reminders...</div>
          ) : reminders.length === 0 ? (
            <EmptyState
              icon="⏰"
              title="No reminders yet"
              description="Create your first reminder to stay on track!"
              action={
                <AquaButton onClick={() => setShowForm(true)}>
                  Create Reminder
                </AquaButton>
              }
            />
          ) : (
            <div className={styles.remindersList}>
              <AnimatePresence>
                {reminders.map((reminder) => (
                  <ReminderCard
                    key={reminder.reminderId}
                    reminder={reminder}
                    onToggle={handleToggle}
                    onDelete={handleDelete}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
