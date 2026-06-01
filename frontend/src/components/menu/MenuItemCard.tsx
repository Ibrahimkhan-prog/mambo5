'use client';
import { useState } from 'react';
import { Plus, Star, Clock, Flame } from 'lucide-react';
import { MenuItem } from '@/types';
import { useCartStore } from '@/store/cartStore';
import toast from 'react-hot-toast';
import MenuItemModal from './MenuItemModal';

interface Props { item: MenuItem; }

function getCategoryEmoji(slug?: string): string {
  const map: Record<string, string> = {
    'pizzas': '🍕', 'sous-marins': '🥖', 'poutines': '🍟', 'burgers': '🍔',
    'fried-chicken': '🍗', 'italian': '🍝', 'salads': '🥗', 'drinks': '🥤',
    'desserts': '🍰', 'snacks': '🌭', 'club-sandwiches': '🥪', 'family-meals': '🏠',
  };
  return map[slug || ''] || '🍽️';
}

export default function MenuItemCard({ item }: Props) {
  const [modalOpen, setModalOpen] = useState(false);
  const addItem = useCartStore(s => s.addItem);

  const hasVariants = item.variants && item.variants.length > 0;
  const displayPrice = hasVariants
    ? Math.min(...item.variants!.map(v => Number(v.price)))
    : Number(item.base_price);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasVariants) { setModalOpen(true); return; }
    addItem({
      menu_item_id: item.id, quantity: 1,
      unit_price: Number(item.base_price), selected_addons: [],
      name: item.name, name_fr: item.name_fr, image_url: item.image_url,
    });
    toast.success(`${item.name} added! 🛒`);
  };

  return (
    <>
      <div onClick={() => setModalOpen(true)}
        style={{ background: 'white', borderRadius: 18, overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', cursor: 'pointer', transition: 'all 0.2s', border: '2px solid transparent' }}
        onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.boxShadow = '0 10px 28px rgba(0,0,0,0.12)'; el.style.transform = 'translateY(-3px)'; el.style.borderColor = 'rgba(139,26,26,0.12)'; }}
        onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.boxShadow = '0 2px 10px rgba(0,0,0,0.06)'; el.style.transform = 'translateY(0)'; el.style.borderColor = 'transparent'; }}>

        {/* Image */}
        <div style={{ height: 160, background: 'linear-gradient(135deg,#FFF8F0,#F3EAE0)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          {item.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.image_url} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <span style={{ fontSize: 64 }}>{getCategoryEmoji(item.category?.slug)}</span>
          )}
          {/* Badges */}
          <div style={{ position: 'absolute', top: 10, left: 10, display: 'flex', flexDirection: 'column', gap: 5 }}>
            {item.is_featured && (
              <span style={{ background: '#D4A017', color: '#1A0A00', fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 100 }}>⭐ Popular</span>
            )}
            {item.is_halal && (
              <span style={{ background: '#16A34A', color: 'white', fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 100 }}>✓ Halal</span>
            )}
            {!item.is_available && (
              <span style={{ background: '#DC2626', color: 'white', fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 100 }}>Unavailable</span>
            )}
          </div>
          {item.tags?.includes('spicy') && (
            <div style={{ position: 'absolute', top: 10, right: 10, background: '#DC2626', borderRadius: '50%', width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Flame size={13} color="white" />
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: '14px 14px 16px' }}>
          <h3 style={{ fontWeight: 700, fontSize: 14, color: '#1A0A00', marginBottom: 3, lineHeight: 1.3 }}>{item.name}</h3>
          {item.name_fr && item.name_fr !== item.name && (
            <p style={{ fontSize: 11, color: '#9CA3AF', fontStyle: 'italic', marginBottom: 4 }}>{item.name_fr}</p>
          )}
          {item.description && (
            <p style={{ fontSize: 12, color: '#6B7280', lineHeight: 1.5, marginBottom: 10, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
              {item.description}
            </p>
          )}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 17, fontWeight: 800, color: '#8B1A1A' }}>
                {hasVariants ? `from $${displayPrice.toFixed(2)}` : `$${displayPrice.toFixed(2)}`}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                <Clock size={10} color="#9CA3AF" />
                <span style={{ fontSize: 11, color: '#9CA3AF' }}>{item.preparation_time} min</span>
                {item.avg_rating && (
                  <>
                    <Star size={10} fill="#D4A017" color="#D4A017" />
                    <span style={{ fontSize: 11, color: '#9CA3AF' }}>{item.avg_rating}</span>
                  </>
                )}
              </div>
            </div>
            <button onClick={handleQuickAdd} disabled={!item.is_available}
              style={{ width: 38, height: 38, background: item.is_available ? '#8B1A1A' : '#E5E7EB', color: 'white', borderRadius: 11, border: 'none', cursor: item.is_available ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Plus size={18} />
            </button>
          </div>
        </div>
      </div>

      {modalOpen && <MenuItemModal item={item} onClose={() => setModalOpen(false)} />}
    </>
  );
}
