'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { ShoppingBag, Users, DollarSign, Clock, CheckCircle, ChefHat, Truck, Package, AlertCircle } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { useAuthStore } from '@/store/authStore';
import { adminApi } from '@/lib/api';
import toast from 'react-hot-toast';

const ORDER_STATUS_FLOW = ['pending','confirmed','preparing','ready','out_for_delivery','delivered'];
const STATUS_LABELS: Record<string,string> = {
  pending:'Pending', confirmed:'Confirmed', preparing:'Preparing',
  ready:'Ready', out_for_delivery:'Out for Delivery', delivered:'Delivered', cancelled:'Cancelled',
};
const STATUS_ICONS: Record<string,React.ReactNode> = {
  pending:<AlertCircle size={13}/>, confirmed:<CheckCircle size={13}/>, preparing:<ChefHat size={13}/>,
  ready:<Package size={13}/>, out_for_delivery:<Truck size={13}/>, delivered:<CheckCircle size={13}/>,
};
const STATUS_STYLE: Record<string,{bg:string;color:string}> = {
  pending:         {bg:'rgba(234,179,8,0.12)',  color:'#92400E'},
  confirmed:       {bg:'rgba(59,130,246,0.1)',  color:'#1D4ED8'},
  preparing:       {bg:'rgba(249,115,22,0.1)',  color:'#C2410C'},
  ready:           {bg:'rgba(139,92,246,0.1)',  color:'#6D28D9'},
  out_for_delivery:{bg:'rgba(20,184,166,0.1)',  color:'#0F766E'},
  delivered:       {bg:'rgba(22,163,74,0.1)',   color:'#15803D'},
  cancelled:       {bg:'rgba(239,68,68,0.1)',   color:'#DC2626'},
};

export default function AdminPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'dashboard'|'orders'|'coupons'>('dashboard');

  useEffect(() => {
    if (!isAuthenticated || !user) router.push('/auth/login');
    else if (user.role !== 'admin') router.push('/');
  }, [isAuthenticated, user, router]);

  const { data: stats } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: async () => { const r = await adminApi.getDashboard(); return r.data.data; },
    refetchInterval: 30000,
    enabled: user?.role === 'admin',
  });

  const { data: ordersData, refetch: refetchOrders } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: async () => { const r = await adminApi.getOrders({ limit: 50 }); return r.data.data.orders; },
    refetchInterval: 20000,
    enabled: activeTab === 'orders' && user?.role === 'admin',
  });

  const advanceStatus = async (orderId: string, currentStatus: string) => {
    const idx = ORDER_STATUS_FLOW.indexOf(currentStatus);
    if (idx >= ORDER_STATUS_FLOW.length - 1) return;
    const next = ORDER_STATUS_FLOW[idx + 1];
    try {
      await adminApi.updateOrder(orderId, next);
      toast.success(`Updated to: ${STATUS_LABELS[next]}`);
      refetchOrders();
    } catch { toast.error('Failed to update order'); }
  };

  const statCards = [
    { label: "Today's Revenue",   value: `$${Number(stats?.todayRevenue || 0).toFixed(2)}`, icon: <DollarSign size={20}/>, color: '#16A34A' },
    { label: 'Pending Orders',    value: stats?.pendingOrders || 0,                          icon: <Clock size={20}/>,       color: '#D97706', urgent: (stats?.pendingOrders || 0) > 0 },
    { label: "Today's Orders",    value: stats?.todayOrders || 0,                            icon: <ShoppingBag size={20}/>, color: '#2563EB' },
    { label: 'Total Users',       value: stats?.totalUsers || 0,                             icon: <Users size={20}/>,       color: '#7C3AED' },
  ];

  if (!isAuthenticated || !user || user.role !== 'admin') return null;

  return (
    <>
      <Navbar />
      <div style={{ minHeight: '100vh', background: '#F3F4F6' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: 'clamp(16px,4vw,32px) clamp(12px,4vw,20px)' }}>

          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h1 style={{ fontSize: 'clamp(18px,4vw,24px)', fontWeight: 800, color: '#111827', marginBottom: 2 }}>🍕 Admin Dashboard</h1>
              <p style={{ color: '#6B7280', fontSize: 13 }}>Pizza Mambo #5 — Management Console</p>
            </div>
            {/* Tab buttons */}
            <div style={{ display: 'flex', gap: 3, background: 'white', borderRadius: 12, padding: 3, boxShadow: '0 1px 4px rgba(0,0,0,0.08)', flexWrap: 'wrap' }}>
              {(['dashboard','orders','coupons'] as const).map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  style={{ padding: '8px 14px', borderRadius: 9, border: 'none', background: activeTab === tab ? '#8B1A1A' : 'transparent', color: activeTab === tab ? 'white' : '#6B7280', fontWeight: 600, cursor: 'pointer', fontSize: 13, textTransform: 'capitalize', transition: 'all 0.2s' }}>
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* DASHBOARD TAB */}
          {activeTab === 'dashboard' && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 14, marginBottom: 24 }}>
                {statCards.map(s => (
                  <div key={s.label} style={{ background: 'white', borderRadius: 14, padding: 18, boxShadow: '0 1px 6px rgba(0,0,0,0.06)', border: s.urgent ? '2px solid #F59E0B' : '2px solid transparent' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <div style={{ fontSize: 12, color: '#6B7280', fontWeight: 500 }}>{s.label}</div>
                      <div style={{ width: 36, height: 36, borderRadius: 9, background: `${s.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>{s.icon}</div>
                    </div>
                    <div style={{ fontSize: 'clamp(20px,4vw,26px)', fontWeight: 800, color: '#111827' }}>{s.value}</div>
                    {s.urgent && <div style={{ marginTop: 5, fontSize: 11, color: '#D97706', fontWeight: 600 }}>⚠️ Needs attention</div>}
                  </div>
                ))}
              </div>
              <div style={{ background: 'white', borderRadius: 14, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <h2 style={{ fontWeight: 700, color: '#111827', fontSize: 15 }}>Quick Actions</h2>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button onClick={() => setActiveTab('orders')} style={{ background: '#8B1A1A', color: 'white', border: 'none', padding: '10px 18px', borderRadius: 10, cursor: 'pointer', fontWeight: 600, fontSize: 14 }}>
                    📋 Manage Orders
                  </button>
                  <button onClick={() => setActiveTab('coupons')} style={{ background: '#D4A017', color: '#1A0A00', border: 'none', padding: '10px 18px', borderRadius: 10, cursor: 'pointer', fontWeight: 600, fontSize: 14 }}>
                    🏷️ Manage Coupons
                  </button>
                </div>
              </div>
            </>
          )}

          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div style={{ background: 'white', borderRadius: 14, padding: 'clamp(14px,4vw,22px)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 8 }}>
                <h2 style={{ fontWeight: 700, color: '#111827', fontSize: 16 }}>Order Management</h2>
                <span style={{ fontSize: 12, color: '#9CA3AF' }}>Auto-refreshes every 20s</span>
              </div>

              {/* Mobile card view for orders */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {(ordersData || []).length === 0 && (
                  <div style={{ textAlign: 'center', padding: '40px 0', color: '#9CA3AF', fontSize: 14 }}>No orders found</div>
                )}
                {(ordersData || []).map((order: any) => {
                  const st = STATUS_STYLE[order.status] || STATUS_STYLE.pending;
                  const canAdvance = ORDER_STATUS_FLOW.indexOf(order.status) < ORDER_STATUS_FLOW.length - 1 && order.status !== 'cancelled';
                  return (
                    <div key={order.id} style={{ border: '1.5px solid #F3F4F6', borderRadius: 14, padding: '14px 16px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                        <div>
                          <div style={{ fontWeight: 700, color: '#111827', fontSize: 15 }}>{order.order_number}</div>
                          <div style={{ fontSize: 13, color: '#6B7280', marginTop: 2 }}>{order.customer_name}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontWeight: 800, color: '#8B1A1A', fontSize: 16 }}>${Number(order.total).toFixed(2)}</div>
                          <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>
                            {order.type === 'delivery' ? '🚗' : '🏪'} {order.type}
                            {' · '}
                            {(order as any).payment_method === 'cash' ? '💵 Cash' : '💳 Card'}
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: st.bg, color: st.color, fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 100 }}>
                          {STATUS_ICONS[order.status]} {STATUS_LABELS[order.status]}
                        </span>
                        {canAdvance && (
                          <button onClick={() => advanceStatus(order.id, order.status)}
                            style={{ background: '#8B1A1A', color: 'white', border: 'none', padding: '7px 14px', borderRadius: 9, cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>
                            → {STATUS_LABELS[ORDER_STATUS_FLOW[ORDER_STATUS_FLOW.indexOf(order.status) + 1]]}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* COUPONS TAB */}
          {activeTab === 'coupons' && <CouponsPanel />}
        </div>
      </div>
    </>
  );
}

function CouponsPanel() {
  const { data: coupons, refetch } = useQuery({
    queryKey: ['admin-coupons'],
    queryFn: async () => { const r = await adminApi.getCoupons(); return r.data.data.coupons; },
  });
  const [form, setForm] = useState({ code: '', description: '', discount_type: 'percentage', discount_value: '', min_order_amount: '', max_uses: '' });
  const [creating, setCreating] = useState(false);
  const f = (k: string) => (e: any) => setForm(p => ({ ...p, [k]: e.target.value }));
  const inp: React.CSSProperties = { width: '100%', padding: '10px 12px', border: '2px solid #E5E7EB', borderRadius: 10, fontSize: 13, outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' as const };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      await adminApi.createCoupon({ ...form, discount_value: parseFloat(form.discount_value), min_order_amount: parseFloat(form.min_order_amount || '0'), max_uses: parseInt(form.max_uses || '0') || null });
      toast.success('Coupon created!');
      setForm({ code: '', description: '', discount_type: 'percentage', discount_value: '', min_order_amount: '', max_uses: '' });
      refetch();
    } catch (err: any) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setCreating(false); }
  };

  const toggleCoupon = async (id: number, is_active: boolean) => {
    await adminApi.updateCoupon(id, { is_active: !is_active });
    refetch();
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18 }}>
      {/* Create form */}
      <div style={{ background: 'white', borderRadius: 14, padding: 20 }}>
        <h3 style={{ fontWeight: 700, color: '#111827', marginBottom: 16, fontSize: 15 }}>Create Coupon</h3>
        <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          {[{k:'code',l:'Code (e.g. PIZZA10)',p:'SUMMER20'},{k:'description',l:'Description',p:'Summer promo'}].map(field => (
            <div key={field.k}>
              <label style={{ display: 'block', fontWeight: 600, fontSize: 12, color: '#374151', marginBottom: 4 }}>{field.l}</label>
              <input value={(form as any)[field.k]} onChange={f(field.k)} placeholder={field.p} required={field.k === 'code'}
                style={{ ...inp, textTransform: field.k === 'code' ? 'uppercase' : 'none' }} />
            </div>
          ))}
          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: 12, color: '#374151', marginBottom: 4 }}>Discount Type</label>
            <select value={form.discount_type} onChange={f('discount_type')} style={inp}>
              <option value="percentage">Percentage (%)</option>
              <option value="fixed">Fixed ($)</option>
            </select>
          </div>
          {[{k:'discount_value',l:`Value (${form.discount_type === 'percentage' ? '%' : '$'})`,p:'10'},{k:'min_order_amount',l:'Min Order ($)',p:'20'},{k:'max_uses',l:'Max Uses (blank=unlimited)',p:'100'}].map(field => (
            <div key={field.k}>
              <label style={{ display: 'block', fontWeight: 600, fontSize: 12, color: '#374151', marginBottom: 4 }}>{field.l}</label>
              <input type="number" value={(form as any)[field.k]} onChange={f(field.k)} placeholder={field.p}
                required={field.k === 'discount_value'} min="0" step="0.01" style={inp} />
            </div>
          ))}
          <button type="submit" disabled={creating}
            style={{ background: '#8B1A1A', color: 'white', border: 'none', padding: '11px', borderRadius: 10, fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>
            {creating ? 'Creating...' : 'Create Coupon'}
          </button>
        </form>
      </div>

      {/* Coupon list */}
      <div style={{ background: 'white', borderRadius: 14, padding: 20 }}>
        <h3 style={{ fontWeight: 700, color: '#111827', marginBottom: 14, fontSize: 15 }}>Existing Coupons</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {(coupons || []).map((c: any) => (
            <div key={c.id} style={{ border: '2px solid #F3F4F6', borderRadius: 12, padding: '13px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 800, color: '#8B1A1A', fontFamily: 'monospace', fontSize: 14 }}>{c.code}</span>
                  <span style={{ background: c.is_active ? 'rgba(22,163,74,0.1)' : 'rgba(239,68,68,0.1)', color: c.is_active ? '#15803D' : '#DC2626', fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 100 }}>
                    {c.is_active ? 'Active' : 'Paused'}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>
                  {c.discount_type === 'percentage' ? `${c.discount_value}% off` : `$${c.discount_value} off`} · Used: {c.used_count}/{c.max_uses || '∞'}
                </div>
              </div>
              <button onClick={() => toggleCoupon(c.id, c.is_active)}
                style={{ background: c.is_active ? 'rgba(239,68,68,0.08)' : 'rgba(22,163,74,0.08)', color: c.is_active ? '#DC2626' : '#15803D', border: 'none', padding: '7px 12px', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontWeight: 600, flexShrink: 0 }}>
                {c.is_active ? 'Pause' : 'Enable'}
              </button>
            </div>
          ))}
          {!coupons?.length && <p style={{ color: '#9CA3AF', fontSize: 13, textAlign: 'center', padding: '20px 0' }}>No coupons yet</p>}
        </div>
      </div>
    </div>
  );
}
