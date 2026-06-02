'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Phone, Star, Clock, MapPin, ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // Trigger entrance animation
    const t = setTimeout(() => setVisible(true), 100);
    // Parallax on scroll
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener('scroll', handleScroll); };
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=DM+Sans:wght@400;500;600&display=swap');

        .hero-root {
          position: relative;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          font-family: 'DM Sans', sans-serif;
        }

        /* Layered background */
        .hero-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,26,26,0.35) 0%, transparent 60%),
            radial-gradient(ellipse 60% 50% at 80% 80%, rgba(212,160,23,0.08) 0%, transparent 50%),
            linear-gradient(170deg, #050000 0%, #100000 35%, #1a0000 60%, #0a0000 100%);
          z-index: 0;
        }

        /* Animated grain texture */
        .hero-grain {
          position: absolute;
          inset: 0;
          z-index: 1;
          opacity: 0.03;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
          background-size: 200px 200px;
        }

        /* Decorative circles */
        .hero-circle-1 {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          border: 1px solid rgba(212,160,23,0.06);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation: rotate-slow 40s linear infinite;
          z-index: 1;
        }
        .hero-circle-2 {
          position: absolute;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          border: 1px solid rgba(139,26,26,0.1);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation: rotate-slow 25s linear infinite reverse;
          z-index: 1;
        }
        @keyframes rotate-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        /* Floating dots */
        .hero-dot {
          position: absolute;
          border-radius: 50%;
          background: #D4A017;
          animation: float-dot 6s ease-in-out infinite;
          z-index: 1;
        }
        @keyframes float-dot {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.4; }
          50% { transform: translateY(-20px) scale(1.2); opacity: 0.8; }
        }

        /* Content */
        .hero-content {
          position: relative;
          z-index: 10;
          text-align: center;
          padding: clamp(80px, 15vw, 120px) clamp(16px, 5vw, 40px) clamp(60px, 10vw, 80px);
          max-width: 900px;
          width: 100%;
          margin: 0 auto;
        }

        /* Entrance animations */
        .hero-fade-up {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .hero-fade-up.visible { opacity: 1; transform: translateY(0); }
        .hero-delay-1 { transition-delay: 0.1s; }
        .hero-delay-2 { transition-delay: 0.25s; }
        .hero-delay-3 { transition-delay: 0.4s; }
        .hero-delay-4 { transition-delay: 0.55s; }
        .hero-delay-5 { transition-delay: 0.7s; }
        .hero-delay-6 { transition-delay: 0.85s; }

        /* Badge */
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(212,160,23,0.1);
          border: 1px solid rgba(212,160,23,0.25);
          border-radius: 100px;
          padding: 6px 16px;
          margin-bottom: 28px;
        }
        .hero-badge span { color: #D4A017; font-size: 12px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; }

        /* Headline */
        .hero-h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.8rem, 8vw, 5.5rem);
          font-weight: 800;
          color: white;
          line-height: 1.1;
          margin-bottom: 20px;
          letter-spacing: -0.02em;
        }
        .hero-h1 em {
          font-style: italic;
          color: #D4A017;
          position: relative;
          display: inline-block;
        }
        .hero-h1 em::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, #D4A017, transparent);
          border-radius: 2px;
          transform: scaleX(0);
          transform-origin: left;
          animation: underline-reveal 0.8s ease 1.2s forwards;
        }
        @keyframes underline-reveal {
          to { transform: scaleX(1); }
        }

        /* Sub headline */
        .hero-sub {
          font-size: clamp(15px, 3vw, 18px);
          color: rgba(255,255,255,0.6);
          line-height: 1.7;
          margin-bottom: 12px;
          max-width: 520px;
          margin-left: auto;
          margin-right: auto;
        }
        .hero-sub-fr {
          font-size: clamp(13px, 2.5vw, 15px);
          color: rgba(255,255,255,0.3);
          font-style: italic;
          margin-bottom: 36px;
        }

        /* CTA buttons */
        .hero-ctas {
          display: flex;
          gap: 14px;
          justify-content: center;
          flex-wrap: wrap;
          margin-bottom: 40px;
        }
        .hero-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: linear-gradient(135deg, #8B1A1A 0%, #6B1010 100%);
          color: white;
          padding: 15px 32px;
          border-radius: 14px;
          font-weight: 700;
          font-size: 16px;
          text-decoration: none;
          box-shadow: 0 8px 24px rgba(139,26,26,0.4), inset 0 1px 0 rgba(255,255,255,0.1);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          position: relative;
          overflow: hidden;
        }
        .hero-btn-primary::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(212,160,23,0.15), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .hero-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(139,26,26,0.5), inset 0 1px 0 rgba(255,255,255,0.1); }
        .hero-btn-primary:hover::after { opacity: 1; }
        .hero-btn-primary:active { transform: translateY(0); }

        .hero-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.06);
          color: white;
          padding: 15px 28px;
          border-radius: 14px;
          font-weight: 600;
          font-size: 15px;
          text-decoration: none;
          border: 1px solid rgba(255,255,255,0.15);
          backdrop-filter: blur(10px);
          transition: all 0.25s ease;
        }
        .hero-btn-secondary:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.25); transform: translateY(-1px); }

        /* Chips */
        .hero-chips {
          display: flex;
          gap: 8px;
          justify-content: center;
          flex-wrap: wrap;
          margin-bottom: 48px;
        }
        .hero-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 100px;
          padding: 7px 16px;
          font-size: 12px;
          color: rgba(255,255,255,0.65);
          transition: all 0.2s ease;
        }
        .hero-chip:hover { background: rgba(255,255,255,0.08); border-color: rgba(212,160,23,0.2); color: rgba(255,255,255,0.85); }
        .hero-chip svg { color: #D4A017; }

        /* Stats */
        .hero-stats {
          display: flex;
          justify-content: center;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px;
          overflow: hidden;
          max-width: 480px;
          margin: 0 auto;
          backdrop-filter: blur(10px);
        }
        .hero-stat {
          flex: 1;
          padding: 18px 12px;
          text-align: center;
          border-right: 1px solid rgba(255,255,255,0.07);
          transition: background 0.2s ease;
        }
        .hero-stat:last-child { border-right: none; }
        .hero-stat:hover { background: rgba(255,255,255,0.04); }
        .hero-stat-val {
          font-family: 'Playfair Display', serif;
          font-size: 24px;
          font-weight: 700;
          color: #D4A017;
          display: block;
        }
        .hero-stat-label {
          font-size: 11px;
          color: rgba(255,255,255,0.4);
          margin-top: 2px;
          letter-spacing: 0.04em;
        }

        /* Scroll indicator */
        .hero-scroll {
          position: absolute;
          bottom: 28px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          z-index: 10;
          opacity: 0.5;
          animation: scroll-pulse 2s ease-in-out infinite;
          cursor: pointer;
        }
        @keyframes scroll-pulse {
          0%, 100% { opacity: 0.4; transform: translateX(-50%) translateY(0); }
          50% { opacity: 0.8; transform: translateX(-50%) translateY(4px); }
        }
        .hero-scroll span { font-size: 10px; color: rgba(255,255,255,0.5); letter-spacing: 0.15em; text-transform: uppercase; }

        /* Divider line */
        .hero-divider {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(212,160,23,0.3), transparent);
          z-index: 10;
        }

        @media (max-width: 640px) {
          .hero-circle-1 { width: 340px; height: 340px; }
          .hero-circle-2 { width: 220px; height: 220px; }
        }
      `}</style>

      <section className="hero-root">
        {/* Backgrounds */}
        <div className="hero-bg" style={{ transform: `translateY(${scrollY * 0.15}px)` }} />
        <div className="hero-grain" />
        <div className="hero-circle-1" />
        <div className="hero-circle-2" />

        {/* Floating dots */}
        {[
          { size: 3, top: '20%', left: '15%', delay: '0s' },
          { size: 4, top: '65%', left: '8%', delay: '1.5s' },
          { size: 2, top: '30%', right: '12%', delay: '0.8s' },
          { size: 5, top: '70%', right: '18%', delay: '2.2s' },
          { size: 3, top: '45%', left: '5%', delay: '3s' },
        ].map((d, i) => (
          <div key={i} className="hero-dot" style={{ width: d.size, height: d.size, top: d.top, left: d.left, right: (d as any).right, animationDelay: d.delay }} />
        ))}

        {/* Main content */}
        <div className="hero-content">
          {/* Badge */}
          <div className={`hero-badge hero-fade-up hero-delay-1 ${visible ? 'visible' : ''}`}>
            <Star size={12} fill="#D4A017" color="#D4A017" />
            <span>Montréal's Favourite Since 1990</span>
            <span style={{ color: 'rgba(212,160,23,0.4)', margin: '0 4px' }}>·</span>
            <span style={{ color: 'rgba(212,160,23,0.7)' }}>Favori de Montréal depuis 1990</span>
          </div>

          {/* Headline */}
          <h1 className={`hero-h1 hero-fade-up hero-delay-2 ${visible ? 'visible' : ''}`}>
            Real Pizza,<br />
            <em>Real Flavour</em>
          </h1>

          {/* Subtext */}
          <p className={`hero-sub hero-fade-up hero-delay-3 ${visible ? 'visible' : ''}`}>
            Pizza, poutine, sous-marins, burgers — made fresh every day. Open until 1am, 7 days a week.
          </p>
          <p className={`hero-sub-fr hero-fade-up hero-delay-3 ${visible ? 'visible' : ''}`}>
            Fait frais chaque jour. Ouvert jusqu'à 1h du matin, 7 jours sur 7.
          </p>

          {/* CTAs */}
          <div className={`hero-ctas hero-fade-up hero-delay-4 ${visible ? 'visible' : ''}`}>
            <Link href="/menu" className="hero-btn-primary">
              <ShoppingBag size={18} /> Order Now / Commander
            </Link>
            <a href="tel:5143743833" className="hero-btn-secondary">
              <Phone size={16} /> 514-374-3833
            </a>
          </div>

          {/* Chips */}
          <div className={`hero-chips hero-fade-up hero-delay-5 ${visible ? 'visible' : ''}`}>
            {[
              { icon: <Clock size={12} />, text: 'Open until 1am · Ouvert jusqu\'à 1h' },
              { icon: <MapPin size={12} />, text: 'Free delivery over $40' },
              { icon: <Star size={12} />, text: '10% off online' },
            ].map((chip, i) => (
              <div key={i} className="hero-chip">
                {chip.icon} {chip.text}
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className={`hero-stats hero-fade-up hero-delay-6 ${visible ? 'visible' : ''}`}>
            {[
              { val: '30+', label: 'Years · Années' },
              { val: '4.8★', label: 'Google Rating' },
              { val: '~45', label: 'Min Delivery' },
            ].map(s => (
              <div key={s.val} className="hero-stat">
                <span className="hero-stat-val">{s.val}</span>
                <span className="hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll" onClick={() => window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' })}>
          <span>Scroll</span>
          <ChevronDown size={16} color="rgba(255,255,255,0.5)" />
        </div>

        <div className="hero-divider" />
      </section>
    </>
  );
}