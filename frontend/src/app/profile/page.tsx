'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, Phone, MapPin, Lock, Save } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useAuthStore } from '@/store/authStore';
import { authApi } from '@/lib/api';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, updateUser } = useAuthStore();
  const [form, setForm] = useState({ name: '', phone: '', address: '' });
  const [pwForm, setPwForm] = useState({ current_password: '', new_password: '', confirm: '' });
  const [saving, setSaving] = useState(false);
  const [changingPw, setChangingPw] = useState(false);
  const [tab, setTab] = useState<'profile' | 'password'>('profile');

  useEffect(() => {
    if (!isAuthenticated) { router.push('/auth/login'); return; }
    if (user) setForm({ name: user.name || '', phone: user.phone || '', address: user.address || '' });
  }, [isAuthenticated, user, router]);

  const inp: React.CSSProperties = {
    width: '100%', padding: '12px 14px 12px 44px', border: '2px solid #E5E7EB',
    borderRadius: 12, fontSize: 14, outline: 'none', fontFamily: 'inherit',
    background: 'white', boxSizing: 'border-box' as const,
  };
  const fcs = (e: any) => (e.target.style.borderColor = '#8B1A1A');
  const blr = (e: any) => (e.target.style.borderColor = '#E5E7EB');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await authApi.updateProfile(form);
      updateUser(res.data.data.user);
      toast.success('Profile updated!');
    } catch { toast.error('Failed to update profile'); }
    finally { setSaving(false); }
  };

  const handleChangePw = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwForm.new_password !== pwForm.confirm) return toast.error('Passwords do not match');
    if (pwForm.new_password.length < 8) return toast.error('Password must be at least 8 characters');
    setChangingPw(true);
    try {
      await authApi.changePassword({ current_password: pwForm.current_password, new_password: pwForm.new_password });
      toast.success('Password changed successfully!');
      setPwForm({ current_password: '', new_password: '', confirm: '' });
    } catch (err: any) { toast.error(err.response?.data?.message || 'Failed to change password'); }
    finally { setChangingPw(false); }
  };

  return (
    <>
      <Navbar />
      <main style={{ background: '#FFF8F0', minHeight: '80vh', padding: 'clamp(24px,5vw,48px) 16px' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          {/* User header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
            <div style={{ width: 56, height: 56, background: '#8B1A1A', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 22, fontWeight: 700, flexShrink: 0 }}>
              {user?.name?.[0] || 'U'}
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#1A0A00' }}>{user?.name}</div>
              <div style={{ color: '#9CA3AF', fontSize: 13 }}>{user?.email}</div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 4, background: 'white', borderRadius: 12, padding: 4, marginBottom: 20, boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
            {(['profile', 'password'] as const).map(t => (
              <button key={t} onClick={() => setTab(t)}
                style={{ flex: 1, padding: '10px', borderRadius: 10, border: 'none', background: tab === t ? '#8B1A1A' : 'transparent', color: tab === t ? 'white' : '#6B7280', fontWeight: 600, cursor: 'pointer', fontSize: 14, transition: 'all 0.2s' }}>
                {t === 'profile' ? '👤 Profile' : '🔒 Password'}
              </button>
            ))}
          </div>

          <div style={{ background: 'white', borderRadius: 20, padding: 'clamp(20px,5vw,28px)', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            {tab === 'profile' ? (
              <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <h2 style={{ fontWeight: 700, color: '#1A0A00', fontSize: 17, marginBottom: 4 }}>Personal Information</h2>
                {[
                  { k: 'name',    l: 'Full Name',                  p: 'Jean Tremblay',                            icon: <User size={15} /> },
                  { k: 'phone',   l: 'Phone Number',               p: '514-xxx-xxxx',                             icon: <Phone size={15} /> },
                  { k: 'address', l: 'Default Delivery Address',   p: '123 Rue St-Catherine Est, Montréal',        icon: <MapPin size={15} /> },
                ].map(field => (
                  <div key={field.k}>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: 13, color: '#374151', marginBottom: 6 }}>{field.l}</label>
                    <div style={{ position: 'relative' }}>
                      <div style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }}>{field.icon}</div>
                      <input value={(form as any)[field.k]} onChange={e => setForm(f => ({ ...f, [field.k]: e.target.value }))}
                        placeholder={field.p} style={inp} onFocus={fcs} onBlur={blr} />
                    </div>
                  </div>
                ))}
                <button type="submit" disabled={saving}
                  style={{ background: saving ? '#9CA3AF' : '#8B1A1A', color: 'white', border: 'none', padding: '13px', borderRadius: 12, fontWeight: 700, fontSize: 15, cursor: saving ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleChangePw} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <h2 style={{ fontWeight: 700, color: '#1A0A00', fontSize: 17, marginBottom: 4 }}>Change Password</h2>
                {[
                  { k: 'current_password', l: 'Current Password' },
                  { k: 'new_password',     l: 'New Password (min 8 chars)' },
                  { k: 'confirm',          l: 'Confirm New Password' },
                ].map(field => (
                  <div key={field.k}>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: 13, color: '#374151', marginBottom: 6 }}>{field.l}</label>
                    <div style={{ position: 'relative' }}>
                      <Lock size={15} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
                      <input type="password" value={(pwForm as any)[field.k]} onChange={e => setPwForm(f => ({ ...f, [field.k]: e.target.value }))}
                        required style={inp} onFocus={fcs} onBlur={blr} />
                    </div>
                  </div>
                ))}
                <button type="submit" disabled={changingPw}
                  style={{ background: changingPw ? '#9CA3AF' : '#8B1A1A', color: 'white', border: 'none', padding: '13px', borderRadius: 12, fontWeight: 700, fontSize: 15, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <Lock size={16} /> {changingPw ? 'Changing...' : 'Change Password'}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
