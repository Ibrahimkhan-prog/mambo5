'use client';
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import { Search, X } from 'lucide-react';
import MenuItemCard from './MenuItemCard';
import { menuApi } from '@/lib/api';
import { Category, MenuItem } from '@/types';

export default function MenuPageContent() {
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 350);
    return () => clearTimeout(timer);
  }, [search]);

  const { data: catData } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await menuApi.getCategories();
      return res.data.data.categories as Category[];
    },
  });

  const { data: itemData, isLoading } = useQuery({
    queryKey: ['menu-items', activeCategory, debouncedSearch],
    queryFn: async () => {
      const params: Record<string, string> = { available: 'true' };
      if (activeCategory !== 'all') params.category = activeCategory;
      if (debouncedSearch) params.search = debouncedSearch;
      const res = await menuApi.getItems(params);
      return res.data.data.items as MenuItem[];
    },
  });

  const categories = [
    { id: 0, name: 'All Items', slug: 'all', icon: '🍽️', name_fr: 'Tout' },
    ...(catData || []),
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@800&display=swap');
        @keyframes shimmer {
          0% { background-position: -800px 0; }
          100% { background-position: 800px 0; }
        }
        .skeleton-shimmer {
          background: linear-gradient(90deg, #e8e0e0 25%, #d4c8c8 50%, #e8e0e0 75%);
          background-size: 800px 100%;
          animation: shimmer 1.5s infinite linear;
        }
      `}</style>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#0a0000 0%,#1a0000 50%,#2d0505 100%)', padding: '100px 0 64px', marginBottom: -28, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 300, background: 'radial-gradient(ellipse, rgba(139,26,26,0.3) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="max-w-7xl mx-auto px-4" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#D4A017', marginBottom: 14, padding: '5px 16px', border: '1px solid rgba(212,160,23,0.25)', borderRadius: 100 }}>
            Fresh Daily · Fait Frais
          </div>
          <h1 style={{ fontSize: 'clamp(2.5rem,6vw,4rem)', fontWeight: 800, color: 'white', marginBottom: 12, letterSpacing: '-0.02em', fontFamily: "'Playfair Display', serif" }}>Our Menu</h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 16, marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
            Pizzas, poutines, sous-marins, burgers & more. Made fresh daily in Montréal.
          </p>
          <div style={{ position: 'relative', maxWidth: 480, margin: '0 auto' }}>
            <Search size={18} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search menu items..."
              aria-label="Search menu items"
              style={{ width: '100%', padding: '14px 44px', borderRadius: 14, border: '2px solid transparent', fontSize: 15, outline: 'none', background: 'white', paddingLeft: 48, paddingRight: search ? 44 : 16, minHeight: 50 }}
            />
            {search && (
              <button onClick={() => setSearch('')} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF' }}>
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        {/* Category tabs */}
        <div style={{ overflowX: 'auto', paddingBottom: 8, marginBottom: 28, WebkitOverflowScrolling: 'touch' }} className="hide-scrollbar">
          <div style={{ display: 'flex', gap: 8, paddingTop: 36, minWidth: 'max-content', paddingLeft: 1 }}>
            {categories.map(cat => (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 7, padding: '10px 18px',
                  borderRadius: 100, whiteSpace: 'nowrap', cursor: 'pointer', transition: 'all 0.2s',
                  border: `2px solid ${activeCategory === cat.slug ? '#8B1A1A' : '#E5E7EB'}`,
                  background: activeCategory === cat.slug ? '#8B1A1A' : 'white',
                  color: activeCategory === cat.slug ? 'white' : '#374151',
                  fontWeight: 600, fontSize: 13,
                  boxShadow: activeCategory === cat.slug ? '0 4px 12px rgba(139,26,26,0.3)' : 'none',
                }}
              >
                <span>{cat.icon}</span> {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        {!isLoading && itemData && (
          <p style={{ marginBottom: 20, color: '#6B7280', fontSize: 13 }}>
            {itemData.length} item{itemData.length !== 1 ? 's' : ''}
            {activeCategory !== 'all' ? ` in ${categories.find(c => c.slug === activeCategory)?.name}` : ''}
            {debouncedSearch ? ` matching "${debouncedSearch}"` : ''}
          </p>
        )}

        {/* Grid */}
        {isLoading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 24 }}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} style={{ background: '#f5f0f0', borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <div className="skeleton-shimmer" style={{ height: 200, width: '100%' }} />
                <div style={{ padding: 16 }}>
                  <div className="skeleton-shimmer" style={{ height: 20, borderRadius: 6, marginBottom: 8, width: '70%' }} />
                  <div className="skeleton-shimmer" style={{ height: 14, borderRadius: 6, marginBottom: 16, width: '90%' }} />
                  <div className="skeleton-shimmer" style={{ height: 14, borderRadius: 6, marginBottom: 16, width: '60%' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="skeleton-shimmer" style={{ height: 22, borderRadius: 6, width: '35%' }} />
                    <div className="skeleton-shimmer" style={{ height: 40, width: 40, borderRadius: 12 }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : itemData?.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
            <h3 style={{ fontSize: 22, fontWeight: 700, color: '#1A0A00', marginBottom: 8 }}>No items found</h3>
            <p style={{ color: '#9CA3AF', marginBottom: 20 }}>Try a different search or browse all categories.</p>
            <button
              onClick={() => { setSearch(''); setActiveCategory('all'); }}
              style={{ background: '#8B1A1A', color: 'white', border: 'none', padding: '12px 24px', borderRadius: 12, cursor: 'pointer', fontWeight: 600 }}
            >
              Show All Items
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 24 }}>
            {itemData?.map(item => <MenuItemCard key={item.id} item={item} />)}
          </div>
        )}
      </div>
    </>
  );
}