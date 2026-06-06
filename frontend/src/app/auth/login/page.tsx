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
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const validateEmail = (value: string) => {
    if (!value) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
    return '';
  };

  const validatePassword = (value: string) => {
    if (!value) return 'Password is required';
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailErr = validateEmail(form.email);
    const passwordErr = validatePassword(form.password);
    setErrors({ email: emailErr, password: passwordErr });
    if (emailErr || passwordErr) return;

    setLoading(true);
    try {
      const res = await authApi.login(form);
      setAuth(res.data.data.user, res.data.data.accessToken);
      toast.success(`Welcome back, ${res.data.data.user.name.split(' ')[0]}! 🍕`);
      const params = new URLSearchParams(window.location.search);
      const redirect = params.get('redirect');
      router.push(res.data.data.user.role === 'admin' ? '/admin' : redirect || '/menu');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  const getInputStyle = (hasError: boolean): React.CSSProperties => ({
    width: '100%', padding: '13px 14px 13px 44px', borderRadius: 12, fontSize: 15,
    outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box',
    border: `2px solid ${hasError ? '#DC2626' : '#E5E7EB'}`,
    background: hasError ? '#FEF2F2' : 'white',
  });

  return (
    <div style={{ minHeight: '100svh', background: 'linear-gradient(135deg,#000000,#1a0000,#3d0000)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'inline-block', marginBottom: 16 }}>
            <Image src="/images/mambo5-logo.png" alt="Mambo 5" width={220} height={70} style={{ height: 64, width: 'auto', objectFit: 'contain', maxWidth: '70vw' }} />
          </Link>
          <h1 style={{ color: 'white', fontSize: 'clamp(20px,5vw,26px)', fontWeight: 800, marginBottom: 6 }}>Welcome back</h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14 }}>Sign in to track orders and save your favourites</p>
        </div>

        <div style={{ background: 'white', borderRadius: 22, padding: 'clamp(22px,5vw,32px)', boxShadow: '0 24px 60px rgba(0,0,0,0.35)' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

            {/* Email */}
            <div>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: errors.email ? '#DC2626' : '#9CA3AF' }} />
                <input
                  type="text"
                  placeholder="Email address"
                  value={form.email}
                  onChange={e => { setForm(f => ({ ...f, email: e.target.value })); if (errors.email) setErrors(er => ({ ...er, email: validateEmail(e.target.value) })); }}
                  onBlur={() => setErrors(er => ({ ...er, email: validateEmail(form.email) }))}
                  style={getInputStyle(!!errors.email)}
                />
              </div>
              {errors.email && <p style={{ color: '#DC2626', fontSize: 12, marginTop: 5, marginLeft: 4 }}>⚠️ {errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: errors.password ? '#DC2626' : '#9CA3AF' }} />
                <input
                  type={showPw ? 'text' : 'password'}
                  placeholder="Password"
                  value={form.password}
                  onChange={e => { setForm(f => ({ ...f, password: e.target.value })); if (errors.password) setErrors(er => ({ ...er, password: validatePassword(e.target.value) })); }}
                  onBlur={() => setErrors(er => ({ ...er, password: validatePassword(form.password) }))}
                  style={{ ...getInputStyle(!!errors.password), paddingRight: 44 }}
                />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 13, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', padding: 2 }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p style={{ color: '#DC2626', fontSize: 12, marginTop: 5, marginLeft: 4 }}>⚠️ {errors.password}</p>}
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
            <Link href={`/auth/register${typeof window !== 'undefined' ? window.location.search : ''}`} style={{ color: '#8B1A1A', fontWeight: 700, textDecoration: 'none' }}>Create one</Link>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 18 }}>
          <Link href="/" style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, textDecoration: 'none' }}>← Back to home</Link>
        </div>
      </div>
    </div>
  );
}