'use client';
import { useQuery } from '@tanstack/react-query';
import { reviewApi } from '@/lib/api';
import { Review } from '@/types';
import { Star } from 'lucide-react';

const STATIC_REVIEWS = [
  { id: '1', user_id: '', rating: 5, comment: 'Best pizza in Montreal! The Meat Lover is absolutely incredible. Fast delivery too!', is_featured: true, created_at: '', user: { name: 'Sébastien M.' } },
  { id: '2', user_id: '', rating: 5, comment: 'Incroyable! Le sous-marin spécial maison est magnifique. Je commande chaque semaine.', is_featured: true, created_at: '', user: { name: 'Marie-Ève L.' } },
  { id: '3', user_id: '', rating: 5, comment: 'Great place, great price. The burger is unbeatable value — and it actually tastes amazing!', is_featured: true, created_at: '', user: { name: 'Patrick D.' } },
  { id: '4', user_id: '', rating: 5, comment: 'Family meal deal is incredible value. Fresh pizza + crispy chicken for the whole family.', is_featured: true, created_at: '', user: { name: 'Aisha B.' } },
];

export default function Testimonials() {
  const { data } = useQuery({
    queryKey: ['reviews'],
    queryFn: async () => { const res = await reviewApi.getAll(); return res.data.data.reviews as Review[]; },
  });

  const reviews = data?.filter(r => r.is_featured).length ? data.filter(r => r.is_featured) : STATIC_REVIEWS;

  return (
    <section style={{ padding: 'clamp(40px,8vw,72px) 20px', background: 'linear-gradient(135deg,#0a0000,#1a0000,#3D0E0E)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(212,160,23,0.12)', border: '1px solid rgba(212,160,23,0.25)', borderRadius: 100, padding: '6px 16px', marginBottom: 16 }}>
            <Star size={12} fill="#D4A017" color="#D4A017" />
            <span style={{ color: '#D4A017', fontSize: 12, fontWeight: 600 }}>What Our Customers Say</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2.25rem)', fontWeight: 800, color: 'white', marginBottom: 8 }}>Loved by Montreal</h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 3, marginBottom: 6 }}>
            {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="#D4A017" color="#D4A017" />)}
          </div>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>4.8/5 average from hundreds of reviews</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
          {reviews.slice(0, 4).map((r, i) => (
            <div key={r.id || i} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 22 }}>
              <div style={{ display: 'flex', gap: 2, marginBottom: 12 }}>
                {[1,2,3,4,5].map(s => <Star key={s} size={13} fill={s <= r.rating ? '#D4A017' : 'transparent'} color="#D4A017" />)}
              </div>
              <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 14, lineHeight: 1.7, marginBottom: 16, fontStyle: 'italic' }}>"{r.comment}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 34, height: 34, background: '#8B1A1A', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
                  {r.user?.name?.[0] || 'A'}
                </div>
                <div style={{ fontWeight: 600, color: 'white', fontSize: 13 }}>{r.user?.name || 'Anonymous'}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
