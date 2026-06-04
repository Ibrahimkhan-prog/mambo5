'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { ShoppingCart, Menu, X, User, ChevronDown, LogOut, LayoutDashboard, Package, Settings } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { authApi } from '@/lib/api';
import toast from 'react-hot-toast';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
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
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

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

const isHome = pathname === '/' || pathname === '/menu' || pathname === '/about' || pathname === '/contact';
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

        .nb-root { font-family: 'DM Sans', sans-serif; }

        .nb-main {
          position: ${isHome ? 'fixed' : 'sticky'};
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          transition: all 0.4s ease;
          background: ${isHome && !scrolled ? 'transparent' : 'rgba(8,0,0,0.97)'};
          backdrop-filter: ${isHome && !scrolled ? 'none' : 'blur(20px)'};
          border-bottom: 1px solid ${isHome && !scrolled ? 'transparent' : 'rgba(255,255,255,0.06)'};
          box-shadow: ${scrolled ? '0 8px 32px rgba(0,0,0,0.5)' : 'none'};
        }

        .nb-link {
          position: relative;
          padding: 8px 14px;
          font-weight: 500;
          font-size: 14px;
          letter-spacing: 0.02em;
          transition: all 0.2s ease;
          text-decoration: none;
          color: rgba(255,255,255,0.75);
          border-radius: 8px;
        }
        .nb-link:hover { color: white; background: rgba(255,255,255,0.06); }
        .nb-link.active { color: #D4A017; }
        .nb-link.active::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 14px;
          right: 14px;
          height: 1.5px;
          background: #D4A017;
          border-radius: 2px;
        }

        .nb-order-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #8B1A1A;
          color: white;
          padding: 10px 22px;
          border-radius: 100px;
          font-weight: 700;
          font-size: 14px;
          text-decoration: none;
          transition: all 0.2s ease;
          box-shadow: 0 4px 15px rgba(139,26,26,0.4);
          position: relative;
        }
        .nb-order-btn:hover { background: #a01f1f; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(139,26,26,0.5); }

        .nb-cart-badge {
          position: absolute;
          top: -6px;
          right: -6px;
          width: 18px;
          height: 18px;
          background: #D4A017;
          color: #1A0A00;
          font-size: 10px;
          font-weight: 800;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #080000;
        }

        .nb-user-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 7px 12px;
          border-radius: 100px;
          border: 1px solid rgba(255,255,255,0.15);
          background: rgba(255,255,255,0.06);
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          color: white;
          transition: all 0.2s ease;
        }
        .nb-user-btn:hover { border-color: rgba(255,255,255,0.3); background: rgba(255,255,255,0.1); }

        .nb-avatar {
          width: 26px;
          height: 26px;
          background: linear-gradient(135deg, #8B1A1A, #D4A017);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 11px;
          color: white;
        }

        .nb-dropdown {
          position: absolute;
          right: 0;
          top: calc(100% + 10px);
          width: 220px;
          background: white;
          border-radius: 14px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.2);
          padding: 6px 0;
          z-index: 200;
          animation: dropdown-in 0.2s ease;
        }
        @keyframes dropdown-in {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .nb-dropdown-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 16px;
          font-size: 14px;
          color: #374151;
          text-decoration: none;
          transition: background 0.15s;
          cursor: pointer;
          background: none;
          border: none;
          width: 100%;
          text-align: left;
          font-family: inherit;
        }
        .nb-dropdown-item:hover { background: #F9FAFB; }

        .nb-ham {
          padding: 8px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.15);
          background: rgba(255,255,255,0.06);
          cursor: pointer;
          color: white;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
        }
        .nb-ham:hover { background: rgba(255,255,255,0.12); }

        .nb-mobile-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.7);
          backdrop-filter: blur(4px);
          z-index: 150;
        }
        .nb-mobile-panel {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: min(300px, 85vw);
          background: #080000;
          border-left: 1px solid rgba(255,255,255,0.07);
          z-index: 151;
          overflow-y: auto;
          animation: slide-in 0.3s ease;
          padding: 24px 20px;
        }
        @keyframes slide-in {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .nb-mobile-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 13px 16px;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 500;
          margin-bottom: 4px;
          text-decoration: none;
          color: rgba(255,255,255,0.75);
          transition: all 0.2s;
          border: 1px solid transparent;
        }
        .nb-mobile-link:hover, .nb-mobile-link.active {
          background: rgba(212,160,23,0.08);
          border-color: rgba(212,160,23,0.15);
          color: #D4A017;
        }
      `}</style>

      <div className="nb-root">
        <nav className="nb-main">
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>

              {/* Logo */}
              <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}>
                <Image
                  src="/images/mambo5-logo.png"
                  alt="Pizza Mambo 5"
                  width={280}
                  height={100}
                  style={{ height: 100, width: 'auto', objectFit: 'contain', filter: 'brightness(10)' }}
                  priority
                />
              </Link>

              {/* Desktop nav — centered */}
              <div className="hidden md:flex" style={{ gap: 4, alignItems: 'center', position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
                {navLinks.map(l => (
                  <Link key={l.href} href={l.href} className={`nb-link${pathname === l.href ? ' active' : ''}`}>
                    {l.label}
                  </Link>
                ))}
              </div>

              {/* Right actions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>

                {/* Order button */}
                <Link href="/cart" className="nb-order-btn">
                  <ShoppingCart size={15} />
                  Order
                  {mounted && itemCount > 0 && (
                    <span className="nb-cart-badge">{itemCount > 9 ? '9+' : itemCount}</span>
                  )}
                </Link>

                {/* User menu */}
                {mounted && isAuthenticated && user ? (
                  <div style={{ position: 'relative' }} className="hidden md:block">
                    <button className="nb-user-btn" onClick={() => setUserMenuOpen(!userMenuOpen)}>
                      <div className="nb-avatar">{user.name?.[0]?.toUpperCase() || 'U'}</div>
                      <span style={{ maxWidth: 72, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {user.name.split(' ')[0]}
                      </span>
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
                        {user.role === 'admin' && (
                          <Link href="/admin" className="nb-dropdown-item" style={{ color: '#8B1A1A', fontWeight: 600 }} onClick={() => setUserMenuOpen(false)}>
                            <LayoutDashboard size={14} /> Admin Panel
                          </Link>
                        )}
                        <hr style={{ margin: '4px 0', border: 'none', borderTop: '1px solid #F3F4F6' }} />
                        <button className="nb-dropdown-item" style={{ color: '#9CA3AF' }} onClick={handleLogout}><LogOut size={14} /> Logout</button>
                      </div>
                    )}
                  </div>
                ) : mounted ? (
                  <Link href="/auth/login" className="hidden md:flex"
                    style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', fontSize: 14, fontWeight: 500, color: 'rgba(255,255,255,0.75)', textDecoration: 'none', borderRadius: 100, border: '1px solid rgba(255,255,255,0.15)', transition: 'all 0.2s' }}>
                    <User size={14} /> Sign In
                  </Link>
                ) : null}

                {/* Hamburger */}
                <button className="nb-ham md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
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
                <Image src="/images/mambo5-logo.jpg" alt="Mambo 5" width={120} height={38}
                  style={{ height: 34, width: 'auto', objectFit: 'contain', mixBlendMode: 'lighten' }} />
                <button className="nb-ham" onClick={() => setMobileOpen(false)}><X size={18} /></button>
              </div>

              <nav style={{ marginBottom: 24 }}>
                {navLinks.map(l => (
                  <Link key={l.href} href={l.href} className={`nb-mobile-link${pathname === l.href ? ' active' : ''}`}>
                    {l.label} <span style={{ opacity: 0.3 }}>›</span>
                  </Link>
                ))}
              </nav>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 20 }}>
                {mounted && isAuthenticated && user ? (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', marginBottom: 8 }}>
                      <div className="nb-avatar" style={{ width: 34, height: 34, fontSize: 13 }}>{user.name?.[0]?.toUpperCase()}</div>
                      <div>
                        <div style={{ fontWeight: 600, color: 'white', fontSize: 14 }}>{user.name}</div>
                        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{user.email}</div>
                      </div>
                    </div>
                    <Link href="/profile" className="nb-mobile-link">👤 My Profile</Link>
                    <Link href="/orders" className="nb-mobile-link">📦 My Orders</Link>
                    {user.role === 'admin' && <Link href="/admin" className="nb-mobile-link" style={{ color: '#D4A017' }}>⚡ Admin Panel</Link>}
                    <button onClick={handleLogout} style={{ width: '100%', textAlign: 'left', padding: '13px 16px', color: 'rgba(255,255,255,0.4)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, fontFamily: 'inherit' }}>
                      🚪 Logout
                    </button>
                  </>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <Link href="/auth/login" style={{ display: 'block', padding: '13px 16px', borderRadius: 12, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', textDecoration: 'none', fontWeight: 500, textAlign: 'center' }}>
                      Sign In
                    </Link>
                    <Link href="/auth/register" style={{ display: 'block', padding: '13px 16px', borderRadius: 12, background: '#8B1A1A', color: 'white', textDecoration: 'none', fontWeight: 600, textAlign: 'center' }}>
                      Create Account
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}