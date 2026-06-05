'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { authApi } from '@/lib/api';
import toast from 'react-hot-toast';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const validateEmail = (value: string) => {
    if (!value) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateEmail(email);
    if (error) { setEmailError(error); return; }
    setLoading(true);
    try {
      await authApi.forgotPassword(email);
      setSent(true);
      toast.success('Reset link sent if account exists');
    } catch { toast.error('Something went wrong'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{minHeight:'100vh',background:'linear-gradient(135deg,#1A0A00,#3D0E0E)',display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
      <div style={{width:'100%',maxWidth:400}}>
        <div style={{textAlign:'center',marginBottom:28}}>
          <Link href="/" style={{textDecoration:'none'}}>
            <div style={{width:52,height:52,background:'#8B1A1A',borderRadius:14,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:800,color:'white',fontSize:22,margin:'0 auto 12px'}}>M5</div>
          </Link>
          <h1 style={{color:'white',fontSize:24,fontWeight:800,marginBottom:4}}>{sent ? 'Check your email' : 'Reset Password'}</h1>
          <p style={{color:'rgba(255,255,255,0.6)',fontSize:14}}>{sent ? `We sent a reset link to ${email}` : 'Enter your email to receive a reset link'}</p>
        </div>

        <div style={{background:'white',borderRadius:24,padding:28,boxShadow:'0 25px 60px rgba(0,0,0,0.3)'}}>
          {sent ? (
            <div style={{textAlign:'center'}}>
              <div style={{fontSize:56,marginBottom:16}}>📧</div>
              <p style={{color:'#6B7280',marginBottom:20,lineHeight:1.6}}>Check your inbox and click the link to reset your password. The link expires in 1 hour.</p>
              <Link href="/auth/login" style={{display:'block',background:'#8B1A1A',color:'white',padding:'13px',borderRadius:12,fontWeight:700,textDecoration:'none',textAlign:'center'}}>
                Back to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:16}}>
              <div>
                <div style={{position:'relative'}}>
                  <Mail size={17} style={{position:'absolute',left:14,top:'50%',transform:'translateY(-50%)',color: emailError ? '#DC2626' : '#9CA3AF'}}/>
                  <input
                    type="text"
                    placeholder="your@email.com"
                    value={email}
                    onChange={e => { setEmail(e.target.value); if (emailError) setEmailError(validateEmail(e.target.value)); }}
                    onBlur={() => setEmailError(validateEmail(email))}
                    style={{
                      width:'100%',padding:'13px 14px 13px 44px',
                      border: `2px solid ${emailError ? '#DC2626' : '#E5E7EB'}`,
                      borderRadius:12,fontSize:15,outline:'none',
                      background: emailError ? '#FEF2F2' : 'white'
                    }}
                    onFocus={e => { if (!emailError) (e.target as HTMLElement).style.borderColor='#8B1A1A'; }}
                  />
                </div>
                {emailError && (
                  <p style={{color:'#DC2626',fontSize:12,marginTop:6,marginLeft:4}}>⚠️ {emailError}</p>
                )}
              </div>

              <button type="submit" disabled={loading}
                style={{background:'#8B1A1A',color:'white',border:'none',padding:'13px',borderRadius:12,fontWeight:700,fontSize:16,cursor:'pointer',opacity:loading?0.7:1}}>
                {loading ? 'Sending...' : 'Send Reset Link'}
              </button>
              <Link href="/auth/login" style={{textAlign:'center',color:'#6B7280',fontSize:14,textDecoration:'none'}}>← Back to login</Link>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}