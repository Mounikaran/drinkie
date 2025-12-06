'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';
import AquaCard from '../../components/AquaCard';
import AquaButton from '../../components/AquaButton';
import EmptyState from '../../components/EmptyState';
import api from '../../lib/api';
import styles from './page.module.css';

export default function AIMessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [tone, setTone] = useState('friendly');
  const [messageType, setMessageType] = useState('motivational');

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      const data = await api.getMessageHistory();
      setMessages(data.messages || []);
    } catch (error) {
      console.error('Failed to load messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const result = await api.generateMessage(tone, messageType);
      setMessages([{
        messageId: result.messageId || Date.now(),
        content: result.message,
        messageType: messageType,
        tone: tone,
        generatedAt: new Date().toISOString()
      }, ...messages]);
    } catch (error) {
      console.error('Failed to generate message:', error);
    } finally {
      setGenerating(false);
    }
  };

  const getTypeEmoji = (type) => {
    switch (type) {
      case 'reminder': return '⏰';
      case 'summary': return '📊';
      case 'motivational': return '✨';
      default: return '🤖';
    }
  };

  const getToneEmoji = (t) => {
    switch (t) {
      case 'cute': return '🌸';
      case 'friendly': return '😊';
      case 'encouraging': return '💪';
      case 'strict': return '📢';
      default: return '💬';
    }
  };

  return (
    <div className={styles.page}>
      <Navbar />
      
      <main className={styles.main}>
        <div className={styles.container}>
          <h1 className={styles.title}>🤖 AI Messages</h1>
          <p className={styles.subtitle}>Generate personalized hydration messages</p>

          {/* Generator Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <AquaCard variant="aqua" className={styles.generatorCard}>
              <div className={styles.controls}>
                <div className={styles.control}>
                  <label>Message Type</label>
                  <select value={messageType} onChange={(e) => setMessageType(e.target.value)}>
                    <option value="motivational">✨ Motivational</option>
                    <option value="reminder">⏰ Reminder</option>
                    <option value="summary">📊 Summary</option>
                  </select>
                </div>

                <div className={styles.control}>
                  <label>Tone</label>
                  <select value={tone} onChange={(e) => setTone(e.target.value)}>
                    <option value="cute">🌸 Cute</option>
                    <option value="friendly">😊 Friendly</option>
                    <option value="encouraging">💪 Encouraging</option>
                    <option value="strict">📢 Strict</option>
                  </select>
                </div>
              </div>

              <AquaButton onClick={handleGenerate} loading={generating} fullWidth>
                ✨ Generate Message
              </AquaButton>
            </AquaCard>
          </motion.div>

          {/* Messages History */}
          <section className={styles.historySection}>
            <h2 className={styles.sectionTitle}>Message History</h2>
            
            {loading ? (
              <div className={styles.loading}>Loading messages...</div>
            ) : messages.length === 0 ? (
              <EmptyState
                icon="🤖"
                title="No messages yet"
                description="Generate your first AI message above!"
              />
            ) : (
              <div className={styles.messagesList}>
                {messages.map((msg, index) => (
                  <motion.div
                    key={msg.messageId}
                    className={styles.messageCard}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div className={styles.messageHeader}>
                      <span className={styles.badges}>
                        <span className={styles.badge}>{getTypeEmoji(msg.messageType)} {msg.messageType}</span>
                        <span className={styles.badge}>{getToneEmoji(msg.tone)} {msg.tone}</span>
                      </span>
                      <span className={styles.timestamp}>
                        {new Date(msg.generatedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className={styles.messageContent}>{msg.content}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
