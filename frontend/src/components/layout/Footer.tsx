'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, MapPin, Clock, Instagram, Facebook, MessageCircle } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '15143743833';

  return (
    <footer style={{ background: '#000000', color: '#E5E7EB', paddingTop: 60 }}>
      <div className="max-w-7xl mx-auto px-4">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 40, paddingBottom: 48 }}>

          {/* Brand */}
          <div>
            <Link href="/" style={{ display: 'inline-block', marginBottom: 16, textDecoration: 'none' }}>
              <Image
                src="/images/mambo5-logo.jpg"
                alt="Mambo 5 Restaurant"
                width={200}
                height={62}
                style={{ height: 58, width: 'auto', objectFit: 'contain' }}
              />
            </Link>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: '#9CA3AF', marginBottom: 20, maxWidth: 280 }}>
              Montreal&apos;s favourite neighbourhood pizzeria since 1990. Made fresh, delivered fast.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {[
                { href: 'https://instagram.com', icon: <Instagram size={17} />, label: 'Instagram' },
                { href: 'https://facebook.com',  icon: <Facebook size={17} />,  label: 'Facebook' },
                { href: `https://wa.me/${whatsapp}`, icon: <MessageCircle size={17} />, label: 'WhatsApp' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  style={{ width: 40, height: 40, background: 'rgba(255,255,255,0.08)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9CA3AF', textDecoration: 'none', transition: 'all 0.2s', border: '1px solid rgba(255,255,255,0.08)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#8B1A1A'; (e.currentTarget as HTMLElement).style.color = 'white'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.color = '#9CA3AF'; }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ color: '#D4A017', fontWeight: 700, fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20 }}>Quick Links</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                ['/menu',           'Full Menu'],
                ['/cart',           'Order Now'],
                ['/about',          'About Us'],
                ['/contact',        'Contact'],
                ['/auth/login',     'Sign In'],
                ['/auth/register',  'Create Account'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} style={{ color: '#9CA3AF', textDecoration: 'none', fontSize: 14, transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#D4A017'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#9CA3AF'}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 style={{ color: '#D4A017', fontWeight: 700, fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20 }}>Hours</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {[
                ['Mon – Thu', '10:00am – 1:00am'],
                ['Friday',    '10:00am – 2:00am'],
                ['Saturday',  '10:00am – 2:00am'],
                ['Sunday',    '11:00am – 1:00am'],
              ].map(([d, h]) => (
                <div key={d} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 14 }}>
                  <span style={{ color: '#9CA3AF' }}>{d}</span>
                  <span style={{ color: '#E5E7EB', fontWeight: 500 }}>{h}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 16, padding: '10px 14px', background: 'rgba(212,160,23,0.08)', borderRadius: 10, border: '1px solid rgba(212,160,23,0.2)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Clock size={13} color="#D4A017" />
              <span style={{ color: '#D4A017', fontWeight: 600, fontSize: 13 }}>Open 7 Days a Week</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ color: '#D4A017', fontWeight: 700, fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20 }}>Contact Us</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <a href="tel:5143743833" style={{ display: 'flex', alignItems: 'flex-start', gap: 12, color: '#9CA3AF', textDecoration: 'none', fontSize: 14 }}>
                <Phone size={16} style={{ color: '#D4A017', flexShrink: 0, marginTop: 2 }} />
                <span>514-374-3833</span>
              </a>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontSize: 14 }}>
                <MapPin size={16} style={{ color: '#D4A017', flexShrink: 0, marginTop: 2 }} />
                <span style={{ color: '#9CA3AF', lineHeight: 1.6 }}>
                  3583, Boul. St-Catherine Est<br />
                  (Près Joliette)<br />
                  Montréal, QC
                </span>
              </div>
              <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#25D366', color: 'white', padding: '11px 18px', borderRadius: 12, fontSize: 13, fontWeight: 600, textDecoration: 'none', width: 'fit-content', boxShadow: '0 4px 12px rgba(37,211,102,0.25)' }}>
                <MessageCircle size={15} /> Order via WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', padding: '20px 0', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, fontSize: 13, color: '#6B7280' }}>
          <span>© {year} Mambo 5 Restaurant. All rights reserved.</span>
          <span>
            3583 Boul. St-Catherine Est, Montréal, QC &nbsp;•&nbsp;
            <a href="tel:5143743833" style={{ color: '#9CA3AF', textDecoration: 'none' }}>514-374-3833</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
