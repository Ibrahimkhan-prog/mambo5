'use client';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Phone, Star, Clock, MapPin } from 'lucide-react';

export default function HeroSection() {
  return (
    <section style={{
      background: 'linear-gradient(160deg, #0a0000 0%, #1a0000 40%, #3d0000 100%)',
      minHeight: '100svh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: '40px 0 60px',
    }}>
      {/* Subtle glow */}
      <div style={{ position: 'absolute', top: '30%', right: '-10%', width: 400, height: 400, background: 'rgba(139,26,26,0.2)', borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px', width: '100%', zIndex: 1 }}>

        {/* Logo */}
        <div style={{ marginBottom: 28, textAlign: 'center' }}>
          <Image
            src="/images/mambo5-logo.jpg"
            alt="Mambo 5 Restaurant"
            width={280}
            height={88}
            style={{ height: 72, width: 'auto', objectFit: 'contain', maxWidth: '80vw' }}
            priority
          />
        </div>

        {/* Badge */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(212,160,23,0.12)', border: '1px solid rgba(212,160,23,0.25)', borderRadius: 100, padding: '6px 16px' }}>
            <Star size={12} fill="#D4A017" color="#D4A017" />
            <span style={{ color: '#D4A017', fontSize: 12, fontWeight: 600 }}>Montreal&apos;s Favourite Since 1990</span>
          </div>
        </div>

        {/* Headline */}
        <h1 style={{ fontSize: 'clamp(2rem, 8vw, 3.8rem)', fontWeight: 800, color: 'white', lineHeight: 1.15, marginBottom: 16, textAlign: 'center' }}>
          Real Pizza,{' '}
          <span style={{ color: '#D4A017' }}>Real Flavour</span>
        </h1>
        <p style={{ fontSize: 'clamp(15px, 4vw, 18px)', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 28, textAlign: 'center', maxWidth: 520, margin: '0 auto 28px' }}>
          Pizza, poutine, sous-marins, burgers — made fresh every day. Open until 1am, 7 days a week.
        </p>

        {/* CTA buttons */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 32 }}>
          <Link href="/menu" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: '#8B1A1A', color: 'white', padding: '14px 28px', borderRadius: 14, fontWeight: 700, fontSize: 16, textDecoration: 'none', boxShadow: '0 6px 20px rgba(139,26,26,0.5)' }}>
            <ShoppingBag size={18} /> Order Now
          </Link>
          <a href="tel:5143743833" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.08)', color: 'white', border: '1px solid rgba(255,255,255,0.18)', padding: '14px 24px', borderRadius: 14, fontWeight: 600, fontSize: 15, textDecoration: 'none' }}>
            <Phone size={16} /> 514-374-3833
          </a>
        </div>

        {/* Info chips */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 40 }}>
          {[
            { icon: <Clock size={12} />, text: 'Open until 1am' },
            { icon: <MapPin size={12} />, text: 'Free delivery over $40' },
            { icon: <Star size={12} />, text: '10% off online' },
          ].map((chip, i) => (
            <div key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 100, padding: '6px 14px', fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>
              <span style={{ color: '#D4A017' }}>{chip.icon}</span>{chip.text}
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 0, background: 'rgba(255,255,255,0.04)', borderRadius: 16, border: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden', maxWidth: 480, margin: '0 auto' }}>
          {[
            ['30+', 'Years serving MTL'],
            ['4.8★', 'Google rating'],
            ['~45', 'Min delivery'],
          ].map(([val, label], i) => (
            <div key={val} style={{ flex: 1, padding: '16px 12px', textAlign: 'center', borderRight: i < 2 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#D4A017' }}>{val}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
