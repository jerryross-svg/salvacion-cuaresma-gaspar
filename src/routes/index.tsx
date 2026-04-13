import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const featured = products.filter((p) => p.featured)

  return (
    <div style={{ backgroundColor: '#000', color: '#fff' }}>
      {/* Hero Section */}
      <section style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '4rem 1.5rem', background: 'linear-gradient(180deg, #000 0%, #121212 100%)', borderBottom: '1px solid #222' }}>
        <div style={{ maxWidth: '800px' }}>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#888', marginBottom: '1.5rem' }}>
            Philippine Streetwear
          </div>
          <h1 style={{ fontFamily: 'Oswald, sans-serif', fontSize: 'clamp(3rem, 8vw, 7rem)', fontWeight: 700, lineHeight: 1, letterSpacing: '-0.01em', margin: '0 0 1.5rem', textTransform: 'uppercase' }}>
            CREATE WITHOUT<br />BOUNDARIES.
          </h1>
          <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '1.1rem', color: '#aaa', maxWidth: '500px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            Born in the streets of Manila. Designed for those who dare to express. Premium Filipino streetwear for the culture.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              to="/shop"
              style={{ display: 'inline-block', backgroundColor: '#FFFFFF', color: '#000000', padding: '0.9rem 2.5rem', fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none', transition: 'all 0.2s' }}
            >
              Shop Originals
            </Link>
            <Link
              to="/design-studio"
              style={{ display: 'inline-block', backgroundColor: 'transparent', color: '#FFFFFF', padding: '0.9rem 2.5rem', fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none', border: '2px solid #FFFFFF', transition: 'all 0.2s' }}
            >
              Design Your Own
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section style={{ padding: '5rem 1.5rem', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#888', marginBottom: '0.75rem' }}>
            New Drop
          </div>
          <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, textTransform: 'uppercase', margin: 0 }}>
            Featured Collection
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
          {featured.map((product) => (
            <Link
              key={product.id}
              to="/products/$productId"
              params={{ productId: product.id.toString() }}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div style={{ backgroundColor: '#111', border: '1px solid #222', overflow: 'hidden', transition: 'border-color 0.2s' }}>
                <div style={{ aspectRatio: '4/5', overflow: 'hidden', backgroundColor: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder.png' }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '1.25rem' }}>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#888', marginBottom: '0.4rem' }}>
                    {product.category}
                  </div>
                  <h3 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.2rem', fontWeight: 600, margin: '0 0 0.5rem' }}>
                    {product.name}
                  </h3>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1.1rem' }}>
                    ₱{product.price.toLocaleString()}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link
            to="/shop"
            style={{ display: 'inline-block', border: '2px solid #FFFFFF', color: '#FFFFFF', padding: '0.8rem 2.5rem', fontFamily: 'Oswald, sans-serif', fontSize: '0.95rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}
          >
            View All Products
          </Link>
        </div>
      </section>

      {/* About Teaser */}
      <section style={{ backgroundColor: '#111', borderTop: '1px solid #222', borderBottom: '1px solid #222', padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#888', marginBottom: '0.75rem' }}>
              Our Story
            </div>
            <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 700, textTransform: 'uppercase', margin: '0 0 1.25rem' }}>
              Born from the Culture
            </h2>
            <p style={{ fontFamily: 'Montserrat, sans-serif', color: '#aaa', lineHeight: 1.8, marginBottom: '1.5rem' }}>
              STRV started as a dream in a small sari-sari store in Cubao. Inspired by the raw energy of Filipino hip-hop, we set out to create streetwear that tells our story — not someone else's.
            </p>
            <Link
              to="/about"
              style={{ display: 'inline-block', color: '#FFFFFF', textDecoration: 'none', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', borderBottom: '1px solid #FFFFFF', paddingBottom: '2px' }}
            >
              Read Our Story →
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {[{ num: '2019', label: 'Founded' }, { num: '10K+', label: 'Community Members' }, { num: '6', label: 'Collections' }, { num: '100%', label: 'Filipino Made' }].map((stat) => (
              <div key={stat.label} style={{ backgroundColor: '#000', border: '1px solid #333', padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '2rem', fontWeight: 700 }}>{stat.num}</div>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.25rem' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publish to Earn Banner */}
      <section style={{ padding: '4rem 1.5rem', textAlign: 'center', background: 'linear-gradient(135deg, #111 0%, #000 100%)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#888', marginBottom: '0.75rem' }}>
            Creator Program
          </div>
          <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, textTransform: 'uppercase', margin: '0 0 1rem' }}>
            Publish to Earn
          </h2>
          <p style={{ fontFamily: 'Montserrat, sans-serif', color: '#aaa', lineHeight: 1.8, marginBottom: '2rem' }}>
            Upload your designs to the STRV marketplace and earn 10% commission on every sale. Join hundreds of Filipino designers turning their art into income.
          </p>
          <Link
            to="/community"
            style={{ display: 'inline-block', backgroundColor: '#FFFFFF', color: '#000000', padding: '0.9rem 2.5rem', fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}
          >
            Join the Community
          </Link>
        </div>
      </section>
    </div>
  )
}
