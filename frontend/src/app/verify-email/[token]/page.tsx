'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { authApi } from '@/lib/api';

export default function VerifyEmailPage() {
  const { token } = useParams<{ token: string }>();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    authApi.verifyEmail(token)
      .then(res => { setStatus('success'); setMessage(res.data.message); })
      .catch(err => { setStatus('error'); setMessage(err.response?.data?.message || 'Verification failed'); });
  }, [token]);

  const config = {
    loading: { emoji: '⏳', title: 'Verifying...', color: '#6B7280', desc: 'Please wait while we verify your email address.' },
    success: { emoji: '✅', title: 'Email Verified!', color: '#16A34A', desc: 'Your email has been verified. You can now sign in.' },
    error:   { emoji: '❌', title: 'Verification Failed', color: '#DC2626', desc: message || 'This link may be invalid or expired.' },
  }[status];

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#1A0A00,#3D0E0E)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: 'white', borderRadius: 24, padding: 40, maxWidth: 420, width: '100%', textAlign: 'center', boxShadow: '0 25px 60px rgba(0,0,0,0.3)' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>{config.emoji}</div>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: config.color, marginBottom: 12 }}>{config.title}</h1>
        <p style={{ color: '#6B7280', marginBottom: 24, lineHeight: 1.6 }}>{config.desc}</p>
        <Link href={status === 'success' ? '/auth/login' : '/auth/register'}
          style={{ display: 'block', background: '#8B1A1A', color: 'white', padding: '13px', borderRadius: 12, fontWeight: 700, textDecoration: 'none' }}>
          {status === 'success' ? 'Sign In Now' : 'Back to Register'}
        </Link>
        <Link href="/" style={{ display: 'block', marginTop: 12, color: '#9CA3AF', fontSize: 13, textDecoration: 'none' }}>← Back to home</Link>
      </div>
    </div>
  );
}
