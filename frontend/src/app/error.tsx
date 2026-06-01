'use client';
import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FFF8F0', padding: 20 }}>
      <div style={{ textAlign: 'center', maxWidth: 440 }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>😕</div>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: '#1A0A00', marginBottom: 12 }}>Something went wrong</h2>
        <p style={{ color: '#6B7280', marginBottom: 28, lineHeight: 1.6 }}>
          We hit an unexpected error. Please try again or call us at <a href="tel:5143743833" style={{ color: '#8B1A1A', fontWeight: 600 }}>514-374-3833</a>.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={reset} style={{ background: '#8B1A1A', color: 'white', border: 'none', padding: '12px 24px', borderRadius: 12, fontWeight: 700, cursor: 'pointer', fontSize: 15 }}>
            Try Again
          </button>
          <Link href="/" style={{ background: 'white', color: '#374151', border: '2px solid #E5E7EB', padding: '12px 24px', borderRadius: 12, fontWeight: 600, textDecoration: 'none', fontSize: 15 }}>
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
