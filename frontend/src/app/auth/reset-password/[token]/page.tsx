'use client';
import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { authApi } from '@/lib/api';
import toast from 'react-hot-toast';

export default function ResetPasswordPage() {
  const { token } = useParams<{ token: string }>();
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) return toast.error('Password must be at least 8 characters');
    if (password !== confirm) return toast.error('Passwords do not match');
    setLoading(true);
    try {
      await authApi.resetPassword({ token, password });
      setDone(true);
      toast.success('Password reset successfully!');
      setTimeout(() => router.push('/auth/login'), 2000);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Reset link is invalid or expired');
    } finally { setLoading(false); }
  };

  const inp = { width: '100%', padding: '13px 14px 13px 44px', border: '2px solid #E5E7EB', borderRadius: 12, fontSize: 15, outline: 'none', fontFamily: 'inherit' };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#1A0A00,#3D0E0E)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <div style={{ width: 52, height: 52, background: '#8B1A1A', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: 'white', fontSize: 22, margin: '0 auto 12px' }}>M5</div>
          </Link>
          <h1 style={{ color: 'white', fontSize: 24, fontWeight: 800, marginBottom: 4 }}>
            {done ? '✅ Password Reset!' : 'Set New Password'}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>
            {done ? 'Redirecting to login...' : 'Enter your new password below'}
          </p>
        </div>

        <div style={{ background: 'white', borderRadius: 24, padding: 28, boxShadow: '0 25px 60px rgba(0,0,0,0.3)' }}>
          {done ? (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
              <p style={{ color: '#6B7280', marginBottom: 20 }}>Your password has been reset. You can now sign in with your new password.</p>
              <Link href="/auth/login" style={{ display: 'block', background: '#8B1A1A', color: 'white', padding: '13px', borderRadius: 12, fontWeight: 700, textDecoration: 'none', textAlign: 'center' }}>
                Go to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { label: 'New Password', value: password, setter: setPassword },
                { label: 'Confirm Password', value: confirm, setter: setConfirm },
              ].map((field, i) => (
                <div key={i} style={{ position: 'relative' }}>
                  <Lock size={17} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
                  <input
                    type={showPw ? 'text' : 'password'}
                    placeholder={field.label}
                    value={field.value}
                    onChange={e => field.setter(e.target.value)}
                    required
                    style={{ ...inp, paddingRight: i === 0 ? 44 : 14 }}
                    onFocus={e => (e.target as HTMLElement).style.borderColor = '#8B1A1A'}
                    onBlur={e => (e.target as HTMLElement).style.borderColor = '#E5E7EB'}
                  />
                  {i === 0 && (
                    <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF' }}>
                      {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  )}
                </div>
              ))}
              <button type="submit" disabled={loading}
                style={{ background: loading ? '#9CA3AF' : '#8B1A1A', color: 'white', border: 'none', padding: '14px', borderRadius: 12, fontWeight: 700, fontSize: 16, cursor: loading ? 'not-allowed' : 'pointer' }}>
                {loading ? 'Resetting...' : 'Reset Password'}
              </button>
            </form>
          )}
        </div>
        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <Link href="/auth/login" style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, textDecoration: 'none' }}>← Back to login</Link>
        </div>
      </div>
    </div>
  );
}
