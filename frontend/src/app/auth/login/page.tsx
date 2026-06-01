'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import Image from 'next/image';
import { authApi } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore(s => s.setAuth);
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authApi.login(form);
      setAuth(res.data.data.user, res.data.data.accessToken);
      toast.success(`Welcome back, ${res.data.data.user.name.split(' ')[0]}! 🍕`);
      router.push(res.data.data.user.role === 'admin' ? '/admin' : '/menu');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  const inp: React.CSSProperties = { width: '100%', padding: '13px 14px 13px 44px', border: '2px solid #E5E7EB', borderRadius: 12, fontSize: 15, outline: 'none', fontFamily: 'inherit', background: 'white', boxSizing: 'border-box' as const };

  return (
    <div style={{ minHeight: '100svh', background: 'linear-gradient(135deg,#000000,#1a0000,#3d0000)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'inline-block', marginBottom: 16 }}>
            <Image src="/images/mambo5-logo.jpg" alt="Mambo 5" width={220} height={70} style={{ height: 64, width: 'auto', objectFit: 'contain', maxWidth: '70vw' }} />
          </Link>
          <h1 style={{ color: 'white', fontSize: 'clamp(20px,5vw,26px)', fontWeight: 800, marginBottom: 6 }}>Welcome back</h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14 }}>Sign in to track orders and save your favourites</p>
        </div>

        <div style={{ background: 'white', borderRadius: 22, padding: 'clamp(22px,5vw,32px)', boxShadow: '0 24px 60px rgba(0,0,0,0.35)' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
              <input type="email" placeholder="Email address" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                required style={inp}
                onFocus={e => (e.target as HTMLElement).style.borderColor = '#8B1A1A'}
                onBlur={e => (e.target as HTMLElement).style.borderColor = '#E5E7EB'} />
            </div>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
              <input type={showPw ? 'text' : 'password'} placeholder="Password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                required style={{ ...inp, paddingRight: 44 }}
                onFocus={e => (e.target as HTMLElement).style.borderColor = '#8B1A1A'}
                onBlur={e => (e.target as HTMLElement).style.borderColor = '#E5E7EB'} />
              <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 13, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', padding: 2 }}>
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <div style={{ textAlign: 'right' }}>
              <Link href="/auth/forgot-password" style={{ fontSize: 13, color: '#8B1A1A', textDecoration: 'none', fontWeight: 500 }}>Forgot password?</Link>
            </div>
            <button type="submit" disabled={loading}
              style={{ background: loading ? '#9CA3AF' : '#8B1A1A', color: 'white', border: 'none', padding: '14px', borderRadius: 12, fontWeight: 700, fontSize: 16, cursor: loading ? 'not-allowed' : 'pointer' }}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 18, fontSize: 14, color: '#6B7280' }}>
            Don&apos;t have an account?{' '}
            <Link href="/auth/register" style={{ color: '#8B1A1A', fontWeight: 700, textDecoration: 'none' }}>Create one</Link>
          </div>
          <div style={{ marginTop: 18, padding: '12px 14px', background: 'rgba(212,160,23,0.08)', border: '1px solid rgba(212,160,23,0.2)', borderRadius: 10, fontSize: 12, color: '#92600A' }}>
            <strong>Admin demo:</strong> admin@mambo5pizza.ca / Mambo5Admin2024!
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 18 }}>
          <Link href="/" style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, textDecoration: 'none' }}>← Back to home</Link>
        </div>
      </div>
    </div>
  );
}
