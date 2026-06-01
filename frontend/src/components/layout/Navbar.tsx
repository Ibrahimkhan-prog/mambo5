'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ShoppingCart, Menu, X, Phone, MapPin, Clock, User, ChevronDown, LogOut, LayoutDashboard, Package, Settings } from 'lucide-react';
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
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    try { await authApi.logout(); } catch {}
    clearAuth();
    setUserMenuOpen(false);
    toast.success('Logged out successfully');
    router.push('/');
  };

  const navStyle: React.CSSProperties = {
    background: scrolled ? 'rgba(0,0,0,0.97)' : '#000000',
    backdropFilter: scrolled ? 'blur(12px)' : 'none',
    boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.4)' : '0 1px 3px rgba(0,0,0,0.3)',
    position: 'sticky', top: 0, zIndex: 50, transition: 'all 0.3s',
  };

  const linkStyle = (active: boolean): React.CSSProperties => ({
    padding: '8px 18px', borderRadius: 10, fontWeight: 600, fontSize: 14,
    transition: 'all 0.2s', textDecoration: 'none',
    background: active ? '#8B1A1A' : 'transparent',
    color: active ? 'white' : 'rgba(255,255,255,0.85)',
  });

  return (
    <>
      {/* Top info bar */}
      <div style={{ background: '#8B1A1A', color: 'white', fontSize: 12, padding: '7px 0' }} className="hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="tel:5143743833" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5 }}>
              <Phone size={11} /> 514-374-3833
            </a>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <MapPin size={11} /> 3583 Boul. St-Catherine Est, Montréal
            </span>
          </div>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <Clock size={11} /> Open today: <strong style={{ marginLeft: 4 }}>10:00am – 1:00am</strong>
          </span>
        </div>
      </div>

      {/* Main navbar */}
      <nav style={navStyle}>
        <div className="max-w-7xl mx-auto px-4">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 76 }}>

            {/* Logo text */}
            <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}>
              <span style={{ fontSize: 26, fontWeight: 900, letterSpacing: '-0.5px', fontFamily: 'inherit' }}>
                <span style={{ color: '#8B1A1A' }}>|</span>
                <span style={{ color: 'white' }}>MAMBO</span>
                <span style={{ color: '#D4A017' }}>5</span>
              </span>
            </Link>

            {/* Desktop nav links */}
            <div className="hidden md:flex" style={{ gap: 4 }}>
              {navLinks.map(l => (
                <Link key={l.href} href={l.href} style={linkStyle(pathname === l.href)}
                  onMouseEnter={e => { if (pathname !== l.href) (e.currentTarget as HTMLElement).style.color = 'white'; }}
                  onMouseLeave={e => { if (pathname !== l.href) (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.85)'; }}>
                  {l.label}
                </Link>
              ))}
            </div>

            {/* Right actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>

              {/* Cart */}
              <Link href="/cart" style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 8, background: '#8B1A1A', color: 'white', padding: '10px 18px', borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: 'none', boxShadow: '0 4px 12px rgba(139,26,26,0.4)' }}>
                <ShoppingCart size={17} />
                <span className="hidden sm:inline">Order</span>
                {mounted && itemCount > 0 && (
                  <span style={{ position: 'absolute', top: -8, right: -8, width: 20, height: 20, background: '#D4A017', color: '#1A0A00', fontSize: 11, fontWeight: 800, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </Link>

              {/* User menu desktop */}
              {mounted && isAuthenticated && user ? (
                <div style={{ position: 'relative' }} className="hidden md:block">
                  <button onClick={() => setUserMenuOpen(!userMenuOpen)}
                    style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.08)', cursor: 'pointer', fontSize: 14, fontWeight: 500, color: 'white' }}>
                    <div style={{ width: 28, height: 28, background: '#8B1A1A', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 }}>
                      {user.name?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <span style={{ maxWidth: 80, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {user.name.split(' ')[0]}
                    </span>
                    <ChevronDown size={13} style={{ transform: userMenuOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                  </button>

                  {userMenuOpen && (
                    <div style={{ position: 'absolute', right: 0, top: '100%', marginTop: 8, width: 210, background: 'white', borderRadius: 14, boxShadow: '0 10px 40px rgba(0,0,0,0.2)', border: '1px solid #F3F4F6', padding: '6px 0', zIndex: 100 }}>
                      <div style={{ padding: '10px 16px 8px', borderBottom: '1px solid #F3F4F6', marginBottom: 4 }}>
                        <div style={{ fontWeight: 700, fontSize: 14, color: '#111827' }}>{user.name}</div>
                        <div style={{ fontSize: 12, color: '#9CA3AF', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.email}</div>
                      </div>
                      {[
                        { href: '/profile', icon: <Settings size={14} />, label: 'My Profile' },
                        { href: '/orders',  icon: <Package size={14} />, label: 'My Orders' },
                        ...(user.role === 'admin' ? [{ href: '/admin', icon: <LayoutDashboard size={14} />, label: 'Admin Panel', highlight: true }] : []),
                      ].map(item => (
                        <Link key={item.href} href={item.href} onClick={() => setUserMenuOpen(false)}
                          style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', fontSize: 14, color: (item as any).highlight ? '#8B1A1A' : '#374151', textDecoration: 'none', fontWeight: (item as any).highlight ? 600 : 400 }}>
                          {item.icon} {item.label}
                        </Link>
                      ))}
                      <hr style={{ margin: '4px 0', border: 'none', borderTop: '1px solid #F3F4F6' }} />
                      <button onClick={handleLogout}
                        style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', fontSize: 14, color: '#9CA3AF', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                        <LogOut size={14} /> Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : mounted ? (
                <Link href="/auth/login" className="hidden md:flex"
                  style={{ alignItems: 'center', gap: 6, padding: '8px 14px', fontSize: 14, fontWeight: 500, color: 'rgba(255,255,255,0.85)', textDecoration: 'none', borderRadius: 10, border: '1px solid rgba(255,255,255,0.2)' }}>
                  <User size={15} /> Sign In
                </Link>
              ) : (
                <div className="hidden md:block" style={{ width: 80 }} />
              )}

              {/* Mobile hamburger */}
              <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden"
                style={{ padding: 8, borderRadius: 8, border: 'none', background: 'rgba(255,255,255,0.1)', cursor: 'pointer', color: 'white' }}>
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div style={{ background: '#111', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ padding: '12px 16px 20px' }}>
              {/* Mobile logo text */}
              <div style={{ marginBottom: 16, paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <span style={{ fontSize: 22, fontWeight: 900, letterSpacing: '-0.5px' }}>
                  <span style={{ color: '#8B1A1A' }}>|</span>
                  <span style={{ color: 'white' }}>MAMBO</span>
                  <span style={{ color: '#D4A017' }}>5</span>
                </span>
              </div>

              {navLinks.map(l => (
                <Link key={l.href} href={l.href}
                  style={{ display: 'block', padding: '12px 16px', borderRadius: 10, fontWeight: 500, marginBottom: 2, textDecoration: 'none', background: pathname === l.href ? '#8B1A1A' : 'transparent', color: pathname === l.href ? 'white' : 'rgba(255,255,255,0.8)' }}>
                  {l.label}
                </Link>
              ))}

              <div style={{ paddingTop: 10, marginTop: 8, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                {mounted && isAuthenticated && user ? (
                  <>
                    <div style={{ padding: '10px 16px', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
                      Signed in as <strong style={{ color: 'rgba(255,255,255,0.85)' }}>{user.name}</strong>
                    </div>
                    <Link href="/profile" style={{ display: 'block', padding: '10px 16px', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontSize: 14 }}>👤 My Profile</Link>
                    <Link href="/orders"  style={{ display: 'block', padding: '10px 16px', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontSize: 14 }}>📦 My Orders</Link>
                    {user.role === 'admin' && (
                      <Link href="/admin" style={{ display: 'block', padding: '10px 16px', color: '#D4A017', fontWeight: 600, textDecoration: 'none', fontSize: 14 }}>⚡ Admin Panel</Link>
                    )}
                    <button onClick={handleLogout} style={{ width: '100%', textAlign: 'left', padding: '10px 16px', color: 'rgba(255,255,255,0.4)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 14 }}>
                      🚪 Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/auth/login"    style={{ display: 'block', padding: '12px 16px', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontWeight: 500 }}>Sign In</Link>
                    <Link href="/auth/register" style={{ display: 'block', padding: '12px 16px', color: '#D4A017', textDecoration: 'none', fontWeight: 600 }}>Create Account</Link>
                  </>
                )}
                <a href="tel:5143743833" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', fontSize: 13, color: '#8B1A1A', fontWeight: 600, textDecoration: 'none', marginTop: 4 }}>
                  <Phone size={13} /> 514-374-3833
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}