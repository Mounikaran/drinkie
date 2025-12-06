'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';
import AquaCard from '../../components/AquaCard';
import WaterIntakeCard from '../../components/WaterIntakeCard';
import DailyGoalProgressBar from '../../components/DailyGoalProgressBar';
import EmptyState from '../../components/EmptyState';
import api from '../../lib/api';
import styles from './page.module.css';

export default function DashboardPage() {
  const [profile, setProfile] = useState(null);
  const [todayData, setTodayData] = useState({ logs: [], totalIntake: 0 });
  const [aiQuote, setAiQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loggingWater, setLoggingWater] = useState(false);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [profileData, waterData] = await Promise.all([
        api.getProfile(),
        api.getTodayWater()
      ]);
      setProfile(profileData);
      setTodayData(waterData);

      // Get AI quote
      try {
        const quote = await api.generateMessage('friendly', 'motivational');
        setAiQuote(quote.message);
      } catch (e) {
        setAiQuote("💧 Stay hydrated, stay amazing! Every sip counts!");
      }
    } catch (error) {
      console.error('Failed to load dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogWater = async (amount) => {
    setLoggingWater(true);
    try {
      await api.logWater(amount);
      const waterData = await api.getTodayWater();
      setTodayData(waterData);
    } catch (error) {
      console.error('Failed to log water:', error);
    } finally {
      setLoggingWater(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.page}>
        <Navbar user={profile} />
        <main className={styles.main}>
          <div className={styles.loading}>
            <span className={styles.loadingEmoji}>💧</span>
            <p>Loading your hydration data...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Navbar user={profile} />
      
      <main className={styles.main}>
        <div className={styles.container}>
          {/* Header */}
          <motion.div 
            className={styles.header}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className={styles.greeting}>
              Hey {profile?.name || 'there'}! 👋
            </h1>
            <p className={styles.date}>
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </motion.div>

          {/* AI Quote */}
          {aiQuote && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              <AquaCard variant="glass" className={styles.quoteCard}>
                <div className={styles.quote}>
                  <span className={styles.quoteIcon}>🤖</span>
                  <p className={styles.quoteText}>{aiQuote}</p>
                </div>
              </AquaCard>
            </motion.div>
          )}

          {/* Progress Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <DailyGoalProgressBar 
              current={todayData.totalIntake} 
              goal={profile?.hydrationGoal || 2000} 
            />
          </motion.div>

          {/* Log Water */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <WaterIntakeCard onLog={handleLogWater} loading={loggingWater} />
          </motion.div>

          {/* Today's Logs */}
          <motion.section
            className={styles.logsSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className={styles.sectionTitle}>Today's Log</h2>
            
            {todayData.logs.length === 0 ? (
              <EmptyState 
                icon="🫗"
                title="No water logged yet"
                description="Tap one of the buttons above to log your first drink!"
              />
            ) : (
              <div className={styles.logsList}>
                {todayData.logs.map((log, index) => (
                  <motion.div
                    key={log.logId}
                    className={styles.logItem}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <span className={styles.logEmoji}>💧</span>
                    <div className={styles.logInfo}>
                      <span className={styles.logAmount}>{log.amount} ml</span>
                      <span className={styles.logTime}>
                        {new Date(log.timestamp).toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.section>
        </div>
      </main>
    </div>
  );
}
