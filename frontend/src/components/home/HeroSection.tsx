'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Phone } from 'lucide-react';

export default function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=DM+Sans:wght@400;500;600;700&display=swap');

        .hero-root {
          position: relative;
          min-height: 100svh;
          display: flex;
          align-items: center;
          overflow: hidden;
          font-family: 'DM Sans', sans-serif;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background-image: url('https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1800&q=80');
          background-size: cover;
          background-position: center right;
          z-index: 0;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to right,
            rgba(0,0,0,0.95) 0%,
            rgba(0,0,0,0.85) 45%,
            rgba(0,0,0,0.3) 75%,
            rgba(0,0,0,0.05) 100%
          );
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 10;
          padding: clamp(120px,15vw,160px) clamp(24px,8vw,100px) clamp(60px,8vw,100px);
          max-width: 640px;
        }

        .hero-fade-up {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.9s ease, transform 0.9s ease;
        }
        .hero-fade-up.visible { opacity: 1; transform: translateY(0); }
        .hero-delay-1 { transition-delay: 0.1s; }
        .hero-delay-2 { transition-delay: 0.25s; }
        .hero-delay-3 { transition-delay: 0.4s; }
        .hero-delay-4 { transition-delay: 0.55s; }
        .hero-delay-5 { transition-delay: 0.7s; }

        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #D4A017;
          margin-bottom: 24px;
          padding: 6px 14px;
          border: 1px solid rgba(212,160,23,0.3);
          border-radius: 100px;
          background: rgba(212,160,23,0.08);
        }

        .hero-tag::before {
          content: '';
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #D4A017;
          animation: pulse-dot 2s infinite;
        }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }

        .hero-h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(3rem, 7vw, 5.5rem);
          font-weight: 800;
          color: #FFFFFF;
          line-height: 1.08;
          margin-bottom: 8px;
          letter-spacing: -0.02em;
          text-shadow: 0 2px 20px rgba(0,0,0,0.3);
        }

        .hero-h1-accent {
          color: #D4A017;
        }

        .hero-p {
          font-size: clamp(15px, 2vw, 18px);
          color: rgba(255,255,255,0.82);
          line-height: 1.8;
          margin-bottom: 16px;
          max-width: 440px;
          font-weight: 400;
        }

        .hero-sub {
          font-size: 13px;
          color: rgba(255,255,255,0.5);
          margin-bottom: 40px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .hero-btns {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          align-items: center;
        }

        .hero-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #8B1A1A;
          color: white;
          padding: 16px 36px;
          border-radius: 100px;
          font-weight: 700;
          font-size: 16px;
          text-decoration: none;
          transition: all 0.25s ease;
          letter-spacing: 0.01em;
          box-shadow: 0 8px 30px rgba(139,26,26,0.5);
        }
        .hero-btn-primary:hover {
          background: #a01f1f;
          transform: translateY(-2px);
          box-shadow: 0 12px 40px rgba(139,26,26,0.6);
        }

        .hero-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          color: rgba(255,255,255,0.85);
          padding: 16px 28px;
          border-radius: 100px;
          font-weight: 600;
          font-size: 15px;
          text-decoration: none;
          border: 1.5px solid rgba(255,255,255,0.3);
          transition: all 0.25s ease;
        }
        .hero-btn-secondary:hover {
          border-color: rgba(255,255,255,0.7);
          color: white;
          background: rgba(255,255,255,0.08);
        }

        .hero-stats {
          display: flex;
          gap: 32px;
          margin-top: 56px;
          padding-top: 32px;
          border-top: 1px solid rgba(255,255,255,0.1);
          flex-wrap: wrap;
        }

        .hero-stat-value {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          font-weight: 800;
          color: white;
          line-height: 1;
          margin-bottom: 4px;
        }

        .hero-stat-label {
          font-size: 12px;
          color: rgba(255,255,255,0.45);
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        @media (max-width: 640px) {
          .hero-content {
            padding: clamp(110px,18vw,140px) 20px 48px;
            max-width: 100%;
          }
          .hero-btns {
            flex-direction: column;
            align-items: flex-start;
          }
          .hero-btn-primary, .hero-btn-secondary {
            width: 100%;
            justify-content: center;
          }
          .hero-stats {
            gap: 24px;
            margin-top: 40px;
          }
        }
      `}</style>

      <section className="hero-root">
        <div className="hero-bg" />
        <div className="hero-overlay" />

        <div className="hero-content">
          <div className={`hero-tag hero-fade-up hero-delay-1 ${visible ? 'visible' : ''}`}>
            Favori de Montréal depuis 1990
          </div>

          <h1 className={`hero-h1 hero-fade-up hero-delay-2 ${visible ? 'visible' : ''}`}>
            Bold.<br />
            <span className="hero-h1-accent">Flavour,</span><br />
            Always.
          </h1>

          <p className={`hero-p hero-fade-up hero-delay-3 ${visible ? 'visible' : ''}`}>
            Pizza, poutine, sous-marins, burgers — made fresh every day in Montréal.
          </p>

          <div className={`hero-sub hero-fade-up hero-delay-3 ${visible ? 'visible' : ''}`}>
            <span>🕐</span> Open until 1am · 7 days a week · Free delivery on all orders
          </div>

          <div className={`hero-btns hero-fade-up hero-delay-4 ${visible ? 'visible' : ''}`}>
            <Link href="/menu" className="hero-btn-primary">
              <ShoppingBag size={18} /> Order Now
            </Link>
            <a href="tel:5149031717" className="hero-btn-secondary">
              <Phone size={16} /> 514-903-1717
            </a>
          </div>

          <div className={`hero-stats hero-fade-up hero-delay-5 ${visible ? 'visible' : ''}`}>
            <div>
              <div className="hero-stat-value">35+</div>
              <div className="hero-stat-label">Years in Montréal</div>
            </div>
            <div>
              <div className="hero-stat-value">85+</div>
              <div className="hero-stat-label">Menu Items</div>
            </div>
            <div>
              <div className="hero-stat-value">4.8★</div>
              <div className="hero-stat-label">Customer Rating</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}