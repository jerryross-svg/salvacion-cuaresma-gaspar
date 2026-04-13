import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'STRV – Philippine Streetwear' },
      { name: 'description', content: 'STRV is the premier Philippine streetwear marketplace. Shop original designs, customize your own, and join the community.' },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap' },
    ],
  }),
  shellComponent: RootDocument,
})

function NavBar() {
  const [cartCount, setCartCount] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const update = () => {
      try {
        const raw = localStorage.getItem('strv_cart')
        const cart = raw ? JSON.parse(raw) : []
        const count = cart.reduce((sum: number, item: { quantity: number }) => sum + item.quantity, 0)
        setCartCount(count)
      } catch {
        setCartCount(0)
      }
    }
    update()
    window.addEventListener('cart-updated', update)
    window.addEventListener('storage', update)
    return () => {
      window.removeEventListener('cart-updated', update)
      window.removeEventListener('storage', update)
    }
  }, [])

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Shop', to: '/shop' },
    { label: 'Design Studio', to: '/design-studio' },
    { label: 'Community', to: '/community' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ]

  return (
    <nav style={{ backgroundColor: '#000000', borderBottom: '1px solid #222', position: 'sticky', top: 0, zIndex: 1000 }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none' }}>
          <span style={{ fontFamily: 'Oswald, sans-serif', fontSize: '2rem', fontWeight: 700, color: '#FFFFFF', letterSpacing: '0.1em' }}>
            STRV
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex" style={{ gap: '2rem', alignItems: 'center' }}>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{ color: '#E5E5E5', textDecoration: 'none', fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', transition: 'color 0.2s' }}
              activeProps={{ style: { color: '#FFFFFF', borderBottom: '2px solid #FFFFFF' } }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Cart Icon */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/cart" style={{ textDecoration: 'none', position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
            <span style={{ fontSize: '1.4rem' }}>🛒</span>
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                backgroundColor: '#FFFFFF',
                color: '#000000',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.65rem',
                fontWeight: 700,
                fontFamily: 'Montserrat, sans-serif',
              }}>
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', color: '#FFFFFF', fontSize: '1.5rem', cursor: 'pointer', padding: '4px' }}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden" style={{ backgroundColor: '#111', borderTop: '1px solid #333', padding: '1rem 1.5rem' }}>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              style={{ display: 'block', color: '#E5E5E5', textDecoration: 'none', fontFamily: 'Montserrat, sans-serif', fontSize: '0.9rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '0.75rem 0', borderBottom: '1px solid #222' }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body style={{ backgroundColor: '#000000', color: '#FFFFFF', margin: 0 }}>
        <NavBar />
        <Outlet />
        <footer style={{ backgroundColor: '#111', borderTop: '1px solid #222', padding: '3rem 1.5rem', marginTop: '4rem' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
            <div>
              <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.75rem' }}>STRV</div>
              <p style={{ color: '#888', fontSize: '0.85rem', fontFamily: 'Montserrat, sans-serif', lineHeight: 1.6 }}>Philippine Streetwear.<br />Create Without Boundaries.</p>
            </div>
            <div>
              <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>Shop</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {['T-Shirts', 'Hoodies', 'Bottoms', 'Jackets', 'Accessories'].map((cat) => (
                  <Link key={cat} to="/shop" style={{ color: '#888', textDecoration: 'none', fontSize: '0.85rem', fontFamily: 'Montserrat, sans-serif' }}>{cat}</Link>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>Info</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {[{ label: 'About', to: '/about' }, { label: 'Community', to: '/community' }, { label: 'Contact', to: '/contact' }, { label: 'Design Studio', to: '/design-studio' }].map((item) => (
                  <Link key={item.to} to={item.to} style={{ color: '#888', textDecoration: 'none', fontSize: '0.85rem', fontFamily: 'Montserrat, sans-serif' }}>{item.label}</Link>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>Follow Us</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {[{ label: 'Instagram', href: '#' }, { label: 'Facebook', href: '#' }, { label: 'TikTok', href: '#' }, { label: 'Twitter/X', href: '#' }].map((s) => (
                  <a key={s.label} href={s.href} style={{ color: '#888', textDecoration: 'none', fontSize: '0.85rem', fontFamily: 'Montserrat, sans-serif' }}>{s.label}</a>
                ))}
              </div>
            </div>
          </div>
          <div style={{ maxWidth: '1280px', margin: '2rem auto 0', paddingTop: '2rem', borderTop: '1px solid #222', textAlign: 'center', color: '#555', fontSize: '0.8rem', fontFamily: 'Montserrat, sans-serif' }}>
            © {new Date().getFullYear()} STRV Philippine Streetwear. All rights reserved.
          </div>
        </footer>
        <Scripts />
      </body>
    </html>
  )
}
