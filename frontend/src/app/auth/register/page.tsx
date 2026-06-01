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
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password.length < 8) return toast.error('Password must be at least 8 characters');
    setLoading(true);
    try {
      const res = await authApi.register(form);
      setAuth(res.data.data.user, res.data.data.accessToken);
      toast.success('Account created! Welcome to Mambo 5 🍕');
      router.push('/menu');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  const inp: React.CSSProperties = { width: '100%', padding: '13px 14px 13px 44px', border: '2px solid #E5E7EB', borderRadius: 12, fontSize: 15, outline: 'none', fontFamily: 'inherit', background: 'white', boxSizing: 'border-box' as const };
  const fcs = (e: any) => (e.target.style.borderColor = '#8B1A1A');
  const blr = (e: any) => (e.target.style.borderColor = '#E5E7EB');
  const f = (k: string) => (e: any) => setForm(p => ({ ...p, [k]: e.target.value }));

  const fields = [
    { k: 'name',  l: 'Full Name',          p: 'Jean Tremblay',    icon: <User size={15} />,  t: 'text',     req: true  },
    { k: 'email', l: 'Email Address',       p: 'you@example.com',  icon: <Mail size={15} />,  t: 'email',    req: true  },
    { k: 'phone', l: 'Phone (optional)',    p: '514-xxx-xxxx',     icon: <Phone size={15} />, t: 'tel',      req: false },
  ];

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
            {fields.map(field => (
              <div key={field.k} style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }}>{field.icon}</div>
                <input type={field.t} placeholder={field.l} value={(form as any)[field.k]} onChange={f(field.k)}
                  required={field.req} style={inp} onFocus={fcs} onBlur={blr} />
              </div>
            ))}
            <div style={{ position: 'relative' }}>
              <Lock size={15} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
              <input type={showPw ? 'text' : 'password'} placeholder="Password (min 8 chars)" value={form.password} onChange={f('password')}
                required style={{ ...inp, paddingRight: 44 }} onFocus={fcs} onBlur={blr} />
              <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 13, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', padding: 2 }}>
                {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            <p style={{ fontSize: 11, color: '#9CA3AF' }}>By creating an account you agree to our terms of service.</p>
            <button type="submit" disabled={loading}
              style={{ background: loading ? '#9CA3AF' : '#8B1A1A', color: 'white', border: 'none', padding: '14px', borderRadius: 12, fontWeight: 700, fontSize: 16, cursor: loading ? 'not-allowed' : 'pointer' }}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
          <div style={{ textAlign: 'center', marginTop: 16, fontSize: 14, color: '#6B7280' }}>
            Already have an account?{' '}
            <Link href="/auth/login" style={{ color: '#8B1A1A', fontWeight: 700, textDecoration: 'none' }}>Sign in</Link>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <Link href="/" style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, textDecoration: 'none' }}>← Back to home</Link>
        </div>
      </div>
    </div>
  );
}
