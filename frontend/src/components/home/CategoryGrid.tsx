'use client';
import Link from 'next/link';

const categories = [
  { slug: 'pizzas',          name: 'Pizzas',        icon: '🍕', desc: '15 varieties'  },
  { slug: 'sous-marins',     name: 'Sous-Marins',   icon: '🥖', desc: '10" & 14"'     },
  { slug: 'poutines',        name: 'Poutines',      icon: '🍟', desc: '8 varieties'   },
  { slug: 'burgers',         name: 'Burgers',       icon: '🍔', desc: 'from $5.95'    },
  { slug: 'fried-chicken',   name: 'Fried Chicken', icon: '🍗', desc: '2–30 pieces'   },
  { slug: 'italian',         name: 'Italian',       icon: '🍝', desc: 'pasta & more'  },
  { slug: 'salads',          name: 'Salads',        icon: '🥗', desc: 'fresh daily'   },
  { slug: 'drinks',          name: 'Drinks',        icon: '🥤', desc: 'soft & energy' },
];

export default function CategoryGrid() {
  return (
    <section style={{ padding: 'clamp(40px,8vw,72px) 20px', background: 'white' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(139,26,26,0.08)', borderRadius: 100, padding: '6px 16px', marginBottom: 12 }}>
            <span style={{ fontSize: 14 }}>🍽️</span>
            <span style={{ color: '#8B1A1A', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Our Menu</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2.25rem)', fontWeight: 800, color: '#1A0A00', marginBottom: 10 }}>What Are You Craving?</h2>
          <p style={{ color: '#6B7280', fontSize: 15, maxWidth: 480, margin: '0 auto' }}>From crispy pizza to classic poutine — something for everyone.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 12 }}>
          {categories.map(cat => (
            <Link key={cat.slug} href={`/menu?category=${cat.slug}`} style={{ textDecoration: 'none' }}>
              <div style={{ background: '#FFF8F0', borderRadius: 16, padding: '20px 12px', textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s', border: '2px solid transparent' }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = '#8B1A1A'; el.style.background = 'white'; el.style.transform = 'translateY(-3px)'; el.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)'; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'transparent'; el.style.background = '#FFF8F0'; el.style.transform = 'translateY(0)'; el.style.boxShadow = 'none'; }}>
                <div style={{ fontSize: 36, marginBottom: 8, lineHeight: 1 }}>{cat.icon}</div>
                <div style={{ fontWeight: 700, color: '#1A0A00', fontSize: 13, marginBottom: 3 }}>{cat.name}</div>
                <div style={{ fontSize: 11, color: '#9CA3AF' }}>{cat.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
