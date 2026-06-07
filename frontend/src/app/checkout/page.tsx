'use client';
import { useState, Suspense, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Truck, Store, Banknote, ChevronRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { orderApi } from '@/lib/api';
import toast from 'react-hot-toast';

const TAX_RATE = 0.14975;
const DELIVERY_FEE = 0;
const FREE_DELIVERY_MIN = 0;

function CheckoutForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { items, subtotal, clearCart } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated || !user) {
      router.push(`/auth/login?redirect=/checkout?${searchParams.toString()}`);
    }
  }, [isAuthenticated, user]);

  if (!isAuthenticated || !user) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>🔒</div>
        <p style={{ color: '#6B7280' }}>Redirecting to login...</p>
      </div>
    </div>
  );

  const orderType = (searchParams.get('type') as 'delivery' | 'pickup') || 'delivery';
  const couponCode = searchParams.get('coupon') || '';
  const couponDiscount = parseFloat(searchParams.get('discount') || '0');

  const sub = subtotal();
  const deliveryFee = orderType === 'delivery' && sub < FREE_DELIVERY_MIN ? DELIVERY_FEE : 0;
  const tax = (sub + deliveryFee - couponDiscount) * TAX_RATE;
  const total = sub + deliveryFee - couponDiscount + tax;

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({ customer_name: '', customer_email: '', customer_phone: '' });
  const [form, setForm] = useState({
    customer_name: user?.name || '',
    customer_email: user?.email || '',
    customer_phone: user?.phone || '',
    street: '', apartment: '', city: 'Montréal', province: 'QC', postal_code: '',
    instructions: '', notes: '',
  });

  const handleField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [k]: e.target.value }));
    if (k in errors) setErrors(er => ({ ...er, [k]: '' }));
  };

  const validateEmail = (v: string) => {
    if (!v) return '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Please enter a valid email address';
    return '';
  };

  const validateStep1 = () => {
    const newErrors = {
  customer_name: !form.customer_name.trim() ? 'Full name is required' : '',
  customer_email: form.customer_email ? validateEmail(form.customer_email) : '',
  customer_phone: !form.customer_phone.trim() ? 'Phone number is required' : '',
};
    setErrors(newErrors);
    if (newErrors.customer_name || newErrors.customer_phone) return false;
    if (orderType === 'delivery' && (!form.street || !form.postal_code)) {
      toast.error('Please enter your delivery address'); return false;
    }
    return true;
  };

  const handleCashOrder = async () => {
    setLoading(true);
    try {
      const res = await orderApi.create({
        items: items.map(i => ({
          menu_item_id: i.menu_item_id,
          variant_id: i.variant_id,
          quantity: i.quantity,
          selected_addons: i.selected_addons,
          special_instructions: i.special_instructions,
        })),
        type: orderType,
        payment_method: 'cash',
        customer_name: form.customer_name,
        customer_email: form.customer_email || undefined,
        customer_phone: form.customer_phone,
        notes: form.notes,
        coupon_code: couponCode || undefined,
        delivery_address: orderType === 'delivery' ? {
          street: form.street, apartment: form.apartment,
          city: form.city, province: form.province,
          postal_code: form.postal_code, instructions: form.instructions,
        } : undefined,
      });
      clearCart();
      toast.success('Order placed! Pay with cash on ' + (orderType === 'delivery' ? 'delivery' : 'pickup') + ' 💵');
      router.push(`/track/${res.data.data.order.order_number}`);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally { setLoading(false); }
  };

  const getInp = (hasError: boolean): React.CSSProperties => ({
    width: '100%', padding: '12px 14px', borderRadius: 12, fontSize: 14,
    outline: 'none', fontFamily: 'inherit',
    border: `2px solid ${hasError ? '#DC2626' : '#E5E7EB'}`,
    background: hasError ? '#FEF2F2' : 'white',
  });

  const fcs = (e: any) => { if (!e.target.style.borderColor.includes('DC2626')) e.target.style.borderColor = '#8B1A1A'; };
  const blr = (e: any) => { if (!e.target.style.borderColor.includes('DC2626')) e.target.style.borderColor = '#E5E7EB'; };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 style={{ fontSize: 28, fontWeight: 800, color: '#1A0A00', marginBottom: 24 }}>Checkout</h1>

      <div style={{ display: 'flex', gap: 0, marginBottom: 28, background: 'white', borderRadius: 14, overflow: 'hidden', border: '2px solid #E5E7EB' }}>
        {[{ n: 1, label: 'Your Details' }, { n: 2, label: 'Confirm Order' }].map((s, i) => (
          <div key={s.n} onClick={() => step > s.n && setStep(s.n)}
            style={{ flex: 1, padding: '14px 20px', background: step === s.n ? '#8B1A1A' : 'white', textAlign: 'center', cursor: step > s.n ? 'pointer' : 'default', borderRight: i === 0 ? '2px solid #E5E7EB' : 'none' }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: step === s.n ? 'white' : '#9CA3AF' }}>Step {s.n}</div>
            <div style={{ fontSize: 12, color: step === s.n ? 'rgba(255,255,255,0.8)' : '#6B7280' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20, alignItems: 'start' }} className="checkout-grid">
        <div>
          {step === 1 && (
            <div style={{ background: 'white', borderRadius: 20, padding: 28 }}>
              <h2 style={{ fontWeight: 700, color: '#1A0A00', fontSize: 18, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
                {orderType === 'delivery' ? <><Truck size={18} color="#8B1A1A" /> Delivery Details</> : <><Store size={18} color="#8B1A1A" /> Pickup Details</>}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

                {/* Full Name */}
                <div>
                  <label style={{ display: 'block', fontWeight: 600, fontSize: 13, color: '#374151', marginBottom: 6 }}>Full Name *</label>
                  <input type="text" placeholder="Jean Tremblay" value={form.customer_name}
                    onChange={handleField('customer_name')}
                    onBlur={() => setErrors(er => ({ ...er, customer_name: !form.customer_name.trim() ? 'Full name is required' : '' }))}
                    style={getInp(!!errors.customer_name)} onFocus={fcs} />
                  {errors.customer_name && <p style={{ color: '#DC2626', fontSize: 12, marginTop: 4 }}>⚠️ {errors.customer_name}</p>}
                </div>

                {/* Email (optional) */}
                <div>
                  <label style={{ display: 'block', fontWeight: 600, fontSize: 13, color: '#374151', marginBottom: 6 }}>Email <span style={{ color: '#9CA3AF', fontWeight: 400 }}>(optional)</span></label>
                  <input type="text" placeholder="you@example.com" value={form.customer_email}
                    onChange={handleField('customer_email')}
                    onBlur={() => setErrors(er => ({ ...er, customer_email: form.customer_email ? validateEmail(form.customer_email) : '' }))}
                    style={getInp(!!errors.customer_email)} onFocus={fcs} />
                  {errors.customer_email && <p style={{ color: '#DC2626', fontSize: 12, marginTop: 4 }}>⚠️ {errors.customer_email}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label style={{ display: 'block', fontWeight: 600, fontSize: 13, color: '#374151', marginBottom: 6 }}>Phone *</label>
                  <input type="tel" placeholder="514-xxx-xxxx" value={form.customer_phone}
                    onChange={handleField('customer_phone')}
                    onBlur={() => setErrors(er => ({ ...er, customer_phone: !form.customer_phone.trim() ? 'Phone number is required' : '' }))}
                    style={getInp(!!errors.customer_phone)} onFocus={fcs} />
                  {errors.customer_phone && <p style={{ color: '#DC2626', fontSize: 12, marginTop: 4 }}>⚠️ {errors.customer_phone}</p>}
                </div>

                {orderType === 'delivery' && (
                  <>
                    <div style={{ fontWeight: 700, color: '#1A0A00', fontSize: 15, paddingTop: 8, borderTop: '2px solid #F3F4F6' }}>Delivery Address</div>
                    {[
                      { k: 'street', l: 'Street Address *', p: '123 Rue St-Catherine' },
                      { k: 'apartment', l: 'Apt / Unit', p: 'Apt 2' },
                      { k: 'postal_code', l: 'Postal Code *', p: 'H1W 3C8' },
                      { k: 'instructions', l: 'Delivery Instructions', p: 'Leave at door, ring once' },
                    ].map(f => (
                      <div key={f.k}>
                        <label style={{ display: 'block', fontWeight: 600, fontSize: 13, color: '#374151', marginBottom: 6 }}>{f.l}</label>
                        <input type="text" placeholder={f.p} value={(form as any)[f.k]} onChange={handleField(f.k)}
                          style={getInp(false)} onFocus={fcs} onBlur={blr} />
                      </div>
                    ))}
                  </>
                )}
                <div>
                  <label style={{ display: 'block', fontWeight: 600, fontSize: 13, color: '#374151', marginBottom: 6 }}>Order Notes</label>
                  <textarea placeholder="Any special requests?" value={form.notes} onChange={handleField('notes')}
                    style={{ ...getInp(false), height: 80, resize: 'none' }} onFocus={fcs} onBlur={blr} />
                </div>
              </div>
              <button onClick={() => { if (validateStep1()) setStep(2); }}
                style={{ width: '100%', marginTop: 20, background: '#8B1A1A', color: 'white', border: 'none', padding: '14px', borderRadius: 12, fontWeight: 700, fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                Continue <ChevronRight size={18} />
              </button>
            </div>
          )}

          {step === 2 && (
            <div style={{ background: 'white', borderRadius: 20, padding: 28 }}>
              <h2 style={{ fontWeight: 700, color: '#1A0A00', fontSize: 18, marginBottom: 20 }}>Confirm Your Order</h2>
              <div style={{ padding: '16px 18px', background: 'rgba(22,163,74,0.06)', border: '2px solid rgba(22,163,74,0.2)', borderRadius: 14, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ fontSize: 32 }}>💵</div>
                <div>
                  <div style={{ fontWeight: 700, color: '#15803D', fontSize: 15 }}>Cash on {orderType === 'delivery' ? 'Delivery' : 'Pickup'}</div>
                  <div style={{ fontSize: 13, color: '#16A34A' }}>
                    {orderType === 'delivery'
                      ? `Please have $${total.toFixed(2)} CAD ready for the driver.`
                      : `Please bring $${total.toFixed(2)} CAD when picking up.`}
                  </div>
                </div>
              </div>
              <div style={{ background: '#FFF8F0', borderRadius: 12, padding: 16, marginBottom: 20 }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: '#374151', marginBottom: 10 }}>Order ({items.length} items)</div>
                {items.map(i => (
                  <div key={i.cartId} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                    <span style={{ color: '#6B7280' }}>{i.name} {i.variant_name ? `(${i.variant_name})` : ''} × {i.quantity}</span>
                    <span style={{ fontWeight: 600 }}>${(i.unit_price * i.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button onClick={() => setStep(1)}
                  style={{ flex: '0 0 auto', padding: '14px 20px', border: '2px solid #E5E7EB', borderRadius: 14, fontWeight: 600, cursor: 'pointer', background: 'white', color: '#374151', fontSize: 15 }}>
                  ← Back
                </button>
                <button onClick={handleCashOrder} disabled={loading}
                  style={{ flex: 1, background: loading ? '#9CA3AF' : '#16A34A', color: 'white', border: 'none', padding: '14px', borderRadius: 14, fontWeight: 700, fontSize: 16, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                  <Banknote size={18} />
                  {loading ? 'Placing Order...' : `Place Order — Pay $${total.toFixed(2)} Cash`}
                </button>
              </div>
            </div>
          )}
        </div>

        <div style={{ background: 'white', borderRadius: 20, padding: 'clamp(18px,5vw,24px)' }}>
          <h3 style={{ fontWeight: 700, color: '#1A0A00', marginBottom: 16, fontSize: 16 }}>Price Summary</h3>
          {[
            ['Subtotal', `$${sub.toFixed(2)}`],
            [orderType === 'delivery' ? 'Delivery' : 'Pickup', deliveryFee > 0 ? `$${deliveryFee.toFixed(2)}` : 'FREE'],
            ...(couponDiscount > 0 ? [['Discount', `-$${couponDiscount.toFixed(2)}`]] : []),
            ['Tax (TPS+TVQ 14.975%)', `$${tax.toFixed(2)}`],
          ].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14 }}>
              <span style={{ color: '#6B7280' }}>{l}</span>
              <span style={{ fontWeight: 500, color: l === 'Discount' ? '#16A34A' : '#1A0A00' }}>{v}</span>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 12, borderTop: '2px solid #F3F4F6', marginBottom: 16 }}>
            <span style={{ fontWeight: 800, fontSize: 16 }}>Total (CAD)</span>
            <span style={{ fontWeight: 800, fontSize: 20, color: '#8B1A1A' }}>${total.toFixed(2)}</span>
          </div>
          <div style={{ padding: '12px 14px', background: 'rgba(22,163,74,0.08)', borderRadius: 12, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 18 }}>💵</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13, color: '#15803D' }}>Cash on {orderType === 'delivery' ? 'Delivery' : 'Pickup'}</div>
              <div style={{ fontSize: 11, color: '#9CA3AF' }}>No payment needed now</div>
            </div>
          </div>
          <div style={{ padding: '12px', background: '#FFF8F0', borderRadius: 10, fontSize: 12, color: '#92400E', textAlign: 'center' }}>
            {orderType === 'delivery' ? '⏱️ Est. delivery: ~45 min' : '⏱️ Est. pickup: ~25 min'}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: '#FFF8F0', minHeight: '80vh' }}>
        <Suspense fallback={<div style={{ padding: 40, textAlign: 'center' }}>Loading checkout...</div>}>
          <CheckoutForm />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}