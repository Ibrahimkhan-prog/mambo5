import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

export const metadata = { title: 'About Us', description: 'The story of Mambo 5 — Montreal\'s neighbourhood restaurant since 1990.' };

export default function AboutPage() {
  const timeline = [
    { year: '1990', title: 'The Beginning', desc: 'Mambo 5 opens its doors on St-Catherine Est in Hochelaga-Maisonneuve. A small kitchen, big dreams.' },
    { year: '1995', title: 'The Menu Grows', desc: 'We add sous-marins, poutines and our famous Michigan hot-dogs. The neighbourhood becomes family.' },
    { year: '2005', title: 'Fried Chicken Arrives', desc: 'Our crispy fried chicken recipe is perfected and added to the menu.' },
    { year: '2015', title: 'Online Ordering', desc: 'We launch online ordering, making it easier than ever to get your Mambo 5 favourites delivered.' },
    { year: '2024', title: 'Still Going Strong', desc: 'Over 30 years later. Same recipes, same values, same love for the community.' },
  ];

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@800&display=swap');`}</style>
      <Navbar />
      <main>
        {/* Hero */}
        <section style={{ background: 'linear-gradient(135deg,#0a0000 0%,#1a0000 50%,#2d0505 100%)', padding: 'clamp(100px,14vw,140px) 20px clamp(60px,10vw,80px)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 300, background: 'radial-gradient(ellipse, rgba(139,26,26,0.3) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ maxWidth: 600, margin: '0 auto', position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#D4A017', marginBottom: 20, padding: '5px 16px', border: '1px solid rgba(212,160,23,0.25)', borderRadius: 100 }}>
              Montreal · Since 1990
            </div>
            <h1 style={{ fontSize: 'clamp(2.5rem,6vw,4rem)', fontWeight: 800, color: 'white', marginBottom: 16, letterSpacing: '-0.02em', fontFamily: "'Playfair Display', serif" }}>
              30+ Years of Real Food
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 'clamp(15px,4vw,17px)', lineHeight: 1.7, maxWidth: 480, margin: '0 auto' }}>
              We&apos;re not a franchise. We&apos;re Mambo 5 — a real Montreal neighbourhood restaurant feeding families on St-Catherine Est since 1990.
            </p>
          </div>
        </section>

        {/* Story */}
        <section style={{ padding: 'clamp(40px,8vw,72px) 20px', background: 'white' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 40, alignItems: 'start' }}>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(139,26,26,0.08)', borderRadius: 100, padding: '6px 16px', marginBottom: 16 }}>
                  <span style={{ color: '#8B1A1A', fontWeight: 600, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Our Story</span>
                </div>
                <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2.25rem)', fontWeight: 800, color: '#1A0A00', marginBottom: 20, lineHeight: 1.2 }}>
                  A Montreal Treasure Since 1990
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14, color: '#6B7280', lineHeight: 1.7, fontSize: 15 }}>
                  <p>It started with a simple idea: make real, honest food that the people of Hochelaga-Maisonneuve could afford and love.</p>
                  <p>Our pizza dough is made fresh every day. Our sauces are cooked in-house. Our chicken is always crispy.</p>
                  <p>We&apos;ve watched generations of families grow up with Mambo 5. Kids who came in with their parents now bring their own children.</p>
                </div>
              </div>
              <div style={{ background: '#FFF8F0', borderRadius: 20, padding: 24 }}>
                {[['30+', 'Years in business'], ['4.8★', 'Average rating'], ['100+', 'Menu items'], ['7', 'Days open every week']].map(([n, l]) => (
                  <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '14px 0', borderBottom: '1px solid #E5E7EB' }}>
                    <div style={{ fontSize: 24, fontWeight: 800, color: '#8B1A1A', minWidth: 56 }}>{n}</div>
                    <div style={{ color: '#374151', fontWeight: 500, fontSize: 15 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section style={{ padding: 'clamp(40px,8vw,72px) 20px', background: '#FFF8F0' }}>
          <div style={{ maxWidth: 680, margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2.25rem)', fontWeight: 800, color: '#1A0A00', textAlign: 'center', marginBottom: 40 }}>Our Journey</h2>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: 28, top: 0, bottom: 0, width: 2, background: '#E5E7EB' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                {timeline.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                    <div style={{ width: 56, height: 56, background: '#8B1A1A', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 12, flexShrink: 0, zIndex: 1, boxShadow: '0 4px 12px rgba(139,26,26,0.3)' }}>
                      {item.year}
                    </div>
                    <div style={{ background: 'white', borderRadius: 14, padding: '16px 20px', flex: 1, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginTop: 8 }}>
                      <h3 style={{ fontWeight: 700, color: '#1A0A00', fontSize: 16, marginBottom: 6 }}>{item.title}</h3>
                      <p style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section style={{ padding: 'clamp(40px,8vw,72px) 20px', background: 'white' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2.25rem)', fontWeight: 800, color: '#1A0A00', textAlign: 'center', marginBottom: 12 }}>What We Stand For</h2>
            <p style={{ textAlign: 'center', color: '#6B7280', marginBottom: 40, fontSize: 15 }}>More than pizza — values we never compromise on.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 }}>
              {[
                { emoji: '🏡', title: 'Community First', desc: 'Part of Hochelaga-Maisonneuve for over 30 years.' },
                { emoji: '🌿', title: 'Fresh Ingredients', desc: 'Fresh ingredients daily. No frozen shortcuts.' },
                { emoji: '💲', title: 'Honest Pricing', desc: 'Great food shouldn\'t cost a fortune.' },
                { emoji: '🤝', title: 'Real People', desc: 'We\'re not a chain — we\'re your neighbours.' },
              ].map(v => (
                <div key={v.title} style={{ background: '#FFF8F0', borderRadius: 18, padding: 24, textAlign: 'center' }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>{v.emoji}</div>
                  <div style={{ fontWeight: 700, color: '#1A0A00', fontSize: 16, marginBottom: 8 }}>{v.title}</div>
                  <div style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.6 }}>{v.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ background: 'linear-gradient(135deg, #050000, #1a0000, #2d0000)', borderTop: '1px solid rgba(212,160,23,0.1)', padding: 'clamp(40px,8vw,64px) 20px', textAlign: 'center' }}>
          <div style={{ maxWidth: 560, margin: '0 auto' }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#D4A017', marginBottom: 16 }}>Come Visit Us</div>
            <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2rem)', fontWeight: 800, color: 'white', marginBottom: 12 }}>Come Taste the Difference</h2>
            <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: 28, fontSize: 15 }}>Order online or visit us at 3583 Boul. St-Catherine Est, Montréal.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/menu" style={{ background: '#D4A017', color: '#1A0A00', padding: '13px 26px', borderRadius: 12, fontWeight: 700, textDecoration: 'none', fontSize: 15 }}>Browse Menu</Link>
              <Link href="/contact" style={{ background: 'rgba(255,255,255,0.06)', color: 'white', border: '1px solid rgba(255,255,255,0.15)', padding: '13px 26px', borderRadius: 12, fontWeight: 600, textDecoration: 'none', fontSize: 15 }}>Contact Us</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}