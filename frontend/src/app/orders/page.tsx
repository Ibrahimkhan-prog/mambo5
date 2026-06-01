'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { Clock, ChevronRight, Package } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useAuthStore } from '@/store/authStore';
import { orderApi } from '@/lib/api';
import { Order, OrderStatus } from '@/types';

const STATUS_COLORS: Record<OrderStatus, { bg: string; color: string; label: string }> = {
  pending:          { bg: 'rgba(234,179,8,0.12)',  color: '#A16207', label: 'Pending' },
  confirmed:        { bg: 'rgba(59,130,246,0.1)',  color: '#1D4ED8', label: 'Confirmed' },
  preparing:        { bg: 'rgba(249,115,22,0.1)',  color: '#C2410C', label: 'Preparing' },
  ready:            { bg: 'rgba(139,92,246,0.1)',  color: '#6D28D9', label: 'Ready' },
  out_for_delivery: { bg: 'rgba(20,184,166,0.1)',  color: '#0F766E', label: 'On the way' },
  delivered:        { bg: 'rgba(22,163,74,0.1)',   color: '#15803D', label: 'Delivered' },
  cancelled:        { bg: 'rgba(239,68,68,0.1)',   color: '#DC2626', label: 'Cancelled' },
};

export default function OrdersPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) router.push('/auth/login');
  }, [isAuthenticated, router]);

  const { data, isLoading } = useQuery({
    queryKey: ['my-orders'],
    queryFn: async () => {
      const res = await orderApi.getMyOrders();
      return res.data.data.orders as Order[];
    },
    enabled: isAuthenticated,
  });

  return (
    <>
      <Navbar />
      <main style={{ background: '#FFF8F0', minHeight: '80vh', padding: 'clamp(24px,5vw,48px) 16px' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <h1 style={{ fontSize: 'clamp(20px,5vw,28px)', fontWeight: 800, color: '#1A0A00', marginBottom: 24 }}>My Orders</h1>

          {isLoading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[1, 2, 3].map(i => (
                <div key={i} className="skeleton" style={{ height: 90, borderRadius: 14 }} />
              ))}
            </div>
          ) : !data?.length ? (
            <div style={{ background: 'white', borderRadius: 20, padding: 48, textAlign: 'center' }}>
              <Package size={44} color="#D1D5DB" style={{ margin: '0 auto 14px' }} />
              <h3 style={{ fontWeight: 700, color: '#1A0A00', marginBottom: 8, fontSize: 18 }}>No orders yet</h3>
              <p style={{ color: '#9CA3AF', marginBottom: 20, fontSize: 14 }}>Your order history will appear here.</p>
              <Link href="/menu" style={{ background: '#8B1A1A', color: 'white', padding: '12px 24px', borderRadius: 12, textDecoration: 'none', fontWeight: 600, fontSize: 14 }}>
                Start Ordering
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {data.map(order => {
                const st = STATUS_COLORS[order.status];
                return (
                  <Link key={order.id} href={`/track/${order.order_number}`} style={{ textDecoration: 'none' }}>
                    <div style={{ background: 'white', borderRadius: 14, padding: '16px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.05)', transition: 'all 0.15s' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)'; }}>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5, flexWrap: 'wrap' }}>
                          <span style={{ fontWeight: 700, color: '#1A0A00', fontSize: 14 }}>{order.order_number}</span>
                          <span style={{ background: st.bg, color: st.color, fontSize: 11, fontWeight: 700, padding: '2px 9px', borderRadius: 100 }}>{st.label}</span>
                        </div>
                        <div style={{ color: '#9CA3AF', fontSize: 12, display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
                          <Clock size={11} />
                          {new Date(order.created_at).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' })}
                          <span>•</span>
                          <span>{order.type === 'delivery' ? '🚗 Delivery' : '🏪 Pickup'}</span>
                          <span>•</span>
                          <span>{order.items?.length || 0} items</span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                        <span style={{ fontWeight: 800, color: '#8B1A1A', fontSize: 16 }}>${Number(order.total).toFixed(2)}</span>
                        <ChevronRight size={16} color="#9CA3AF" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
