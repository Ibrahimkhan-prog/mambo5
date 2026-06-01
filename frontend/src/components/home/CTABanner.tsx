'use client';
import Link from 'next/link';
export default function CTABanner() {
  return (
    <section style={{ background: 'linear-gradient(135deg,#8B1A1A,#3D0E0E)', padding: 'clamp(48px,10vw,80px) 20px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 500, height: 500, background: 'rgba(212,160,23,0.05)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 600, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: 44, marginBottom: 16 }}>🍕</div>
        <h2 style={{ fontSize: 'clamp(1.6rem,5vw,2.5rem)', fontWeight: 800, color: 'white', marginBottom: 12 }}>
          Ready to Order?<br /><span style={{ color: '#D4A017' }}>Save 10% Online</span>
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 'clamp(14px,4vw,17px)', marginBottom: 32, lineHeight: 1.6 }}>
          Use code <strong style={{ color: '#D4A017' }}>ONLINE10</strong> at checkout. Free delivery on orders over $40.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/menu" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: '#D4A017', color: '#1A0A00', padding: '14px 28px', borderRadius: 14, fontWeight: 700, fontSize: 16, textDecoration: 'none', boxShadow: '0 8px 24px rgba(212,160,23,0.35)' }}>
            🛒 Order Now
          </Link>
          <a href="tel:5143743833" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.1)', color: 'white', border: '2px solid rgba(255,255,255,0.3)', padding: '14px 26px', borderRadius: 14, fontWeight: 600, fontSize: 16, textDecoration: 'none' }}>
            📞 Call Us
          </a>
        </div>
      </div>
    </section>
  );
}
