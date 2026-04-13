import { useState, useEffect } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { getCart, removeFromCart, updateQuantity, getCartTotal, type CartItem } from '@/lib/cart'

export const Route = createFileRoute('/cart')({
  component: CartPage,
})

function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    setCart(getCart())
    const update = () => setCart(getCart())
    window.addEventListener('cart-updated', update)
    return () => window.removeEventListener('cart-updated', update)
  }, [])

  const handleRemove = (id: string) => {
    removeFromCart(id)
    setCart(getCart())
  }

  const handleQtyChange = (id: string, qty: number) => {
    updateQuantity(id, qty)
    setCart(getCart())
  }

  const total = getCartTotal()

  if (cart.length === 0) {
    return (
      <div style={{ backgroundColor: '#000', minHeight: '100vh', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
        <div>
          <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🛒</div>
          <h1 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '2.5rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '1rem' }}>Your Cart is Empty</h1>
          <p style={{ fontFamily: 'Montserrat, sans-serif', color: '#888', marginBottom: '2rem' }}>Looks like you haven't added anything yet.</p>
          <Link to="/shop" style={{ display: 'inline-block', backgroundColor: '#FFFFFF', color: '#000000', padding: '0.9rem 2.5rem', fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}>
            Shop Now
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh', color: '#fff' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <h1 style={{ fontFamily: 'Oswald, sans-serif', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '2.5rem' }}>
          Your Cart
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '3rem', alignItems: 'start' }}>
          {/* Cart Items */}
          <div>
            {cart.map((item) => (
              <div key={item.id} style={{ display: 'flex', gap: '1.25rem', padding: '1.5rem 0', borderBottom: '1px solid #222', alignItems: 'flex-start' }}>
                <div style={{ width: '90px', height: '90px', backgroundColor: '#111', flexShrink: 0, overflow: 'hidden' }}>
                  <img src={item.image} alt={item.name} onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder.png' }} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 600, margin: '0 0 0.4rem' }}>{item.name}</h3>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', color: '#888', marginBottom: '0.75rem' }}>
                    Size: {item.size} · Color: {item.color}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #333' }}>
                      <button onClick={() => handleQtyChange(item.id, item.quantity - 1)} style={{ width: '32px', height: '32px', background: 'none', border: 'none', color: '#FFFFFF', cursor: 'pointer', fontSize: '1rem' }}>−</button>
                      <span style={{ width: '40px', textAlign: 'center', fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', fontWeight: 600 }}>{item.quantity}</span>
                      <button onClick={() => handleQtyChange(item.id, item.quantity + 1)} style={{ width: '32px', height: '32px', background: 'none', border: 'none', color: '#FFFFFF', cursor: 'pointer', fontSize: '1rem' }}>+</button>
                    </div>
                    <button onClick={() => handleRemove(item.id)} style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer', fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                      Remove
                    </button>
                  </div>
                </div>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1rem', flexShrink: 0 }}>
                  ₱{(item.price * item.quantity).toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div style={{ backgroundColor: '#111', border: '1px solid #222', padding: '2rem', position: 'sticky', top: '80px' }}>
            <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.25rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '1.5rem' }}>Order Summary</h2>
            {cart.map((item) => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', color: '#aaa' }}>{item.name} ×{item.quantity}</span>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', color: '#FFFFFF' }}>₱{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid #333', marginTop: '1rem', paddingTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', color: '#888' }}>Shipping</span>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', color: '#888' }}>Calculated at checkout</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #333' }}>
                <span style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.1rem', fontWeight: 600, textTransform: 'uppercase' }}>Total</span>
                <span style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.2rem', fontWeight: 700 }}>₱{total.toLocaleString()}</span>
              </div>
            </div>
            <Link
              to="/checkout/gcash"
              style={{ display: 'block', textAlign: 'center', backgroundColor: '#0066CC', color: '#FFFFFF', padding: '1rem', marginTop: '1.5rem', fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}
            >
              Proceed to GCash Payment
            </Link>
            <Link
              to="/shop"
              style={{ display: 'block', textAlign: 'center', color: '#888', padding: '0.75rem', fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', textDecoration: 'none', marginTop: '0.5rem' }}
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
