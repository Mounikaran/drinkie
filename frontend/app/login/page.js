'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AquaButton from '../../components/AquaButton';
import AquaCard from '../../components/AquaCard';
import api from '../../lib/api';
import styles from './page.module.css';

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.login(formData);
      router.push('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <Link href="/" className={styles.logo}>
            <span className={styles.emoji}>💧</span>
            <span className={styles.title}>AquaChopper</span>
          </Link>
          <p className={styles.subtitle}>Welcome back! Let's hydrate 🌊</p>
        </div>

        <AquaCard className={styles.card}>
          <form onSubmit={handleSubmit} className={styles.form}>
            {error && <div className={styles.error}>{error}</div>}

            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <AquaButton 
              type="submit" 
              fullWidth 
              loading={loading}
              size="large"
            >
              Log In
            </AquaButton>
          </form>

          <p className={styles.footer}>
            Don't have an account?{' '}
            <Link href="/signup" className={styles.link}>Sign up</Link>
          </p>
        </AquaCard>
      </div>
    </div>
  );
}
