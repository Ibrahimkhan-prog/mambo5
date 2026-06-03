'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useCartStore } from '@/store/cartStore';
import { couponApi } from '@/lib/api';
import toast from 'react-hot-toast';

const TAX_RATE = 0.14975;
const DELIVERY_FEE = 3.99;
const FREE_DELIVERY_MIN = 40;

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, subtotal } = useCartStore();
  const [couponCode, setCouponCode] = useState('');
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');

  const sub = subtotal();
  const deliveryFee = orderType === 'delivery' && sub < FREE_DELIVERY_MIN ? DELIVERY_FEE : 0;
  const discount = couponDiscount;
  const taxable = sub + deliveryFee - discount;
  const tax = taxable * TAX_RATE;
  const total = taxable + tax;

  const applyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    try {
      const res = await couponApi.validate(couponCode.trim(), sub);
      setCouponDiscount(parseFloat(res.data.data.discount));
      setCouponApplied(couponCode.toUpperCase());
      toast.success(`Coupon applied! You saved $${res.data.data.discount} 🎉`);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Invalid coupon code');
    } finally { setCouponLoading(false); }
  };

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <main style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FFF8F0', padding: 20 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 72, marginBottom: 16 }}>🛒</div>
            <h2 style={{ fontSize: 26, fontWeight: 800, color: '#1A0A00', marginBottom: 10 }}>Your cart is empty</h2>
            <p style={{ color: '#6B7280', marginBottom: 24, fontSize: 15 }}>Add some delicious items from our menu!</p>
            <Link href="/menu" style={{ background: '#8B1A1A', color: 'white', padding: '13px 28px', borderRadius: 12, fontWeight: 700, textDecoration: 'none', fontSize: 15 }}>
              Browse Menu
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main style={{ background: '#FFF8F0', minHeight: '80vh', padding: 'clamp(20px,5vw,40px) 0' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 10 }}>
            <h1 style={{ fontSize: 'clamp(20px,5vw,28px)', fontWeight: 800, color: '#1A0A00' }}>Your Order</h1>
            <button onClick={clearCart} style={{ color: '#9CA3AF', background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', gap: 5 }}>
              <Trash2 size={14} /> Clear cart
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, alignItems: 'start' }}>

            {/* Cart items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* Order type */}
              <div style={{ background: 'white', borderRadius: 16, padding: 16 }}>
                <div style={{ fontWeight: 700, color: '#1A0A00', marginBottom: 12, fontSize: 15 }}>Order Type</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {(['delivery', 'pickup'] as const).map(t => (
                    <button key={t} onClick={() => setOrderType(t)}
                      style={{ flex: 1, padding: '11px 14px', borderRadius: 12, border: `2px solid ${orderType === t ? '#8B1A1A' : '#E5E7EB'}`, background: orderType === t ? '#8B1A1A' : 'white', color: orderType === t ? 'white' : '#374151', fontWeight: 600, cursor: 'pointer', fontSize: 13 }}>
                      {t === 'delivery' ? '🚗 Delivery' : '🏪 Pickup'}
                    </button>
                  ))}
                </div>
                {orderType === 'delivery' && sub < FREE_DELIVERY_MIN && (
                  <div style={{ marginTop: 10, padding: '8px 12px', background: 'rgba(212,160,23,0.1)', borderRadius: 8, fontSize: 12, color: '#92600A' }}>
                    Add <strong>${(FREE_DELIVERY_MIN - sub).toFixed(2)}</strong> more for free delivery!
                  </div>
                )}
              </div>

              {/* Items */}
              {items.map(item => (
                <div key={item.cartId} style={{ background: 'white', borderRadius: 16, padding: 16, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{ width: 52, height: 52, background: '#FFF8F0', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, flexShrink: 0 }}>
                    🍽️
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, color: '#1A0A00', fontSize: 14, marginBottom: 2 }}>{item.name}</div>
                    {item.variant_name && <div style={{ fontSize: 12, color: '#9CA3AF' }}>Size: {item.variant_name}</div>}
                    {item.selected_addons?.length > 0 && (
                      <div style={{ fontSize: 11, color: '#6B7280' }}>+ {item.selected_addons.map(a => a.name).join(', ')}</div>
                    )}
                    <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid #E5E7EB', borderRadius: 10, overflow: 'hidden' }}>
                        <button onClick={() => updateQuantity(item.cartId, item.quantity - 1)} style={{ width: 32, height: 32, border: 'none', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Minus size={13} />
                        </button>
                        <span style={{ width: 28, textAlign: 'center', fontWeight: 700, fontSize: 14 }}>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.cartId, item.quantity + 1)} style={{ width: 32, height: 32, border: 'none', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Plus size={13} />
                        </button>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ fontWeight: 800, color: '#8B1A1A', fontSize: 15 }}>${(item.unit_price * item.quantity).toFixed(2)}</span>
                        <button onClick={() => removeItem(item.cartId)} style={{ color: '#DC2626', background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <Link href="/menu" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, color: '#8B1A1A', textDecoration: 'none', fontWeight: 600, fontSize: 14, padding: '8px 0' }}>
                <ShoppingBag size={15} /> Add more items
              </Link>
            </div>

            {/* Order summary */}
            <div style={{ background: 'white', borderRadius: 18, padding: 22 }}>
              <h3 style={{ fontWeight: 800, color: '#1A0A00', fontSize: 17, marginBottom: 20 }}>Order Summary</h3>

              {/* Coupon */}
              {!couponApplied ? (
                <div style={{ marginBottom: 18 }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                      <Tag size={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
                      <input value={couponCode} onChange={e => setCouponCode(e.target.value.toUpperCase())}
                        onKeyDown={e => e.key === 'Enter' && applyCoupon()}
                        placeholder="Coupon code"
                        style={{ width: '100%', padding: '10px 12px 10px 32px', border: '2px solid #E5E7EB', borderRadius: 10, fontSize: 13, outline: 'none', boxSizing: 'border-box' }} />
                    </div>
                    <button onClick={applyCoupon} disabled={couponLoading}
                      style={{ padding: '10px 14px', background: '#8B1A1A', color: 'white', border: 'none', borderRadius: 10, fontWeight: 600, cursor: 'pointer', fontSize: 13, opacity: couponLoading ? 0.7 : 1, flexShrink: 0 }}>
                      Apply
                    </button>
                  </div>
                  <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 5 }}>Try: ONLINE10 · WELCOME · MAMBO5</div>
                </div>
              ) : (
                <div style={{ marginBottom: 18, padding: '10px 14px', background: 'rgba(22,163,74,0.08)', border: '1px solid rgba(22,163,74,0.2)', borderRadius: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#16A34A', fontWeight: 600, fontSize: 13 }}>✓ {couponApplied} applied</span>
                  <button onClick={() => { setCouponApplied(''); setCouponDiscount(0); setCouponCode(''); }} style={{ color: '#9CA3AF', background: 'none', border: 'none', cursor: 'pointer', fontSize: 12 }}>Remove</button>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingBottom: 14, borderBottom: '2px solid #F3F4F6', marginBottom: 14 }}>
                {[
                  ['Subtotal', `$${sub.toFixed(2)}`],
                  [orderType === 'delivery' ? `Delivery${sub >= FREE_DELIVERY_MIN ? ' (FREE)' : ''}` : 'Pickup', deliveryFee > 0 ? `$${deliveryFee.toFixed(2)}` : 'FREE'],
                  ...(couponDiscount > 0 ? [['Discount', `-$${couponDiscount.toFixed(2)}`]] : []),
                  ['Tax (TPS+TVQ)', `$${tax.toFixed(2)}`],
                ].map(([label, val]) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                    <span style={{ color: '#6B7280' }}>{label}</span>
                    <span style={{ fontWeight: 500, color: label === 'Discount' ? '#16A34A' : '#1A0A00' }}>{val}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                <span style={{ fontWeight: 800, fontSize: 17, color: '#1A0A00' }}>Total</span>
                <span style={{ fontWeight: 800, fontSize: 20, color: '#8B1A1A' }}>${total.toFixed(2)}</span>
              </div>

              <Link href={`/checkout?type=${orderType}&discount=${couponDiscount}&coupon=${couponApplied}`}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, background: '#8B1A1A', color: 'white', padding: '15px', borderRadius: 14, fontWeight: 700, fontSize: 16, textDecoration: 'none', boxShadow: '0 6px 20px rgba(139,26,26,0.3)' }}>
                Checkout <ArrowRight size={18} />
              </Link>
              {/* <div style={{ textAlign: 'center', marginTop: 10, fontSize: 12, color: '#9CA3AF' }}>🔒 Secure payment via Stripe</div> */}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
