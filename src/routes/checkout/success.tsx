import { useEffect } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { clearCart } from '@/lib/cart'

export const Route = createFileRoute('/checkout/success')({
  component: CheckoutSuccess,
})

function CheckoutSuccess() {
  useEffect(() => {
    clearCart()
  }, [])

  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ backgroundColor: '#111', border: '1px solid #222', padding: '4rem 3rem', textAlign: 'center', maxWidth: '500px', width: '100%' }}>
        <div style={{ width: '72px', height: '72px', backgroundColor: '#FFFFFF', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', fontSize: '2rem' }}>
          ✓
        </div>
        <h1 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '2.5rem', fontWeight: 700, textTransform: 'uppercase', margin: '0 0 1rem' }}>
          Order Confirmed!
        </h1>
        <p style={{ fontFamily: 'Montserrat, sans-serif', color: '#aaa', lineHeight: 1.7, marginBottom: '0.75rem' }}>
          Salamat for your purchase! Your STRV order has been received and will be processed within 1–2 business days.
        </p>
        <p style={{ fontFamily: 'Montserrat, sans-serif', color: '#666', fontSize: '0.85rem', marginBottom: '2.5rem' }}>
          A confirmation will be sent to your GCash number. Your order will be shipped via LBC or J&T Express.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Link
            to="/"
            style={{ display: 'block', backgroundColor: '#FFFFFF', color: '#000000', padding: '0.9rem 2rem', fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none', textAlign: 'center' }}
          >
            Back to Home
          </Link>
          <Link
            to="/shop"
            style={{ display: 'block', border: '1px solid #444', color: '#FFFFFF', padding: '0.9rem 2rem', fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none', textAlign: 'center' }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
