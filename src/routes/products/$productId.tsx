import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'
import { addToCart } from '@/lib/cart'

export const Route = createFileRoute('/products/$productId')({
  component: ProductDetailPage,
  loader: async ({ params }) => {
    const product = products.find((p) => p.id === +params.productId)
    if (!product) throw new Error('Product not found')
    return product
  },
})

function ProductDetailPage() {
  const product = Route.useLoaderData()
  const [activeImage, setActiveImage] = useState<'front' | 'back' | 'model'>('front')
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] ?? product.sizes[0])
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3)

  const imageMap = {
    front: product.image,
    back: product.backImage ?? product.image,
    model: product.modelImage ?? product.image,
  }

  const handleAddToCart = () => {
    addToCart({ id: product.id, name: product.name, price: product.price, image: product.image }, selectedSize, selectedColor, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh', color: '#fff' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <Link to="/shop" style={{ color: '#888', textDecoration: 'none', fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', display: 'inline-block', marginBottom: '2rem' }}>
          ← Back to Shop
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }} className="md:grid-cols-2 grid-cols-1">
          {/* Image Gallery */}
          <div>
            <div style={{ aspectRatio: '4/5', backgroundColor: '#111', border: '1px solid #222', overflow: 'hidden', marginBottom: '1rem' }}>
              <img
                src={imageMap[activeImage]}
                alt={product.name}
                onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder.png' }}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {(['front', 'back', 'model'] as const).map((view) => (
                <button
                  key={view}
                  onClick={() => setActiveImage(view)}
                  style={{
                    flex: 1,
                    aspectRatio: '1',
                    backgroundColor: '#111',
                    border: activeImage === view ? '2px solid #FFFFFF' : '1px solid #333',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    padding: 0,
                  }}
                >
                  <img
                    src={imageMap[view]}
                    alt={`${product.name} ${view}`}
                    onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder.png' }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888', marginBottom: '0.5rem' }}>
              {product.category}
            </div>
            <h1 style={{ fontFamily: 'Oswald, sans-serif', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 700, textTransform: 'uppercase', margin: '0 0 0.75rem' }}>
              {product.name}
            </h1>
            <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '1.6rem', fontWeight: 700, marginBottom: '1.5rem' }}>
              ₱{product.price.toLocaleString()}
            </div>
            <p style={{ fontFamily: 'Montserrat, sans-serif', color: '#aaa', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              {product.description}
            </p>

            {/* Fabric Info */}
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid #222' }}>
              <div>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#666', marginBottom: '0.25rem' }}>Fabric</div>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', color: '#ccc' }}>{product.fabric}</div>
              </div>
              {product.gsm > 0 && (
                <div>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#666', marginBottom: '0.25rem' }}>GSM</div>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', color: '#ccc' }}>{product.gsm}g/m²</div>
                </div>
              )}
            </div>

            {/* Size Selector */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#888', marginBottom: '0.75rem' }}>
                Size: <span style={{ color: '#FFFFFF' }}>{selectedSize}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    style={{
                      padding: '0.5rem 1rem',
                      backgroundColor: selectedSize === size ? '#FFFFFF' : 'transparent',
                      color: selectedSize === size ? '#000000' : '#FFFFFF',
                      border: selectedSize === size ? '2px solid #FFFFFF' : '1px solid #444',
                      cursor: 'pointer',
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      transition: 'all 0.15s',
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#888', marginBottom: '0.75rem' }}>
                Color: <span style={{ color: '#FFFFFF' }}>{selectedColor}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    style={{
                      padding: '0.4rem 0.9rem',
                      backgroundColor: selectedColor === color ? '#FFFFFF' : 'transparent',
                      color: selectedColor === color ? '#000000' : '#FFFFFF',
                      border: selectedColor === color ? '2px solid #FFFFFF' : '1px solid #444',
                      cursor: 'pointer',
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      transition: 'all 0.15s',
                    }}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#888', marginBottom: '0.75rem' }}>
                Quantity
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0', border: '1px solid #444', display: 'inline-flex' as const }}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ width: '40px', height: '40px', background: 'none', border: 'none', color: '#FFFFFF', fontSize: '1.2rem', cursor: 'pointer' }}>−</button>
                <span style={{ width: '48px', textAlign: 'center', fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} style={{ width: '40px', height: '40px', background: 'none', border: 'none', color: '#FFFFFF', fontSize: '1.2rem', cursor: 'pointer' }}>+</button>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button
                onClick={handleAddToCart}
                style={{
                  padding: '1rem',
                  backgroundColor: added ? '#333' : '#FFFFFF',
                  color: '#000000',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'Oswald, sans-serif',
                  fontSize: '1rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  transition: 'background-color 0.2s',
                }}
              >
                {added ? 'Added to Cart!' : 'Add to Cart'}
              </button>
              <Link
                to="/checkout/gcash"
                style={{
                  display: 'block',
                  textAlign: 'center',
                  padding: '1rem',
                  backgroundColor: 'transparent',
                  color: '#FFFFFF',
                  border: '2px solid #FFFFFF',
                  textDecoration: 'none',
                  fontFamily: 'Oswald, sans-serif',
                  fontSize: '1rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                Buy Now via GCash
              </Link>
              <Link
                to="/design-studio"
                style={{
                  display: 'block',
                  textAlign: 'center',
                  padding: '0.9rem',
                  backgroundColor: 'transparent',
                  color: '#888',
                  border: '1px solid #444',
                  textDecoration: 'none',
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                Customize This Design →
              </Link>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div style={{ marginTop: '5rem', paddingTop: '3rem', borderTop: '1px solid #222' }}>
            <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.8rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '2rem' }}>
              You May Also Like
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
              {related.map((rp) => (
                <Link key={rp.id} to="/products/$productId" params={{ productId: rp.id.toString() }} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div style={{ backgroundColor: '#111', border: '1px solid #222', overflow: 'hidden' }}>
                    <div style={{ aspectRatio: '4/5', overflow: 'hidden', backgroundColor: '#1a1a1a' }}>
                      <img src={rp.image} alt={rp.name} onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder.png' }} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ padding: '1rem' }}>
                      <h3 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1rem', margin: '0 0 0.25rem' }}>{rp.name}</h3>
                      <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.9rem' }}>₱{rp.price.toLocaleString()}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
