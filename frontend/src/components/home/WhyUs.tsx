'use client';
export default function WhyUs() {
  const features = [
    { icon: '🍕', title: 'Fresh Every Day',    desc: 'Dough made fresh daily. Real ingredients, no shortcuts.' },
    { icon: '🚗', title: 'Fast Delivery',      desc: '~45 min delivery across our Montreal zone. Free over $40.' },
    { icon: '💰', title: 'Great Value',        desc: 'Generous portions at prices the neighbourhood can afford.' },
    { icon: '📱', title: 'Order Online',       desc: 'Order in 60 seconds. 10% off every online order, always.' },
    { icon: '🕙', title: 'Open Late',          desc: 'Open until 1am (2am Fri/Sat). Late night cravings covered.' },
    { icon: '🏆', title: '30+ Years',          desc: 'Serving Hochelaga-Maisonneuve since 1990. Part of the community.' },
  ];

  return (
    <section style={{ padding: 'clamp(40px,8vw,72px) 20px', background: '#FFF8F0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2.25rem)', fontWeight: 800, color: '#1A0A00', marginBottom: 10 }}>Why Mambo 5?</h2>
          <p style={{ color: '#6B7280', fontSize: 15 }}>More than just food — we&apos;re part of your neighbourhood.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
          {features.map(f => (
            <div key={f.title} style={{ background: 'white', borderRadius: 18, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
              <div style={{ fontWeight: 700, color: '#1A0A00', fontSize: 16, marginBottom: 6 }}>{f.title}</div>
              <div style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
