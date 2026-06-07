'use client';
import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { ShoppingBag, Users, DollarSign, Clock, CheckCircle, ChefHat, Truck, Package, AlertCircle, ChevronDown, ChevronUp, Phone, MapPin } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { useAuthStore } from '@/store/authStore';
import { adminApi, orderApi, menuApi } from '@/lib/api';
import toast from 'react-hot-toast';

function playNotificationSound() {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    oscillator.frequency.setValueAtTime(880, ctx.currentTime);
    oscillator.frequency.setValueAtTime(660, ctx.currentTime + 0.1);
    oscillator.frequency.setValueAtTime(880, ctx.currentTime + 0.2);
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.4);
  } catch {}
}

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

function OrderDetail({ orderId }: { orderId: string }) {
  const { data, isLoading } = useQuery({
    queryKey: ['order-detail', orderId],
    queryFn: async () => {
      const res = await orderApi.getOrder(orderId);
      return res.data.data.order;
    },
  });

  if (isLoading) return (
    <div style={{ padding: '20px', textAlign: 'center', color: '#9CA3AF', fontSize: 14 }}>Loading order details...</div>
  );
  if (!data) return null;

  const addr = data.delivery_address;

  return (
    <div style={{ background: '#F9FAFB', borderRadius: '0 0 14px 14px', padding: '0 16px 16px', borderTop: '2px dashed #E5E7EB' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, paddingTop: 16, marginBottom: 16 }}>
        <div style={{ background: 'white', borderRadius: 12, padding: '12px 14px' }}>
          <div style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Customer</div>
          <div style={{ fontWeight: 700, color: '#111827', marginBottom: 3 }}>{data.customer_name}</div>
          <a href={`tel:${data.customer_phone}`} style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#8B1A1A', textDecoration: 'none', fontSize: 13, marginBottom: 2 }}>
            <Phone size={12} /> {data.customer_phone}
          </a>
          <div style={{ fontSize: 12, color: '#6B7280' }}>{data.customer_email}</div>
        </div>

        {data.type === 'delivery' && addr && (
          <div style={{ background: 'white', borderRadius: 12, padding: '12px 14px' }}>
            <div style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Delivery Address</div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
              <MapPin size={13} color="#8B1A1A" style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: 13, color: '#374151', lineHeight: 1.5 }}>
                {addr.street}{addr.apartment ? `, ${addr.apartment}` : ''}<br />
                {addr.city}, {addr.province} {addr.postal_code}
                {addr.instructions && <><br /><span style={{ color: '#9CA3AF', fontStyle: 'italic' }}>{addr.instructions}</span></>}
              </div>
            </div>
          </div>
        )}

        <div style={{ background: 'white', borderRadius: 12, padding: '12px 14px' }}>
          <div style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Payment</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: (data as any).payment_method === 'cash' ? '#16A34A' : '#1D4ED8', marginBottom: 3 }}>
            {(data as any).payment_method === 'cash' ? '💵 Cash' : '💳 Card (Paid)'}
          </div>
          <div style={{ fontSize: 12, color: '#6B7280' }}>Status: {data.payment_status}</div>
        </div>
      </div>

      <div style={{ background: 'white', borderRadius: 12, padding: '14px 16px', marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>Items Ordered</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {data.items?.map((item: any, i: number) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '8px 0', borderBottom: '1px solid #F3F4F6' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, color: '#111827', fontSize: 14 }}>
                  {item.item_snapshot?.name || 'Item'} × {item.quantity}
                </div>
                {item.selected_variant && (
                  <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>Size: {item.selected_variant.name}</div>
                )}
                {item.selected_addons?.length > 0 && (
                  <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>
                    + {item.selected_addons.map((a: any) => a.name).join(', ')}
                  </div>
                )}
                {item.special_instructions && (
                  <div style={{ fontSize: 12, color: '#D97706', marginTop: 2, fontStyle: 'italic' }}>
                    📝 {item.special_instructions}
                  </div>
                )}
              </div>
              <div style={{ fontWeight: 700, color: '#8B1A1A', fontSize: 14, flexShrink: 0, marginLeft: 12 }}>
                ${Number(item.total_price).toFixed(2)}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, paddingTop: 12, borderTop: '2px solid #F3F4F6' }}>
          {[
            ['Subtotal', `$${Number(data.subtotal).toFixed(2)}`],
            ['Delivery Fee', Number(data.delivery_fee) > 0 ? `$${Number(data.delivery_fee).toFixed(2)}` : 'FREE'],
            ...(Number(data.discount) > 0 ? [['Discount', `-$${Number(data.discount).toFixed(2)}`]] : []),
            ['Tax (TPS+TVQ)', `$${Number(data.tax).toFixed(2)}`],
          ].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 5 }}>
              <span style={{ color: '#6B7280' }}>{l}</span>
              <span style={{ color: l === 'Discount' ? '#16A34A' : '#374151' }}>{v}</span>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 800, paddingTop: 8, borderTop: '1px solid #E5E7EB', marginTop: 4 }}>
            <span style={{ color: '#111827' }}>Total</span>
            <span style={{ color: '#8B1A1A' }}>${Number(data.total).toFixed(2)}</span>
          </div>
        </div>
      </div>

      {data.notes && (
        <div style={{ background: 'rgba(212,160,23,0.08)', border: '1px solid rgba(212,160,23,0.2)', borderRadius: 10, padding: '10px 14px', fontSize: 13, color: '#92600A' }}>
          📝 <strong>Order Notes:</strong> {data.notes}
        </div>
      )}
    </div>
  );
}

function OrderCard({ order, onAdvance }: { order: any; onAdvance: (id: string, status: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  const st = STATUS_STYLE[order.status] || STATUS_STYLE.pending;
  const canAdvance = ORDER_STATUS_FLOW.indexOf(order.status) < ORDER_STATUS_FLOW.length - 1 && order.status !== 'cancelled';

  return (
    <div style={{ border: '1.5px solid #E5E7EB', borderRadius: 14, overflow: 'hidden', background: 'white' }}>
      <div style={{ padding: '14px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <div>
            <div style={{ fontWeight: 800, color: '#111827', fontSize: 15 }}>{order.order_number}</div>
            <div style={{ fontSize: 13, color: '#6B7280', marginTop: 2 }}>{order.customer_name}</div>
            <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 1 }}>
              {order.created_at ? new Date(order.created_at).toLocaleString('en-CA', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 800, color: '#8B1A1A', fontSize: 18 }}>${Number(order.total).toFixed(2)}</div>
            <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>
              {order.type === 'delivery' ? '🚗' : '🏠'} {order.type} · {order.payment_method === 'cash' ? '💵 Cash' : '💳 Card'}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: st.bg, color: st.color, fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 100 }}>
            {STATUS_ICONS[order.status]} {STATUS_LABELS[order.status]}
          </span>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            {canAdvance && (
              <button onClick={() => onAdvance(order.id, order.status)}
                style={{ background: '#8B1A1A', color: 'white', border: 'none', padding: '7px 14px', borderRadius: 9, cursor: 'pointer', fontSize: 12, fontWeight: 700 }}>
                → {STATUS_LABELS[ORDER_STATUS_FLOW[ORDER_STATUS_FLOW.indexOf(order.status) + 1]]}
              </button>
            )}
            {['pending', 'confirmed'].includes(order.status) && (
              <button onClick={() => onAdvance(order.id, 'cancel')}
                style={{ background: 'rgba(239,68,68,0.1)', color: '#DC2626', border: '1.5px solid #DC2626', padding: '7px 14px', borderRadius: 9, cursor: 'pointer', fontSize: 12, fontWeight: 700 }}>
                ✕ Cancel
              </button>
            )}
            <button onClick={() => setExpanded(!expanded)}
              style={{ display: 'flex', alignItems: 'center', gap: 5, background: expanded ? '#F3F4F6' : 'white', color: '#374151', border: '1.5px solid #E5E7EB', padding: '7px 14px', borderRadius: 9, cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>
              {expanded ? <><ChevronUp size={14}/> Hide Details</> : <><ChevronDown size={14}/> View Order</>}
            </button>
          </div>
        </div>
      </div>
      {expanded && <OrderDetail orderId={order.id} />}
    </div>
  );
}

export default function AdminPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'dashboard'|'orders'|'menu'|'coupons'>('orders');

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

  const prevOrderIdsRef = useRef<Set<string>>(new Set<string>());
  const [newOrderAlert, setNewOrderAlert] = useState(false);
const [hideCompleted, setHideCompleted] = useState(true);

  const { data: ordersData, refetch: refetchOrders } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: async () => { const r = await adminApi.getOrders({ limit: 100 }); return r.data.data.orders; },
    refetchInterval: 10000,
    enabled: user?.role === 'admin',
  });

  useEffect(() => {
    if (!ordersData) return;
    const currentIds = new Set<string>(ordersData.map((o: any) => String(o.id)));
    if (prevOrderIdsRef.current.size > 0) {
      const newOrders = ordersData.filter((o: any) => !prevOrderIdsRef.current.has(String(o.id)) && o.status === 'pending');
      if (newOrders.length > 0) {
        playNotificationSound();
        setNewOrderAlert(true);
        setTimeout(() => setNewOrderAlert(false), 5000);
        if (Notification.permission === 'granted') {
          newOrders.forEach((o: any) => {
            new Notification('🍕 New Order!', {
              body: `${o.order_number} — $${Number(o.total).toFixed(2)} (${o.type})`,
              icon: '/images/mambo5-logo.png',
            });
          });
        }
        toast.success(`🍕 New order received!`, { duration: 5000 });
      }
    }
    prevOrderIdsRef.current = currentIds;
  }, [ordersData]);

  useEffect(() => {
    if (user?.role === 'admin' && 'Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, [user]);

  const advanceStatus = async (orderId: string, currentStatus: string) => {
    if (currentStatus === 'cancel') {
      if (!confirm('Are you sure you want to cancel this order?')) return;
      try {
        await adminApi.updateOrder(orderId, 'cancelled');
        toast.success('Order cancelled');
        refetchOrders();
      } catch { toast.error('Failed to cancel order'); }
      return;
    }
    const idx = ORDER_STATUS_FLOW.indexOf(currentStatus);
    if (idx >= ORDER_STATUS_FLOW.length - 1) return;
    const next = ORDER_STATUS_FLOW[idx + 1];
    try {
      await adminApi.updateOrder(orderId, next);
      toast.success(`✅ Updated to: ${STATUS_LABELS[next]}`);
      refetchOrders();
    } catch { toast.error('Failed to update order'); }
  };

  const statCards = [
    { label: "Today's Revenue",  value: `$${Number(stats?.todayRevenue || 0).toFixed(2)}`, icon: <DollarSign size={20}/>, color: '#16A34A' },
    { label: 'Pending Orders',   value: stats?.pendingOrders || 0,                          icon: <Clock size={20}/>,       color: '#D97706', urgent: (stats?.pendingOrders || 0) > 0 },
    { label: "Today's Orders",   value: stats?.todayOrders || 0,                            icon: <ShoppingBag size={20}/>, color: '#2563EB' },
    { label: 'Total Users',      value: stats?.totalUsers || 0,                             icon: <Users size={20}/>,       color: '#7C3AED' },
  ];

  if (!isAuthenticated || !user || user.role !== 'admin') return null;

  return (
    <>
      <Navbar />
      <div style={{ minHeight: '100vh', background: '#F3F4F6' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: 'clamp(16px,4vw,28px) clamp(12px,4vw,20px)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 22, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h1 style={{ fontSize: 'clamp(18px,4vw,24px)', fontWeight: 800, color: '#111827' }}>🍕 Admin Dashboard</h1>
              <p style={{ color: '#6B7280', fontSize: 13, marginTop: 2 }}>Pizza Mambo #5 — Management Console</p>
            </div>
            <div style={{ display: 'flex', gap: 3, background: 'white', borderRadius: 12, padding: 3, boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
              {(['dashboard','orders','menu','coupons'] as const).map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  style={{ padding: '8px 16px', borderRadius: 9, border: 'none', background: activeTab === tab ? '#8B1A1A' : 'transparent', color: activeTab === tab ? 'white' : '#6B7280', fontWeight: 600, cursor: 'pointer', fontSize: 13, textTransform: 'capitalize', transition: 'all 0.2s' }}>
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'dashboard' && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 14, marginBottom: 22 }}>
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
              <div style={{ background: 'white', borderRadius: 14, padding: 18 }}>
                <h3 style={{ fontWeight: 700, fontSize: 14, marginBottom: 12, color: '#111827' }}>Quick Actions</h3>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button onClick={() => setActiveTab('orders')} style={{ background: '#8B1A1A', color: 'white', border: 'none', padding: '10px 18px', borderRadius: 10, cursor: 'pointer', fontWeight: 600, fontSize: 14 }}>📋 Manage Orders</button>
                  <button onClick={() => setActiveTab('coupons')} style={{ background: '#D4A017', color: '#1A0A00', border: 'none', padding: '10px 18px', borderRadius: 10, cursor: 'pointer', fontWeight: 600, fontSize: 14 }}>🏷️ Manage Coupons</button>
                </div>
              </div>
            </>
          )}

          {activeTab === 'orders' && (
            <div>
              {newOrderAlert && (
                <div style={{ background: 'linear-gradient(135deg, #16A34A, #15803D)', color: 'white', padding: '14px 18px', borderRadius: 12, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 14 }}>
                  <span style={{ fontSize: 20 }}>🍕</span> New order just came in!
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
  <h2 style={{ fontWeight: 700, color: '#111827', fontSize: 16 }}>
    Order Management
    {ordersData?.length ? <span style={{ marginLeft: 8, background: '#8B1A1A', color: 'white', fontSize: 11, fontWeight: 700, padding: '2px 9px', borderRadius: 100 }}>{ordersData.filter((o: any) => !['delivered','cancelled'].includes(o.status)).length}</span> : null}
  </h2>
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
    <span style={{ fontSize: 12, color: '#9CA3AF' }}>Auto-refreshes every 10s</span>
    <button
      onClick={() => setHideCompleted(prev => !prev)}
      style={{ background: hideCompleted ? '#8B1A1A' : '#F3F4F6', color: hideCompleted ? 'white' : '#374151', border: 'none', padding: '7px 14px', borderRadius: 9, cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>
      {hideCompleted ? '👁 Show All' : '✓ Hide Completed'}
    </button>
  </div>
</div>
              {!ordersData?.length ? (
                <div style={{ background: 'white', borderRadius: 14, padding: '48px 20px', textAlign: 'center', color: '#9CA3AF', fontSize: 14 }}>
                  <Package size={40} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
                  No orders yet
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {ordersData.filter((o: any) => hideCompleted ? !['delivered','cancelled'].includes(o.status) : true).map((order: any) => (
                    <OrderCard key={order.id} order={order} onAdvance={advanceStatus} />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'menu' && <MenuPanel />}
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
  const [form, setForm] = useState({ code:'', description:'', discount_type:'percentage', discount_value:'', min_order_amount:'', max_uses:'' });
  const [creating, setCreating] = useState(false);
  const f = (k: string) => (e: any) => setForm(p => ({ ...p, [k]: e.target.value }));
  const inp: React.CSSProperties = { width:'100%', padding:'10px 12px', border:'2px solid #E5E7EB', borderRadius:10, fontSize:13, outline:'none', fontFamily:'inherit', boxSizing:'border-box' as const };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      await adminApi.createCoupon({ ...form, discount_value: parseFloat(form.discount_value), min_order_amount: parseFloat(form.min_order_amount||'0'), max_uses: parseInt(form.max_uses||'0')||null });
      toast.success('Coupon created!');
      setForm({ code:'', description:'', discount_type:'percentage', discount_value:'', min_order_amount:'', max_uses:'' });
      refetch();
    } catch (err: any) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setCreating(false); }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18 }}>
      <div style={{ background: 'white', borderRadius: 14, padding: 20 }}>
        <h3 style={{ fontWeight: 700, color: '#111827', marginBottom: 16, fontSize: 15 }}>Create Coupon</h3>
        <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          {[{k:'code',l:'Code',p:'SUMMER20'},{k:'description',l:'Description',p:'Summer promo'}].map(field => (
            <div key={field.k}>
              <label style={{ display:'block', fontWeight:600, fontSize:12, color:'#374151', marginBottom:4 }}>{field.l}</label>
              <input value={(form as any)[field.k]} onChange={f(field.k)} placeholder={field.p} required={field.k==='code'} style={{ ...inp, textTransform: field.k==='code' ? 'uppercase' : 'none' }} />
            </div>
          ))}
          <div>
            <label style={{ display:'block', fontWeight:600, fontSize:12, color:'#374151', marginBottom:4 }}>Type</label>
            <select value={form.discount_type} onChange={f('discount_type')} style={inp}>
              <option value="percentage">Percentage (%)</option>
              <option value="fixed">Fixed ($)</option>
            </select>
          </div>
          {[{k:'discount_value',l:'Value',p:'10'},{k:'min_order_amount',l:'Min Order ($)',p:'20'},{k:'max_uses',l:'Max Uses',p:'100'}].map(field => (
            <div key={field.k}>
              <label style={{ display:'block', fontWeight:600, fontSize:12, color:'#374151', marginBottom:4 }}>{field.l}</label>
              <input type="number" value={(form as any)[field.k]} onChange={f(field.k)} placeholder={field.p} required={field.k==='discount_value'} min="0" step="0.01" style={inp} />
            </div>
          ))}
          <button type="submit" disabled={creating} style={{ background:'#8B1A1A', color:'white', border:'none', padding:'11px', borderRadius:10, fontWeight:700, cursor:'pointer', fontSize:14 }}>
            {creating ? 'Creating...' : 'Create Coupon'}
          </button>
        </form>
      </div>
      <div style={{ background:'white', borderRadius:14, padding:20 }}>
        <h3 style={{ fontWeight:700, color:'#111827', marginBottom:14, fontSize:15 }}>Existing Coupons</h3>
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {(coupons||[]).map((c: any) => (
            <div key={c.id} style={{ border:'2px solid #F3F4F6', borderRadius:12, padding:'13px 14px', display:'flex', justifyContent:'space-between', alignItems:'center', gap:10, flexWrap:'wrap' }}>
              <div>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <span style={{ fontWeight:800, color:'#8B1A1A', fontFamily:'monospace', fontSize:14 }}>{c.code}</span>
                  <span style={{ background: c.is_active?'rgba(22,163,74,0.1)':'rgba(239,68,68,0.1)', color: c.is_active?'#15803D':'#DC2626', fontSize:10, fontWeight:700, padding:'2px 8px', borderRadius:100 }}>{c.is_active?'Active':'Paused'}</span>
                </div>
                <div style={{ fontSize:12, color:'#6B7280', marginTop:2 }}>{c.discount_type==='percentage'?`${c.discount_value}% off`:`$${c.discount_value} off`} · {c.used_count}/{c.max_uses||'∞'} used</div>
              </div>
              <button onClick={async () => { await adminApi.updateCoupon(c.id, { is_active: !c.is_active }); refetch(); }}
                style={{ background: c.is_active?'rgba(239,68,68,0.08)':'rgba(22,163,74,0.08)', color: c.is_active?'#DC2626':'#15803D', border:'none', padding:'7px 12px', borderRadius:8, cursor:'pointer', fontSize:12, fontWeight:600 }}>
                {c.is_active?'Pause':'Enable'}
              </button>
            </div>
          ))}
          {!coupons?.length && <p style={{ color:'#9CA3AF', fontSize:13, textAlign:'center', padding:'20px 0' }}>No coupons yet</p>}
        </div>
      </div>
    </div>
  );
}

function MenuPanel() {
  const { data: categories } = useQuery({
    queryKey: ['admin-categories'],
    queryFn: async () => { const r = await menuApi.getCategories(); return r.data.data.categories; },
  });
  const { data: menuItems, refetch } = useQuery({
    queryKey: ['admin-menu-items'],
    queryFn: async () => { const r = await menuApi.getItems(); return r.data.data.items; },
  });

  const [form, setForm] = useState({
    name: '', description: '', category_id: '',
    base_price: '', image_url: '', is_available: true, is_featured: false,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const inp: React.CSSProperties = {
    width: '100%', padding: '10px 12px', border: '2px solid #E5E7EB',
    borderRadius: 10, fontSize: 13, outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box',
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      let image_url = form.image_url;
      if (imageFile) {
        setUploading(true);
        const res = await menuApi.uploadImage(imageFile);
        image_url = res.data.data.url;
        setUploading(false);
      }
      const payload = { ...form, image_url, base_price: parseFloat(form.base_price) };
      if (editingId) {
        await menuApi.updateItem(editingId, payload);
        toast.success('Item updated!');
      } else {
        await menuApi.createItem(payload);
        toast.success('Item created!');
      }
      setForm({ name: '', description: '', category_id: '', base_price: '', image_url: '', is_available: true, is_featured: false });
      setImageFile(null);
      setImagePreview('');
      setEditingId(null);
      refetch();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to save item');
    } finally {
      setSaving(false);
      setUploading(false);
    }
  };

  const handleEdit = (item: any) => {
    setEditingId(item.id);
    setForm({
      name: item.name, description: item.description || '',
      category_id: item.category_id, base_price: item.base_price,
      image_url: item.image_url || '', is_available: item.is_available, is_featured: item.is_featured,
    });
    setImagePreview(item.image_url || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Remove this item from the menu?')) return;
    await menuApi.deleteItem(id);
    toast.success('Item removed');
    refetch();
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18 }}>
      <div style={{ background: 'white', borderRadius: 14, padding: 20 }}>
        <h3 style={{ fontWeight: 700, color: '#111827', marginBottom: 16, fontSize: 15 }}>
          {editingId ? '✏️ Edit Item' : '➕ Add Menu Item'}
        </h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: 12, color: '#374151', marginBottom: 4 }}>Name</label>
            <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Margherita Pizza" required style={inp} />
          </div>
          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: 12, color: '#374151', marginBottom: 4 }}>Description</label>
            <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} placeholder="Delicious pizza with..." rows={3}
              style={{ ...inp, resize: 'vertical' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: 12, color: '#374151', marginBottom: 4 }}>Category</label>
            <select value={form.category_id} onChange={e => setForm(p => ({ ...p, category_id: e.target.value }))} required style={inp}>
              <option value="">Select category...</option>
              {(categories || []).map((c: any) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: 12, color: '#374151', marginBottom: 4 }}>Base Price ($)</label>
            <input type="number" value={form.base_price} onChange={e => setForm(p => ({ ...p, base_price: e.target.value }))} placeholder="12.99" required min="0" step="0.01" style={inp} />
          </div>
          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: 12, color: '#374151', marginBottom: 4 }}>Item Image</label>
            <input type="file" accept="image/*" onChange={handleImageChange}
              style={{ ...inp, padding: '8px', cursor: 'pointer' }} />
            {imagePreview && (
              <div style={{ marginTop: 8, position: 'relative', display: 'inline-block' }}>
                <img src={imagePreview} alt="Preview" style={{ width: '100%', maxHeight: 160, objectFit: 'cover', borderRadius: 8, border: '2px solid #E5E7EB' }} />
                <button type="button" onClick={() => { setImagePreview(''); setImageFile(null); setForm(p => ({ ...p, image_url: '' })); }}
                  style={{ position: 'absolute', top: 6, right: 6, background: '#DC2626', color: 'white', border: 'none', borderRadius: '50%', width: 24, height: 24, cursor: 'pointer', fontSize: 14, fontWeight: 700 }}>×</button>
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: 16 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, cursor: 'pointer' }}>
              <input type="checkbox" checked={form.is_available} onChange={e => setForm(p => ({ ...p, is_available: e.target.checked }))} />
              Available
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, cursor: 'pointer' }}>
              <input type="checkbox" checked={form.is_featured} onChange={e => setForm(p => ({ ...p, is_featured: e.target.checked }))} />
              Featured
            </label>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="submit" disabled={saving || uploading}
              style={{ flex: 1, background: '#8B1A1A', color: 'white', border: 'none', padding: 11, borderRadius: 10, fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>
              {uploading ? 'Uploading image...' : saving ? 'Saving...' : editingId ? 'Update Item' : 'Create Item'}
            </button>
            {editingId && (
              <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', description: '', category_id: '', base_price: '', image_url: '', is_available: true, is_featured: false }); setImagePreview(''); setImageFile(null); }}
                style={{ background: '#F3F4F6', color: '#374151', border: 'none', padding: '11px 14px', borderRadius: 10, fontWeight: 600, cursor: 'pointer', fontSize: 13 }}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div style={{ background: 'white', borderRadius: 14, padding: 20 }}>
        <h3 style={{ fontWeight: 700, color: '#111827', marginBottom: 14, fontSize: 15 }}>
          Menu Items <span style={{ color: '#9CA3AF', fontWeight: 400 }}>({menuItems?.length || 0})</span>
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 600, overflowY: 'auto' }}>
          {(menuItems || []).map((item: any) => (
            <div key={item.id} style={{ border: '2px solid #F3F4F6', borderRadius: 12, padding: '12px 14px', display: 'flex', gap: 12, alignItems: 'center' }}>
              {item.image_url
                ? <img src={item.image_url} alt={item.name} style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }} />
                : <div style={{ width: 56, height: 56, background: '#F3F4F6', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>🍕</div>
              }
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, color: '#111827', fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</div>
                <div style={{ fontSize: 12, color: '#8B1A1A', fontWeight: 600 }}>${Number(item.base_price).toFixed(2)}</div>
                <div style={{ fontSize: 11, color: item.is_available ? '#16A34A' : '#DC2626', marginTop: 2 }}>
                  {item.is_available ? '● Available' : '● Unavailable'}{item.is_featured ? ' · ⭐ Featured' : ''}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 }}>
                <button onClick={() => handleEdit(item)}
                  style={{ background: '#EFF6FF', color: '#1D4ED8', border: 'none', padding: '5px 10px', borderRadius: 7, cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>Edit</button>
                <button onClick={() => handleDelete(item.id)}
                  style={{ background: '#FEF2F2', color: '#DC2626', border: 'none', padding: '5px 10px', borderRadius: 7, cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>Remove</button>
              </div>
            </div>
          ))}
          {!menuItems?.length && <p style={{ color: '#9CA3AF', fontSize: 13, textAlign: 'center', padding: '20px 0' }}>No menu items yet</p>}
        </div>
      </div>
    </div>
  );
}