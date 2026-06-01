'use client';
import { useQuery } from '@tanstack/react-query';
import { menuApi } from '@/lib/api';
import MenuItemCard from '@/components/menu/MenuItemCard';
import Link from 'next/link';
import { MenuItem } from '@/types';

export default function FeaturedItems() {
  const { data, isLoading } = useQuery({
    queryKey: ['featured-items'],
    queryFn: async () => {
      const res = await menuApi.getFeatured();
      return res.data.data.items as MenuItem[];
    },
  });

  return (
    <section style={{ padding: 'clamp(40px,8vw,72px) 20px', background: 'white' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(139,26,26,0.08)', borderRadius: 100, padding: '5px 14px', marginBottom: 10 }}>
              <span style={{ fontSize: 13 }}>⭐</span>
              <span style={{ color: '#8B1A1A', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Fan Favourites</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.4rem,5vw,2.25rem)', fontWeight: 800, color: '#1A0A00' }}>Most Popular Items</h2>
          </div>
          <Link href="/menu" style={{ color: '#8B1A1A', fontWeight: 600, textDecoration: 'none', fontSize: 14, whiteSpace: 'nowrap' }}>
            View Full Menu →
          </Link>
        </div>

        {isLoading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
            {[1,2,3,4].map(i => (
              <div key={i} style={{ background: '#FFF8F0', borderRadius: 18, height: 300, opacity: 0.5 }} />
            ))}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
            {(data || []).slice(0, 8).map(item => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
