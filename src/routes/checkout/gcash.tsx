import { useState, useEffect } from 'react'
import { useRouter, createFileRoute } from '@tanstack/react-router'
import { getCart, getCartTotal, type CartItem } from '@/lib/cart'

export const Route = createFileRoute('/checkout/gcash')({
  component: GCashCheckoutPage,
})

function GCashCheckoutPage() {
  const router = useRouter()
  const [cart, setCart] = useState<CartItem[]>([])
  const [phone, setPhone] = useState('')
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setCart(getCart())
  }, [])

  const total = getCartTotal()

  const validatePhone = (val: string) => /^09\d{9}$/.test(val.replace(/\s/g, ''))

  const handlePay = () => {
    if (!validatePhone(phone)) {
      setError('Please enter a valid Philippine mobile number (e.g. 09171234567)')
      return
    }
    setError('')
    setProcessing(true)
    setTimeout(() => {
      router.navigate({ to: '/checkout/success' })
    }, 2000)
  }

  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh', color: '#fff', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '3rem 1.5rem' }}>
      <div style={{ width: '100%', maxWidth: '540px' }}>
        <h1 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '2rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '2rem', textAlign: 'center' }}>
          GCash Checkout
        </h1>

        {/* Order Summary */}
        <div style={{ backgroundColor: '#111', border: '1px solid #222', padding: '1.5rem', marginBottom: '2rem' }}>
          <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>Order Summary</h2>
          {cart.map((item) => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', color: '#aaa' }}>{item.name} ({item.size}) ×{item.quantity}</span>
              <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem' }}>₱{(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
          {cart.length === 0 && (
            <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', color: '#888' }}>No items in cart. Add items before checking out.</p>
          )}
          <div style={{ borderTop: '1px solid #333', marginTop: '1rem', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 600, textTransform: 'uppercase' }}>Total</span>
            <span style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 700, fontSize: '1.2rem' }}>₱{total.toLocaleString()}</span>
          </div>
        </div>

        {/* GCash Payment Box */}
        <div style={{ backgroundColor: '#001A4D', border: '1px solid #0066CC', padding: '2rem', borderRadius: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '40px', height: '40px', backgroundColor: '#0066CC', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Oswald, sans-serif', fontWeight: 700, fontSize: '0.9rem' }}>G</div>
            <div>
              <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.1rem', fontWeight: 700 }}>Pay with GCash</div>
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', color: '#aaa' }}>Fast, secure, cashless</div>
            </div>
          </div>

          <label style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem', color: '#aaa' }}>
            GCash Mobile Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="09171234567"
            maxLength={11}
            style={{ width: '100%', padding: '0.85rem 1rem', backgroundColor: '#001033', border: error ? '1px solid #CC3333' : '1px solid #0066CC', color: '#FFFFFF', fontFamily: 'Montserrat, sans-serif', fontSize: '1rem', outline: 'none', borderRadius: '4px', marginBottom: '0.5rem', boxSizing: 'border-box' }}
          />
          {error && <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', color: '#CC5555', marginBottom: '1rem' }}>{error}</div>}

          <button
            onClick={handlePay}
            disabled={processing || cart.length === 0}
            style={{
              width: '100%',
              padding: '1rem',
              backgroundColor: processing ? '#004499' : '#0066CC',
              color: '#FFFFFF',
              border: 'none',
              cursor: processing || cart.length === 0 ? 'not-allowed' : 'pointer',
              fontFamily: 'Oswald, sans-serif',
              fontSize: '1rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              borderRadius: '4px',
              marginTop: '0.75rem',
              transition: 'background-color 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
            }}
          >
            {processing ? (
              <>
                <span style={{ display: 'inline-block', width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#FFFFFF', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                Processing...
              </>
            ) : (
              `Pay ₱${total.toLocaleString()} Now`
            )}
          </button>

          <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.7rem', color: '#667', textAlign: 'center', marginTop: '1rem', lineHeight: 1.5 }}>
            🔒 Simulated payment for demo purposes. No real transaction will occur.
          </p>
        </div>
      </div>
    </div>
  )
}
