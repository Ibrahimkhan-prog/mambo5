import { Suspense } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MenuPageContent from '@/components/menu/MenuPageContent';

export const metadata = {
  title: 'Menu',
  description: 'Browse our full menu — pizzas, poutines, sous-marins, burgers, fried chicken and more. Order online for delivery or pickup in Montreal.',
};

export default function MenuPage() {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: '80vh', background: '#FFF8F0' }}>
        <Suspense fallback={
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🍕</div>
              <p style={{ color: '#9CA3AF' }}>Loading menu...</p>
            </div>
          </div>
        }>
          <MenuPageContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
