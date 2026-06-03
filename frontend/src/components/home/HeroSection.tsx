'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

export default function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=DM+Sans:wght@400;500;600&display=swap');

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
            rgba(0,0,0,0.92) 0%,
            rgba(0,0,0,0.75) 40%,
            rgba(0,0,0,0.2) 70%,
            rgba(0,0,0,0.05) 100%
          );
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 10;
          padding: clamp(100px,15vw,140px) clamp(24px,8vw,100px);
          max-width: 620px;
        }

        .hero-fade-up {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .hero-fade-up.visible { opacity: 1; transform: translateY(0); }
        .hero-delay-1 { transition-delay: 0.1s; }
        .hero-delay-2 { transition-delay: 0.25s; }
        .hero-delay-3 { transition-delay: 0.4s; }
        .hero-delay-4 { transition-delay: 0.55s; }

        .hero-tag {
          display: inline-block;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #D4A017;
          margin-bottom: 20px;
        }

        .hero-h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.6rem, 6vw, 4.5rem);
          font-weight: 800;
          color: white;
          line-height: 1.12;
          margin-bottom: 24px;
          letter-spacing: -0.02em;
        }

        .hero-p {
          font-size: clamp(15px, 2vw, 17px);
          color: rgba(255,255,255,0.6);
          line-height: 1.75;
          margin-bottom: 40px;
          max-width: 420px;
        }

        .hero-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: transparent;
          color: white;
          padding: 14px 32px;
          border-radius: 100px;
          font-weight: 700;
          font-size: 15px;
          text-decoration: none;
          border: 2px solid white;
          transition: all 0.25s ease;
          letter-spacing: 0.02em;
        }
        .hero-btn:hover {
          background: white;
          color: #1A0A00;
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
            BOLD.,<br />FLAVOUR, <br />ALWAYS
          </h1>

          <p className={`hero-p hero-fade-up hero-delay-3 ${visible ? 'visible' : ''}`}>
            Pizza, poutine, sous-marins, burgers — made fresh every day.
            Open until 1am, 7 days a week.
          </p>

          <div className={`hero-fade-up hero-delay-4 ${visible ? 'visible' : ''}`}>
            <Link href="/menu" className="hero-btn">
              <ShoppingBag size={17} /> Order Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}