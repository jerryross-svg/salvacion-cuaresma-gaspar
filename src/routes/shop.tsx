import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'
import { addToCart } from '@/lib/cart'

export const Route = createFileRoute('/shop')({
  component: ShopPage,
})

const categories = ['All', 'T-Shirts', 'Hoodies', 'Bottoms', 'Jackets', 'Accessories']

function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [addedId, setAddedId] = useState<number | null>(null)

  const filtered = activeCategory === 'All' ? products : products.filter((p) => p.category === activeCategory)

  const handleAddToCart = (e: React.MouseEvent, product: typeof products[0]) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart({ id: product.id, name: product.name, price: product.price, image: product.image }, product.sizes[1] ?? 'M', product.colors[0] ?? 'Black')
    setAddedId(product.id)
    setTimeout(() => setAddedId(null), 1500)
  }

  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh', color: '#fff' }}>
      {/* Header */}
      <div style={{ borderBottom: '1px solid #222', padding: '3rem 1.5rem 2rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#888', marginBottom: '0.5rem' }}>
            All Products
          </div>
          <h1 style={{ fontFamily: 'Oswald, sans-serif', fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: 700, textTransform: 'uppercase', margin: 0 }}>
            STRV Collection
          </h1>
        </div>
      </div>

      {/* Category Filter */}
      <div style={{ borderBottom: '1px solid #222', padding: '0 1.5rem', overflowX: 'auto' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', gap: '0' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '1rem 1.25rem',
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: activeCategory === cat ? '#FFFFFF' : '#666',
                borderBottom: activeCategory === cat ? '2px solid #FFFFFF' : '2px solid transparent',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {filtered.map((product) => (
            <div
              key={product.id}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ backgroundColor: '#111', border: '1px solid #222', overflow: 'hidden', position: 'relative', transition: 'border-color 0.2s', borderColor: hoveredId === product.id ? '#444' : '#222' }}
            >
              <Link to="/products/$productId" params={{ productId: product.id.toString() }} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{ aspectRatio: '4/5', overflow: 'hidden', backgroundColor: '#1a1a1a', position: 'relative' }}>
                  <img
                    src={hoveredId === product.id && product.backImage ? product.backImage : product.image}
                    alt={product.name}
                    onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder.png' }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 0.3s' }}
                  />
                  {product.featured && (
                    <div style={{ position: 'absolute', top: '12px', left: '12px', backgroundColor: '#FFFFFF', color: '#000000', padding: '4px 10px', fontFamily: 'Montserrat, sans-serif', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                      Featured
                    </div>
                  )}
                </div>
                <div style={{ padding: '1.25rem' }}>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#666', marginBottom: '0.35rem' }}>
                    {product.category}
                  </div>
                  <h3 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.1rem', fontWeight: 600, margin: '0 0 0.5rem', color: '#FFFFFF' }}>
                    {product.name}
                  </h3>
                  <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', color: '#888', margin: '0 0 0.75rem', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {product.shortDescription}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#FFFFFF' }}>
                      ₱{product.price.toLocaleString()}
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {product.sizes.slice(0, 4).map((s) => (
                        <span key={s} style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.6rem', color: '#666', border: '1px solid #333', padding: '2px 5px' }}>{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
              <div style={{ padding: '0 1.25rem 1.25rem' }}>
                <button
                  onClick={(e) => handleAddToCart(e, product)}
                  style={{
                    width: '100%',
                    padding: '0.65rem',
                    backgroundColor: addedId === product.id ? '#333' : '#FFFFFF',
                    color: '#000000',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'Montserrat, sans-serif',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    transition: 'background-color 0.2s',
                  }}
                >
                  {addedId === product.id ? 'Added!' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '5rem 0', color: '#555' }}>
            <p style={{ fontFamily: 'Montserrat, sans-serif' }}>No products in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}
