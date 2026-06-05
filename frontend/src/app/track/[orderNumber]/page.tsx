'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { CheckCircle, Clock, ChefHat, Package, Truck, Home, Phone } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { orderApi } from '@/lib/api';
import { Order, OrderStatus } from '@/types';

const STATUS_STEPS = [
  { status: 'pending'          as OrderStatus, label: 'Order Placed',    icon: <CheckCircle size={20} />, desc: 'We received your order' },
  { status: 'confirmed'        as OrderStatus, label: 'Confirmed',        icon: <CheckCircle size={20} />, desc: 'Kitchen confirmed your order' },
  { status: 'preparing'        as OrderStatus, label: 'Preparing',        icon: <ChefHat size={20} />,     desc: 'Kitchen is making your food' },
  { status: 'ready'            as OrderStatus, label: 'Ready',            icon: <Package size={20} />,     desc: 'Your order is ready' },
  { status: 'out_for_delivery' as OrderStatus, label: 'On the Way',       icon: <Truck size={20} />,       desc: 'Driver is heading to you' },
  { status: 'delivered'        as OrderStatus, label: 'Delivered!',       icon: <Home size={20} />,        desc: 'Enjoy your meal! 🎉' },
];

export default function TrackPage() {
  const params = useParams();
  const orderNumber = params.orderNumber as string;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    const fetchOrder = async () => {
      try {
        const res = await orderApi.trackOrder(orderNumber);
        setOrder(res.data.data.order);
      } catch {
        setError('Order not found');
      } finally { setLoading(false); }
    };
    fetchOrder();
    interval = setInterval(fetchOrder, 30000);
    return () => clearInterval(interval);
  }, [orderNumber]);

  if (loading) return (
    <>
      <Navbar />
      <main style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FFF8F0' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 14 }}>🍕</div>
          <p style={{ color: '#6B7280', fontSize: 15 }}>Loading your order...</p>
        </div>
      </main>
      <Footer />
    </>
  );

  if (error || !order) return (
    <>
      <Navbar />
      <main style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FFF8F0', padding: 20 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 56 }}>😕</div>
          <h2 style={{ fontWeight: 700, color: '#1A0A00', marginBottom: 8, fontSize: 20 }}>Order Not Found</h2>
          <p style={{ color: '#6B7280', marginBottom: 20, fontSize: 14 }}>Order #{orderNumber} could not be found.</p>
          <a href="tel:5143743833" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#8B1A1A', color: 'white', padding: '12px 22px', borderRadius: 12, textDecoration: 'none', fontWeight: 600 }}>
            <Phone size={15} /> Call Us
          </a>
        </div>
      </main>
      <Footer />
    </>
  );

  const statusIndex = STATUS_STEPS.findIndex(s => s.status === order.status);
  const isCancelled = order.status === 'cancelled';
  const isCash = (order as any).payment_method === 'cash';

  return (
    <>
      <Navbar />
      <main style={{ background: '#FFF8F0', minHeight: '80vh', padding: 'clamp(20px,5vw,48px) 16px' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>

          {/* Order header */}
          <div style={{ background: 'linear-gradient(135deg,#0a0000,#1a0000,#8B1A1A)', borderRadius: 20, padding: 'clamp(20px,5vw,28px)', marginBottom: 20, textAlign: 'center', color: 'white' }}>
            <div style={{ fontSize: 12, opacity: 0.65, marginBottom: 6, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Order Number</div>
            <div style={{ fontSize: 'clamp(18px,5vw,24px)', fontWeight: 800, letterSpacing: '0.04em', marginBottom: 14, color: '#D4A017' }}>{order.order_number}</div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 100, padding: '6px 14px', fontSize: 13 }}>
                <Clock size={13} />
                Est. {order.estimated_time} min • {order.type === 'delivery' ? '🚗 Delivery' : '🏪 Pickup'}
              </div>
              {isCash && (
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(22,163,74,0.25)', borderRadius: 100, padding: '6px 14px', fontSize: 13 }}>
                  💵 Pay ${Number(order.total).toFixed(2)} cash on {order.type === 'delivery' ? 'delivery' : 'pickup'}
                </div>
              )}
            </div>
          </div>

          {/* Status tracker */}
          <div style={{ background: 'white', borderRadius: 20, padding: 'clamp(18px,5vw,26px)', marginBottom: 16 }}>
            <h2 style={{ fontWeight: 700, color: '#1A0A00', marginBottom: 22, fontSize: 16 }}>Order Status</h2>
            {isCancelled ? (
              <div style={{ textAlign: 'center', padding: '20px 0', color: '#DC2626' }}>
                <div style={{ fontSize: 44 }}>❌</div>
                <div style={{ fontWeight: 700, fontSize: 17, marginTop: 10 }}>Order Cancelled</div>
                <a href="tel:5143743833" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 14, color: '#8B1A1A', fontWeight: 600, textDecoration: 'none', fontSize: 14 }}>
                  <Phone size={14} /> Call us for help
                </a>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {STATUS_STEPS
                  .filter(s => order.type === 'pickup' ? s.status !== 'out_for_delivery' : true)
                  .map((step, idx, arr) => {
                    const stepIdx = STATUS_STEPS.indexOf(step);
                    const done = stepIdx <= statusIndex;
                    const active = stepIdx === statusIndex;
                    return (
                      <div key={step.status} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <div style={{ width: 40, height: 40, borderRadius: '50%', background: active ? '#8B1A1A' : done ? '#16A34A' : '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: done || active ? 'white' : '#9CA3AF', flexShrink: 0, boxShadow: active ? '0 4px 14px rgba(139,26,26,0.35)' : 'none', transition: 'all 0.3s' }}>
                            {step.icon}
                          </div>
                          {idx < arr.length - 1 && (
                            <div style={{ width: 2, flex: 1, minHeight: 20, background: done ? '#16A34A' : '#E5E7EB', margin: '3px 0', transition: 'background 0.3s' }} />
                          )}
                        </div>
                        <div style={{ paddingTop: 8, paddingBottom: 18 }}>
                          <div style={{ fontWeight: 700, color: active ? '#8B1A1A' : done ? '#1A0A00' : '#9CA3AF', fontSize: 14 }}>{step.label}</div>
                          <div style={{ fontSize: 12, color: '#9CA3AF' }}>{step.desc}</div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>

          {/* Order items */}
          <div style={{ background: 'white', borderRadius: 20, padding: 'clamp(18px,5vw,24px)', marginBottom: 16 }}>
            <h3 style={{ fontWeight: 700, color: '#1A0A00', marginBottom: 14, fontSize: 15 }}>Items Ordered</h3>
            {order.items.map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid #F3F4F6', fontSize: 14 }}>
                <div>
                  <span style={{ fontWeight: 600 }}>{item.item_snapshot?.name || 'Item'}</span>
                  <span style={{ color: '#9CA3AF', marginLeft: 4 }}>× {item.quantity}</span>
                </div>
                <span style={{ fontWeight: 700, color: '#8B1A1A' }}>${Number(item.total_price).toFixed(2)}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 12, fontWeight: 800, fontSize: 16 }}>
              <span>Total</span>
              <span style={{ color: '#8B1A1A' }}>${Number(order.total).toFixed(2)}</span>
            </div>
          </div>

{/* Cancel order button - only for pending/confirmed */}
          {['pending', 'confirmed'].includes(order.status) && (
            <div style={{ background: 'white', borderRadius: 20, padding: 20, marginBottom: 16, textAlign: 'center' }}>
              <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 12 }}>Need to cancel your order?</p>
              <button
                onClick={async () => {
                  if (!confirm('Are you sure you want to cancel this order?')) return;
                  try {
                    await orderApi.cancelOrder(order.order_number);
                    setOrder(o => o ? { ...o, status: 'cancelled' } : o);
                    alert('Your order has been cancelled.');
                  } catch {
                    alert('Could not cancel. Please call us at 514-374-3833.');
                  }
                }}
                style={{ background: 'rgba(239,68,68,0.08)', color: '#DC2626', border: '1.5px solid #DC2626', padding: '10px 24px', borderRadius: 10, cursor: 'pointer', fontSize: 13, fontWeight: 700 }}>
                ✕ Cancel Order
              </button>
            </div>
          )}

          <div style={{ textAlign: 'center', color: '#9CA3AF', fontSize: 13 }}>
            Questions? Call{' '}
            <a href="tel:5143743833" style={{ color: '#8B1A1A', fontWeight: 600 }}>514-374-3833</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
