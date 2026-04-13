import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/cancel')({
  component: CheckoutCancel,
})

function CheckoutCancel() {
  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ backgroundColor: '#111', border: '1px solid #222', padding: '4rem 3rem', textAlign: 'center', maxWidth: '500px', width: '100%' }}>
        <div style={{ width: '72px', height: '72px', backgroundColor: '#333', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', fontSize: '1.8rem', color: '#888' }}>
          ✕
        </div>
        <h1 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '2.5rem', fontWeight: 700, textTransform: 'uppercase', margin: '0 0 1rem' }}>
          Payment Cancelled
        </h1>
        <p style={{ fontFamily: 'Montserrat, sans-serif', color: '#aaa', lineHeight: 1.7, marginBottom: '2.5rem' }}>
          Your payment was cancelled. No charges were made. Your cart items are still saved — you can try again whenever you're ready.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Link
            to="/cart"
            style={{ display: 'block', backgroundColor: '#FFFFFF', color: '#000000', padding: '0.9rem 2rem', fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none', textAlign: 'center' }}
          >
            Return to Cart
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
