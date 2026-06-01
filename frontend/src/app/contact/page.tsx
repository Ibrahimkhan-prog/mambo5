'use client';
import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Phone, MapPin, Clock, Mail, MessageCircle, Send } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const f = (k: string) => (e: any) => setForm(p => ({ ...p, [k]: e.target.value }));
  const inp: React.CSSProperties = { width: '100%', padding: '12px 14px', border: '2px solid #E5E7EB', borderRadius: 12, fontSize: 14, outline: 'none', fontFamily: 'inherit', transition: 'border-color 0.15s', background: 'white', boxSizing: 'border-box' };
  const fcs = (e: any) => (e.target.style.borderColor = '#8B1A1A');
  const blr = (e: any) => (e.target.style.borderColor = '#E5E7EB');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    toast.success('Message sent! We\'ll get back to you within 24 hours.');
    setForm({ name: '', email: '', subject: '', message: '' });
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section style={{ background: 'linear-gradient(135deg,#000,#1a0000,#8B1A1A)', padding: 'clamp(40px,10vw,64px) 20px', textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(1.8rem,6vw,3rem)', fontWeight: 800, color: 'white', marginBottom: 12 }}>Get In Touch</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 'clamp(14px,4vw,17px)' }}>We&apos;d love to hear from you. Call, message, or drop by!</p>
        </section>

        {/* Main content */}
        <section style={{ padding: 'clamp(32px,8vw,72px) 20px', background: '#FFF8F0' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28 }}>

            {/* Left: contact info */}
            <div>
              <h2 style={{ fontSize: 'clamp(1.25rem,4vw,1.6rem)', fontWeight: 800, color: '#1A0A00', marginBottom: 24 }}>Contact Information</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
                {[
                  { icon: <Phone size={18} />, label: 'Phone', value: '514-374-3833', href: 'tel:5143743833' },
                  { icon: <MapPin size={18} />, label: 'Address', value: '3583, Boul. St-Catherine Est\n(Près Joliette)\nMontréal, QC', href: 'https://maps.google.com/?q=Pizza+Mambo+5+Montreal' },
                  { icon: <Mail size={18} />, label: 'Email', value: 'info@mambo5pizza.ca', href: 'mailto:info@mambo5pizza.ca' },
                  { icon: <Clock size={18} />, label: 'Hours', value: 'Mon–Fri 10am–1am\nSat 10am–2am\nSun 11am–1am', href: null },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <div style={{ width: 44, height: 44, background: 'rgba(139,26,26,0.08)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8B1A1A', flexShrink: 0 }}>
                      {item.icon}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: '#374151', fontSize: 13, marginBottom: 3 }}>{item.label}</div>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer"
                          style={{ color: '#6B7280', fontSize: 14, textDecoration: 'none', lineHeight: 1.6, whiteSpace: 'pre-line', display: 'block' }}>
                          {item.value}
                        </a>
                      ) : (
                        <div style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.6, whiteSpace: 'pre-line' }}>{item.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp */}
              <a href="https://wa.me/15143743833" target="_blank" rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#25D366', color: 'white', padding: '14px 20px', borderRadius: 14, textDecoration: 'none', fontWeight: 700, fontSize: 15, marginBottom: 20, boxShadow: '0 4px 14px rgba(37,211,102,0.3)' }}>
                <MessageCircle size={18} /> Chat with us on WhatsApp
              </a>

              {/* Map */}
              <div style={{ borderRadius: 16, overflow: 'hidden', border: '2px solid #E5E7EB', height: 220 }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2796.7!2d-73.542!3d45.549!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPizza+Mambo+5+Montreal!5e0!3m2!1sen!2sca!4v1"
                  width="100%" height="220" style={{ border: 0, display: 'block' }} allowFullScreen loading="lazy" title="Mambo 5 Map"
                />
              </div>
            </div>

            {/* Right: form */}
            <div style={{ background: 'white', borderRadius: 20, padding: 'clamp(20px,5vw,28px)', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
              <h2 style={{ fontSize: 'clamp(1.2rem,4vw,1.5rem)', fontWeight: 800, color: '#1A0A00', marginBottom: 20 }}>Send a Message</h2>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { k: 'name',    l: 'Your Name *',        p: 'Jean Tremblay',               t: 'text'  },
                  { k: 'email',   l: 'Email Address *',    p: 'you@example.com',             t: 'email' },
                  { k: 'subject', l: 'Subject *',          p: 'Question about my order',     t: 'text'  },
                ].map(field => (
                  <div key={field.k}>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: 13, color: '#374151', marginBottom: 6 }}>{field.l}</label>
                    <input type={field.t} placeholder={field.p} value={(form as any)[field.k]} onChange={f(field.k)}
                      required style={inp} onFocus={fcs} onBlur={blr} />
                  </div>
                ))}
                <div>
                  <label style={{ display: 'block', fontWeight: 600, fontSize: 13, color: '#374151', marginBottom: 6 }}>Message *</label>
                  <textarea placeholder="Write your message here..." value={form.message} onChange={f('message')}
                    required style={{ ...inp, height: 120, resize: 'vertical' }} onFocus={fcs} onBlur={blr} />
                </div>
                <button type="submit" disabled={loading}
                  style={{ background: loading ? '#9CA3AF' : '#8B1A1A', color: 'white', border: 'none', padding: '14px', borderRadius: 12, fontWeight: 700, fontSize: 15, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <Send size={16} /> {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
