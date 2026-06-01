'use client';
import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { CheckCircle, CreditCard, Truck, Store, Lock, Banknote, ChevronRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { orderApi, paymentApi } from '@/lib/api';
import toast from 'react-hot-toast';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '');
const TAX_RATE = 0.14975;
const DELIVERY_FEE = 3.99;
const FREE_DELIVERY_MIN = 40;

function CheckoutForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const stripe = useStripe();
  const elements = useElements();
  const { items, subtotal, clearCart } = useCartStore();
  const { user } = useAuthStore();

  const orderType = (searchParams.get('type') as 'delivery' | 'pickup') || 'delivery';
  const couponCode = searchParams.get('coupon') || '';
  const couponDiscount = parseFloat(searchParams.get('discount') || '0');

  const sub = subtotal();
  const deliveryFee = orderType === 'delivery' && sub < FREE_DELIVERY_MIN ? DELIVERY_FEE : 0;
  const tax = (sub + deliveryFee - couponDiscount) * TAX_RATE;
  const total = sub + deliveryFee - couponDiscount + tax;

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card');
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    customer_name: user?.name || '',
    customer_email: user?.email || '',
    customer_phone: user?.phone || '',
    street: '', apartment: '', city: 'Montréal', province: 'QC', postal_code: '',
    instructions: '', notes: '',
  });

  const handleField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const validateStep1 = () => {
    if (!form.customer_name || !form.customer_email || !form.customer_phone) {
      toast.error('Please fill in your name, email and phone'); return false;
    }
    if (orderType === 'delivery' && (!form.street || !form.postal_code)) {
      toast.error('Please enter your delivery address'); return false;
    }
    return true;
  };

  // ── Place Cash Order ───────────────────────────────────────────────────────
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
        customer_email: form.customer_email,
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

  // ── Place Card Order ───────────────────────────────────────────────────────
  const handleCardOrder = async () => {
    if (!stripe || !elements) return;
    const card = elements.getElement(CardElement);
    if (!card) return;
    setLoading(true);
    try {
      const orderRes = await orderApi.create({
        items: items.map(i => ({
          menu_item_id: i.menu_item_id,
          variant_id: i.variant_id,
          quantity: i.quantity,
          selected_addons: i.selected_addons,
          special_instructions: i.special_instructions,
        })),
        type: orderType,
        payment_method: 'card',
        customer_name: form.customer_name,
        customer_email: form.customer_email,
        customer_phone: form.customer_phone,
        notes: form.notes,
        coupon_code: couponCode || undefined,
        delivery_address: orderType === 'delivery' ? {
          street: form.street, apartment: form.apartment,
          city: form.city, province: form.province,
          postal_code: form.postal_code, instructions: form.instructions,
        } : undefined,
      });

      const order = orderRes.data.data.order;
      const intentRes = await paymentApi.createIntent(order.id);
      const { client_secret } = intentRes.data.data;

      const result = await stripe.confirmCardPayment(client_secret, {
        payment_method: {
          card,
          billing_details: {
            name: form.customer_name,
            email: form.customer_email,
            phone: form.customer_phone,
          },
        },
      });

      if (result.error) { toast.error(result.error.message || 'Payment failed'); return; }

      clearCart();
      toast.success('Payment successful! Order confirmed 🎉');
      router.push(`/track/${order.order_number}`);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally { setLoading(false); }
  };

  const inp: React.CSSProperties = {
    width: '100%', padding: '12px 14px', border: '2px solid #E5E7EB',
    borderRadius: 12, fontSize: 14, outline: 'none', fontFamily: 'inherit', background: 'white',
  };
  const fcs = (e: any) => (e.target.style.borderColor = '#8B1A1A');
  const blr = (e: any) => (e.target.style.borderColor = '#E5E7EB');

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 style={{ fontSize: 28, fontWeight: 800, color: '#1A0A00', marginBottom: 24 }}>Checkout</h1>

      {/* Step indicators */}
      <div style={{ display: 'flex', gap: 0, marginBottom: 28, background: 'white', borderRadius: 14, overflow: 'hidden', border: '2px solid #E5E7EB' }}>
        {[{ n: 1, label: 'Your Details' }, { n: 2, label: 'Payment' }].map((s, i) => (
          <div key={s.n} onClick={() => step > s.n && setStep(s.n)}
            style={{ flex: 1, padding: '14px 20px', background: step === s.n ? '#8B1A1A' : 'white', textAlign: 'center', cursor: step > s.n ? 'pointer' : 'default', borderRight: i === 0 ? '2px solid #E5E7EB' : 'none' }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: step === s.n ? 'white' : '#9CA3AF' }}>Step {s.n}</div>
            <div style={{ fontSize: 12, color: step === s.n ? 'rgba(255,255,255,0.8)' : '#6B7280' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20, alignItems: 'start' }} className="checkout-grid">

        {/* ── Left: form ─────────────────────────────────────────────────────── */}
        <div>
          {/* STEP 1: Details */}
          {step === 1 && (
            <div style={{ background: 'white', borderRadius: 20, padding: 28 }}>
              <h2 style={{ fontWeight: 700, color: '#1A0A00', fontSize: 18, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
                {orderType === 'delivery' ? <><Truck size={18} color="#8B1A1A" /> Delivery Details</> : <><Store size={18} color="#8B1A1A" /> Pickup Details</>}
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { k: 'customer_name', l: 'Full Name *', p: 'Jean Tremblay', t: 'text' },
                  { k: 'customer_email', l: 'Email *', p: 'you@example.com', t: 'email' },
                  { k: 'customer_phone', l: 'Phone *', p: '514-xxx-xxxx', t: 'tel' },
                ].map(f => (
                  <div key={f.k}>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: 13, color: '#374151', marginBottom: 6 }}>{f.l}</label>
                    <input type={f.t} placeholder={f.p} value={(form as any)[f.k]} onChange={handleField(f.k)}
                      required style={inp} onFocus={fcs} onBlur={blr} />
                  </div>
                ))}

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
                          style={inp} onFocus={fcs} onBlur={blr} />
                      </div>
                    ))}
                  </>
                )}

                <div>
                  <label style={{ display: 'block', fontWeight: 600, fontSize: 13, color: '#374151', marginBottom: 6 }}>Order Notes</label>
                  <textarea placeholder="Any special requests?" value={form.notes} onChange={handleField('notes')}
                    style={{ ...inp, height: 80, resize: 'none' }} onFocus={fcs} onBlur={blr} />
                </div>
              </div>

              <button onClick={() => { if (validateStep1()) setStep(2); }}
                style={{ width: '100%', marginTop: 20, background: '#8B1A1A', color: 'white', border: 'none', padding: '14px', borderRadius: 12, fontWeight: 700, fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                Continue to Payment <ChevronRight size={18} />
              </button>
            </div>
          )}

          {/* STEP 2: Payment method selection */}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

              {/* Payment method picker */}
              <div style={{ background: 'white', borderRadius: 20, padding: 28 }}>
                <h2 style={{ fontWeight: 700, color: '#1A0A00', fontSize: 18, marginBottom: 20 }}>Choose Payment Method</h2>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
                  {/* Card option */}
                  <button onClick={() => setPaymentMethod('card')}
                    style={{ padding: '20px 16px', borderRadius: 16, border: `2px solid ${paymentMethod === 'card' ? '#8B1A1A' : '#E5E7EB'}`, background: paymentMethod === 'card' ? 'rgba(139,26,26,0.04)' : 'white', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s' }}>
                    <div style={{ fontSize: 36, marginBottom: 8 }}>💳</div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: paymentMethod === 'card' ? '#8B1A1A' : '#374151', marginBottom: 4 }}>Pay by Card</div>
                    <div style={{ fontSize: 12, color: '#9CA3AF', lineHeight: 1.5 }}>Secure online payment via Stripe</div>
                    {paymentMethod === 'card' && (
                      <div style={{ marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 4, background: '#8B1A1A', color: 'white', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 100 }}>
                        ✓ Selected
                      </div>
                    )}
                  </button>

                  {/* Cash option */}
                  <button onClick={() => setPaymentMethod('cash')}
                    style={{ padding: '20px 16px', borderRadius: 16, border: `2px solid ${paymentMethod === 'cash' ? '#16A34A' : '#E5E7EB'}`, background: paymentMethod === 'cash' ? 'rgba(22,163,74,0.04)' : 'white', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s' }}>
                    <div style={{ fontSize: 36, marginBottom: 8 }}>💵</div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: paymentMethod === 'cash' ? '#16A34A' : '#374151', marginBottom: 4 }}>
                      Pay with Cash
                    </div>
                    <div style={{ fontSize: 12, color: '#9CA3AF', lineHeight: 1.5 }}>
                      {orderType === 'delivery' ? 'Pay driver on delivery' : 'Pay at counter on pickup'}
                    </div>
                    {paymentMethod === 'cash' && (
                      <div style={{ marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 4, background: '#16A34A', color: 'white', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 100 }}>
                        ✓ Selected
                      </div>
                    )}
                  </button>
                </div>

                {/* Card form — only show if card selected */}
                {paymentMethod === 'card' && (
                  <>
                    <div style={{ padding: '20px', border: '2px solid #E5E7EB', borderRadius: 14, marginBottom: 16, background: '#FAFAFA' }}>
                      <div style={{ marginBottom: 8, fontSize: 13, color: '#6B7280', fontWeight: 500 }}>Card Details</div>
                      <CardElement options={{ style: { base: { fontSize: '16px', color: '#1A0A00', '::placeholder': { color: '#9CA3AF' } } } }} />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, padding: '12px 14px', background: 'rgba(22,163,74,0.05)', border: '1px solid rgba(22,163,74,0.15)', borderRadius: 10 }}>
                      <Lock size={14} color="#16A34A" />
                      <span style={{ fontSize: 12, color: '#16A34A' }}>Secured by Stripe. Card details are encrypted and never stored.</span>
                    </div>
                  </>
                )}

                {/* Cash info banner */}
                {paymentMethod === 'cash' && (
                  <div style={{ padding: '16px 18px', background: 'rgba(22,163,74,0.06)', border: '2px solid rgba(22,163,74,0.2)', borderRadius: 14, marginBottom: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                      <div style={{ fontSize: 28, flexShrink: 0 }}>💵</div>
                      <div>
                        <div style={{ fontWeight: 700, color: '#15803D', fontSize: 15, marginBottom: 4 }}>
                          Cash on {orderType === 'delivery' ? 'Delivery' : 'Pickup'}
                        </div>
                        <div style={{ fontSize: 13, color: '#16A34A', lineHeight: 1.6 }}>
                          {orderType === 'delivery'
                            ? `Please have $${total.toFixed(2)} CAD ready for the driver. Exact change is appreciated.`
                            : `Please bring $${total.toFixed(2)} CAD when picking up your order.`}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Order review */}
                <div style={{ background: '#FFF8F0', borderRadius: 12, padding: 16, marginBottom: 20 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, color: '#374151', marginBottom: 10 }}>Order ({items.length} items)</div>
                  {items.map(i => (
                    <div key={i.cartId} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                      <span style={{ color: '#6B7280' }}>{i.name} {i.variant_name ? `(${i.variant_name})` : ''} × {i.quantity}</span>
                      <span style={{ fontWeight: 600 }}>${(i.unit_price * i.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                {/* Action buttons */}
                <div style={{ display: 'flex', gap: 12 }}>
                  <button onClick={() => setStep(1)}
                    style={{ flex: '0 0 auto', padding: '14px 20px', border: '2px solid #E5E7EB', borderRadius: 14, fontWeight: 600, cursor: 'pointer', background: 'white', color: '#374151', fontSize: 15 }}>
                    ← Back
                  </button>

                  {paymentMethod === 'cash' ? (
                    <button onClick={handleCashOrder} disabled={loading}
                      style={{ flex: 1, background: loading ? '#9CA3AF' : '#16A34A', color: 'white', border: 'none', padding: '14px', borderRadius: 14, fontWeight: 700, fontSize: 16, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, transition: 'background 0.2s' }}>
                      <Banknote size={18} />
                      {loading ? 'Placing Order...' : `Place Order — Pay $${total.toFixed(2)} Cash`}
                    </button>
                  ) : (
                    <button onClick={handleCardOrder} disabled={loading || !stripe}
                      style={{ flex: 1, background: loading ? '#9CA3AF' : '#8B1A1A', color: 'white', border: 'none', padding: '14px', borderRadius: 14, fontWeight: 700, fontSize: 16, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, transition: 'background 0.2s' }}>
                      <CheckCircle size={18} />
                      {loading ? 'Processing...' : `Pay $${total.toFixed(2)} CAD`}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Right: summary ─────────────────────────────────────────────────── */}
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

          {/* Payment method badge */}
          <div style={{ padding: '12px 14px', background: paymentMethod === 'cash' ? 'rgba(22,163,74,0.08)' : 'rgba(139,26,26,0.06)', borderRadius: 12, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 18 }}>{paymentMethod === 'cash' ? '💵' : '💳'}</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13, color: paymentMethod === 'cash' ? '#15803D' : '#8B1A1A' }}>
                {paymentMethod === 'cash'
                  ? `Cash on ${orderType === 'delivery' ? 'Delivery' : 'Pickup'}`
                  : 'Pay by Card Online'}
              </div>
              <div style={{ fontSize: 11, color: '#9CA3AF' }}>
                {paymentMethod === 'cash' ? 'No payment needed now' : 'Charged immediately'}
              </div>
            </div>
          </div>

          <div style={{ padding: '12px', background: '#FFF8F0', borderRadius: 10, fontSize: 12, color: '#92600A', textAlign: 'center' }}>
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
        <Elements stripe={stripePromise}>
          <Suspense fallback={<div style={{ padding: 40, textAlign: 'center' }}>Loading checkout...</div>}>
            <CheckoutForm />
          </Suspense>
        </Elements>
      </main>
      <Footer />
    </>
  );
}
