'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Mail, Lock, User, Phone } from 'lucide-react';
import Image from 'next/image';
import { authApi } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore(s => s.setAuth);
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [errors, setErrors] = useState({ name: '', email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = {
    name: (v: string) => !v.trim() ? 'Full name is required' : '',
    email: (v: string) => {
      if (!v) return 'Email is required';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Please enter a valid email address';
      return '';
    },
    password: (v: string) => {
      if (!v) return 'Password is required';
      if (v.length < 8) return 'Password must be at least 8 characters';
      return '';
    },
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = {
      name: validate.name(form.name),
      email: validate.email(form.email),
      password: validate.password(form.password),
    };
    setErrors(newErrors);
    if (Object.values(newErrors).some(e => e)) return;

    setLoading(true);
    try {
      const res = await authApi.register(form);
      setAuth(res.data.data.user, res.data.data.accessToken);
      toast.success('Account created! Welcome to Mambo 5 🍕');
      const params = new URLSearchParams(window.location.search);
      const redirect = params.get('redirect');
      router.push(redirect || '/menu');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  const getInpStyle = (hasError: boolean): React.CSSProperties => ({
    width: '100%', padding: '13px 14px 13px 44px', borderRadius: 12, fontSize: 15,
    outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box',
    border: `2px solid ${hasError ? '#DC2626' : '#E5E7EB'}`,
    background: hasError ? '#FEF2F2' : 'white',
  });

  const handleChange = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(p => ({ ...p, [k]: e.target.value }));
    if (k in errors) setErrors(er => ({ ...er, [k]: (validate as any)[k]?.(e.target.value) || '' }));
  };

  return (
    <div style={{ minHeight: '100svh', background: 'linear-gradient(135deg,#000000,#1a0000,#3d0000)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'inline-block', marginBottom: 14 }}>
            <Image src="/images/mambo5-logo.jpg" alt="Mambo 5" width={200} height={64} style={{ height: 58, width: 'auto', objectFit: 'contain', maxWidth: '70vw' }} />
          </Link>
          <h1 style={{ color: 'white', fontSize: 'clamp(20px,5vw,24px)', fontWeight: 800, marginBottom: 6 }}>Create Account</h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>Join and get 10% off your first online order</p>
        </div>

        <div style={{ background: 'white', borderRadius: 22, padding: 'clamp(20px,5vw,28px)', boxShadow: '0 24px 60px rgba(0,0,0,0.35)' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>

            {/* Name */}
            <div>
              <div style={{ position: 'relative' }}>
                <User size={15} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: errors.name ? '#DC2626' : '#9CA3AF' }} />
                <input type="text" placeholder="Full Name" value={form.name}
                  onChange={handleChange('name')}
                  onBlur={() => setErrors(er => ({ ...er, name: validate.name(form.name) }))}
                  style={getInpStyle(!!errors.name)} />
              </div>
              {errors.name && <p style={{ color: '#DC2626', fontSize: 12, marginTop: 5, marginLeft: 4 }}>⚠️ {errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <div style={{ position: 'relative' }}>
                <Mail size={15} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: errors.email ? '#DC2626' : '#9CA3AF' }} />
                <input type="text" placeholder="Email Address" value={form.email}
                  onChange={handleChange('email')}
                  onBlur={() => setErrors(er => ({ ...er, email: validate.email(form.email) }))}
                  style={getInpStyle(!!errors.email)} />
              </div>
              {errors.email && <p style={{ color: '#DC2626', fontSize: 12, marginTop: 5, marginLeft: 4 }}>⚠️ {errors.email}</p>}
            </div>

            {/* Phone (optional, no validation) */}
            <div style={{ position: 'relative' }}>
              <Phone size={15} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
              <input type="tel" placeholder="Phone (optional)" value={form.phone}
                onChange={handleChange('phone')}
                style={getInpStyle(false)} />
            </div>

            {/* Password */}
            <div>
              <div style={{ position: 'relative' }}>
                <Lock size={15} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: errors.password ? '#DC2626' : '#9CA3AF' }} />
                <input type={showPw ? 'text' : 'password'} placeholder="Password (min 8 chars)" value={form.password}
                  onChange={handleChange('password')}
                  onBlur={() => setErrors(er => ({ ...er, password: validate.password(form.password) }))}
                  style={{ ...getInpStyle(!!errors.password), paddingRight: 44 }} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 13, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', padding: 2 }}>
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && <p style={{ color: '#DC2626', fontSize: 12, marginTop: 5, marginLeft: 4 }}>⚠️ {errors.password}</p>}
            </div>

            <p style={{ fontSize: 11, color: '#9CA3AF' }}>By creating an account you agree to our terms of service.</p>

            <button type="submit" disabled={loading}
              style={{ background: loading ? '#9CA3AF' : '#8B1A1A', color: 'white', border: 'none', padding: '14px', borderRadius: 12, fontWeight: 700, fontSize: 16, cursor: loading ? 'not-allowed' : 'pointer' }}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 16, fontSize: 14, color: '#6B7280' }}>
            Already have an account?{' '}
            <Link href={`/auth/login${typeof window !== 'undefined' ? window.location.search : ''}`} style={{ color: '#8B1A1A', fontWeight: 700, textDecoration: 'none' }}>Sign in</Link>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <Link href="/" style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, textDecoration: 'none' }}>← Back to home</Link>
        </div>
      </div>
    </div>
  );
}