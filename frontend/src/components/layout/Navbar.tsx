'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { ShoppingCart, Menu, X, Phone, MapPin, Clock, User, ChevronDown, LogOut, LayoutDashboard, Package, Settings } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { authApi } from '@/lib/api';
import toast from 'react-hot-toast';

const navLinks = [
  { href: '/', label: 'Home', labelFr: 'Accueil' },
  { href: '/menu', label: 'Menu', labelFr: 'Menu' },
  { href: '/about', label: 'About', labelFr: 'À propos' },
  { href: '/contact', label: 'Contact', labelFr: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const itemCount = useCartStore(s => s.itemCount());
  const { user, isAuthenticated, clearAuth } = useAuthStore();

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleLogout = async () => {
    try { await authApi.logout(); } catch {}
    clearAuth();
    setUserMenuOpen(false);
    toast.success('Logged out successfully');
    router.push('/');
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap');
        
        .nb-root {
          font-family: 'DM Sans', sans-serif;
        }
        .nb-topbar {
          background: #7a1515;
          color: rgba(255,255,255,0.9);
          font-size: 12px;
          padding: 6px 0;
          transition: transform 0.3s ease;
        }
        .nb-topbar.hidden { transform: translateY(-100%); display: none; }
        .nb-main {
          background: ${scrolled ? 'rgba(5,0,0,0.97)' : 'rgba(5,0,0,0.85)'};
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(212,160,23,${scrolled ? '0.2' : '0.08'});
          box-shadow: ${scrolled ? '0 8px 32px rgba(0,0,0,0.4)' : 'none'};
          position: sticky;
          top: 0;
          z-index: 100;
          transition: all 0.4s ease;
        }
        .nb-logo-img {
          height: 48px;
          width: auto;
          object-fit: contain;
          filter: brightness(1.1);
          mix-blend-mode: lighten;
          transition: transform 0.3s ease, filter 0.3s ease;
        }
        .nb-logo-img:hover { transform: scale(1.03); filter: brightness(1.2); }
        .nb-link {
          position: relative;
          padding: 8px 16px;
          border-radius: 8px;
          font-weight: 500;
          font-size: 14px;
          letter-spacing: 0.02em;
          transition: all 0.25s ease;
          text-decoration: none;
          color: rgba(255,255,255,0.8);
        }
        .nb-link::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 16px;
          right: 16px;
          height: 1.5px;
          background: #D4A017;
          transform: scaleX(0);
          transform-origin: center;
          transition: transform 0.3s ease;
          border-radius: 2px;
        }
        .nb-link:hover { color: white; }
        .nb-link:hover::after { transform: scaleX(1); }
        .nb-link.active { color: #D4A017; }
        .nb-link.active::after { transform: scaleX(1); }
        .nb-order-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, #8B1A1A, #6B1010);
          color: white;
          padding: 10px 20px;
          border-radius: 10px;
          font-weight: 600;
          font-size: 14px;
          text-decoration: none;
          position: relative;
          overflow: hidden;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          box-shadow: 0 4px 15px rgba(139,26,26,0.4);
        }
        .nb-order-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(212,160,23,0.2), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .nb-order-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(139,26,26,0.5); }
        .nb-order-btn:hover::before { opacity: 1; }
        .nb-cart-badge {
          position: absolute;
          top: -7px;
          right: -7px;
          width: 19px;
          height: 19px;
          background: #D4A017;
          color: #1A0A00;
          font-size: 10px;
          font-weight: 800;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid rgba(5,0,0,0.9);
          animation: badge-pop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes badge-pop {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }
        .nb-user-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 7px 12px;
          border-radius: 10px;
          border: 1px solid rgba(212,160,23,0.2);
          background: rgba(212,160,23,0.06);
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          color: white;
          transition: all 0.2s ease;
        }
        .nb-user-btn:hover { border-color: rgba(212,160,23,0.4); background: rgba(212,160,23,0.12); }
        .nb-avatar {
          width: 28px;
          height: 28px;
          background: linear-gradient(135deg, #8B1A1A, #D4A017);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 12px;
        }
        .nb-dropdown {
          position: absolute;
          right: 0;
          top: calc(100% + 10px);
          width: 220px;
          background: white;
          border-radius: 14px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.2), 0 0 0 1px rgba(0,0,0,0.05);
          padding: 6px 0;
          z-index: 200;
          animation: dropdown-in 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes dropdown-in {
          from { opacity: 0; transform: translateY(-8px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .nb-dropdown-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 16px;
          font-size: 14px;
          color: #374151;
          text-decoration: none;
          transition: background 0.15s ease;
          cursor: pointer;
          background: none;
          border: none;
          width: 100%;
          text-align: left;
        }
        .nb-dropdown-item:hover { background: #F9FAFB; }
        .nb-ham {
          padding: 8px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.06);
          cursor: pointer;
          color: white;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .nb-ham:hover { background: rgba(255,255,255,0.12); border-color: rgba(255,255,255,0.2); }
        .nb-mobile-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.7);
          backdrop-filter: blur(4px);
          z-index: 150;
          animation: fade-in 0.2s ease;
        }
        .nb-mobile-panel {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: min(320px, 85vw);
          background: #080000;
          border-left: 1px solid rgba(212,160,23,0.15);
          z-index: 151;
          overflow-y: auto;
          animation: slide-in 0.3s cubic-bezier(0.34, 1.1, 0.64, 1);
          padding: 24px 20px;
        }
        @keyframes slide-in {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .nb-mobile-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 16px;
          border-radius: 12px;
          font-weight: 500;
          font-size: 15px;
          margin-bottom: 4px;
          text-decoration: none;
          color: rgba(255,255,255,0.8);
          transition: all 0.2s ease;
          border: 1px solid transparent;
        }
        .nb-mobile-link:hover, .nb-mobile-link.active {
          background: rgba(212,160,23,0.08);
          border-color: rgba(212,160,23,0.15);
          color: #D4A017;
        }
        .nb-signin-link {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          font-size: 14px;
          font-weight: 500;
          color: rgba(255,255,255,0.8);
          text-decoration: none;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.15);
          transition: all 0.2s ease;
        }
        .nb-signin-link:hover { border-color: rgba(255,255,255,0.3); color: white; }
      `}</style>

      <div className="nb-root">
        {/* Top info bar */}
        <div className="nb-topbar">
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <a href="tel:5143743833" style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5 }}>
                <Phone size={11} /> 514-374-3833
              </a>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5 }} className="hidden md:flex">
                <MapPin size={11} /> 3583 Boul. St-Catherine Est, Montréal
              </span>
            </div>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Clock size={11} /> <span className="hidden sm:inline">Open today:</span> <strong>10:00am – 1:00am</strong>
            </span>
          </div>
        </div>

        {/* Main navbar */}
        <nav className="nb-main">
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>

              {/* Logo */}
              <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}>
                <Image
                  src="/images/mambo5-logo.jpg"
                  alt="Pizza Mambo 5"
                  width={160}
                  height={50}
                  className="nb-logo-img"
                  priority
                />
              </Link>

              {/* Desktop nav */}
              <div className="hidden md:flex" style={{ gap: 2, alignItems: 'center' }}>
                {navLinks.map(l => (
                  <Link key={l.href} href={l.href} className={`nb-link${pathname === l.href ? ' active' : ''}`}>
                    {l.label}
                    <span style={{ display: 'block', fontSize: 10, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.05em', marginTop: -2 }}>{l.labelFr}</span>
                  </Link>
                ))}
              </div>

              {/* Right actions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {/* Cart/Order */}
                <Link href="/cart" className="nb-order-btn">
                  <ShoppingCart size={16} />
                  <span className="hidden sm:inline">Order</span>
                  {mounted && itemCount > 0 && (
                    <span className="nb-cart-badge">{itemCount > 9 ? '9+' : itemCount}</span>
                  )}
                </Link>

                {/* User menu */}
                {mounted && isAuthenticated && user ? (
                  <div style={{ position: 'relative' }} className="hidden md:block">
                    <button className="nb-user-btn" onClick={() => setUserMenuOpen(!userMenuOpen)}>
                      <div className="nb-avatar">{user.name?.[0]?.toUpperCase() || 'U'}</div>
                      <span style={{ maxWidth: 72, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name.split(' ')[0]}</span>
                      <ChevronDown size={13} style={{ transform: userMenuOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }} />
                    </button>
                    {userMenuOpen && (
                      <div className="nb-dropdown">
                        <div style={{ padding: '10px 16px 8px', borderBottom: '1px solid #F3F4F6', marginBottom: 4 }}>
                          <div style={{ fontWeight: 700, fontSize: 14, color: '#111827' }}>{user.name}</div>
                          <div style={{ fontSize: 12, color: '#9CA3AF', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.email}</div>
                        </div>
                        <Link href="/profile" className="nb-dropdown-item" onClick={() => setUserMenuOpen(false)}><Settings size={14} /> My Profile</Link>
                        <Link href="/orders" className="nb-dropdown-item" onClick={() => setUserMenuOpen(false)}><Package size={14} /> My Orders</Link>
                        {user.role === 'admin' && <Link href="/admin" className="nb-dropdown-item" style={{ color: '#8B1A1A', fontWeight: 600 }} onClick={() => setUserMenuOpen(false)}><LayoutDashboard size={14} /> Admin Panel</Link>}
                        <hr style={{ margin: '4px 0', border: 'none', borderTop: '1px solid #F3F4F6' }} />
                        <button className="nb-dropdown-item" style={{ color: '#9CA3AF' }} onClick={handleLogout}><LogOut size={14} /> Logout</button>
                      </div>
                    )}
                  </div>
                ) : mounted ? (
                  <Link href="/auth/login" className="nb-signin-link hidden md:flex">
                    <User size={14} /> Sign In
                  </Link>
                ) : null}

                {/* Hamburger */}
                <button className="nb-ham md:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
                  {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <>
            <div className="nb-mobile-overlay" onClick={() => setMobileOpen(false)} />
            <div className="nb-mobile-panel">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
                <Image src="/images/mambo5-logo.jpg" alt="Mambo 5" width={120} height={38} style={{ height: 36, width: 'auto', objectFit: 'contain' }} />
                <button className="nb-ham" onClick={() => setMobileOpen(false)}><X size={18} /></button>
              </div>

              <nav style={{ marginBottom: 24 }}>
                {navLinks.map(l => (
                  <Link key={l.href} href={l.href} className={`nb-mobile-link${pathname === l.href ? ' active' : ''}`}>
                    <span>{l.label} <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12 }}>/ {l.labelFr}</span></span>
                    <span style={{ fontSize: 18, opacity: 0.3 }}>›</span>
                  </Link>
                ))}
              </nav>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 20 }}>
                {mounted && isAuthenticated && user ? (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', marginBottom: 8 }}>
                      <div className="nb-avatar" style={{ width: 36, height: 36, fontSize: 14 }}>{user.name?.[0]?.toUpperCase()}</div>
                      <div>
                        <div style={{ fontWeight: 600, color: 'white', fontSize: 14 }}>{user.name}</div>
                        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{user.email}</div>
                      </div>
                    </div>
                    <Link href="/profile" className="nb-mobile-link" style={{ fontSize: 14 }}>👤 My Profile</Link>
                    <Link href="/orders" className="nb-mobile-link" style={{ fontSize: 14 }}>📦 My Orders</Link>
                    {user.role === 'admin' && <Link href="/admin" className="nb-mobile-link" style={{ color: '#D4A017', fontSize: 14 }}>⚡ Admin Panel</Link>}
                    <button onClick={handleLogout} style={{ width: '100%', textAlign: 'left', padding: '14px 16px', color: 'rgba(255,255,255,0.4)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 14 }}>🚪 Logout</button>
                  </>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <Link href="/auth/login" style={{ display: 'block', padding: '13px 16px', borderRadius: 12, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', textDecoration: 'none', fontWeight: 500, textAlign: 'center' }}>Sign In / Se connecter</Link>
                    <Link href="/auth/register" style={{ display: 'block', padding: '13px 16px', borderRadius: 12, background: 'linear-gradient(135deg,#8B1A1A,#6B1010)', color: 'white', textDecoration: 'none', fontWeight: 600, textAlign: 'center' }}>Create Account / Créer un compte</Link>
                  </div>
                )}
                <a href="tel:5143743833" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '14px 16px', marginTop: 12, fontSize: 13, color: '#D4A017', fontWeight: 600, textDecoration: 'none' }}>
                  <Phone size={13} /> 514-374-3833
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}