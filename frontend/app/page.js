'use client';

import Link from 'next/link';
import styles from './page.module.css';
import AquaButton from '../components/AquaButton';

export default function Home() {
  return (
    <div className={styles.landing}>
      <main className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.logoContainer}>
            <span className={styles.logoEmoji}>💧</span>
          </div>
          
          <h1 className={styles.heroTitle}>AquaChopper</h1>
          <p className={styles.heroTagline}>Your Personal Hydration Companion</p>
          
          <p className={styles.heroDescription}>
            Stay hydrated with cute, AI-powered reminders. Track your water intake, 
            set personalized goals, and let AquaChopper cheer you on every sip of the way! 🌊
          </p>
          
          <div className={styles.ctaButtons}>
            <Link href="/signup">
              <AquaButton size="large">Get Started</AquaButton>
            </Link>
            <Link href="/login">
              <AquaButton variant="outline" size="large">Login</AquaButton>
            </Link>
          </div>
          
          <div className={styles.features}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>💦</div>
              <h3 className={styles.featureTitle}>Track Hydration</h3>
              <p className={styles.featureText}>
                Log your water intake with a single tap and watch your progress grow.
              </p>
            </div>
            
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🤖</div>
              <h3 className={styles.featureTitle}>AI Messages</h3>
              <p className={styles.featureText}>
                Receive personalized, encouraging reminders powered by AI.
              </p>
            </div>
            
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>⏰</div>
              <h3 className={styles.featureTitle}>Smart Reminders</h3>
              <p className={styles.featureText}>
                Set custom reminder schedules that fit your lifestyle.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
