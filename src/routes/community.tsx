import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/community')({
  component: CommunityPage,
})

const sampleDesigns = [
  { id: 1, title: 'Manila Nights', designer: 'Kuya_Des', sales: 42, earnings: '₱3,780', category: 'T-Shirt', color: '#1a1a2e' },
  { id: 2, title: 'Bayanihan', designer: 'StreetArtPH', sales: 88, earnings: '₱7,920', category: 'Hoodie', color: '#2a1a1a' },
  { id: 3, title: 'Jeepney Drip', designer: 'JeepneyStyle', sales: 31, earnings: '₱2,790', category: 'T-Shirt', color: '#1a2a1a' },
  { id: 4, title: 'Baybayin Flow', designer: 'ScriptKing', sales: 65, earnings: '₱5,850', category: 'Jacket', color: '#1a1a1a' },
  { id: 5, title: 'EDSA Chronicles', designer: 'MetroMnl', sales: 19, earnings: '₱1,710', category: 'T-Shirt', color: '#2a2a1a' },
  { id: 6, title: 'Pasig Punk', designer: 'RiverRat_PH', sales: 54, earnings: '₱4,860', category: 'Hoodie', color: '#1a1a2a' },
]

const spotlightDesigners = [
  { name: 'Kuya_Des', location: 'Marikina', totalSales: 142, bio: 'Urban artist turned streetwear designer. Inspired by Manila\'s underground scene.', badge: 'Top Earner' },
  { name: 'StreetArtPH', location: 'Quezon City', totalSales: 210, bio: 'Mural painter bringing Filipino street art to wearable form.', badge: 'Rising Star' },
  { name: 'ScriptKing', location: 'Cebu', totalSales: 98, bio: 'Baybayin calligrapher fusing ancient script with modern streetwear aesthetics.', badge: 'Community Fave' },
]

function CommunityPage() {
  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh', color: '#fff' }}>
      {/* Hero */}
      <section style={{ padding: '5rem 1.5rem', textAlign: 'center', borderBottom: '1px solid #222', background: 'linear-gradient(180deg, #111 0%, #000 100%)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#888', marginBottom: '1rem' }}>
            Creator Program
          </div>
          <h1 style={{ fontFamily: 'Oswald, sans-serif', fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: 700, textTransform: 'uppercase', margin: '0 0 1.5rem', lineHeight: 1 }}>
            PUBLISH<br />TO EARN
          </h1>
          <p style={{ fontFamily: 'Montserrat, sans-serif', color: '#aaa', fontSize: '1rem', lineHeight: 1.8, maxWidth: '600px', margin: '0 auto 2rem' }}>
            Upload your original designs to the STRV marketplace and earn <strong style={{ color: '#FFFFFF' }}>10% commission</strong> on every sale. No upfront cost. No inventory. Just your creativity turning into income.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', maxWidth: '500px', margin: '0 auto 2.5rem' }}>
            {[{ num: '₱0', label: 'Upfront Cost' }, { num: '10%', label: 'Commission Rate' }, { num: '24hr', label: 'Payout Time' }].map((stat) => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.8rem', fontWeight: 700 }}>{stat.num}</div>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.7rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{stat.label}</div>
              </div>
            ))}
          </div>
          <Link
            to="/design-studio"
            style={{ display: 'inline-block', backgroundColor: '#FFFFFF', color: '#000000', padding: '0.9rem 2.5rem', fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}
          >
            Upload Your Design
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '4rem 1.5rem', borderBottom: '1px solid #222' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '2rem', fontWeight: 700, textTransform: 'uppercase', textAlign: 'center', marginBottom: '3rem' }}>How It Works</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
            {[
              { step: '01', title: 'Design', desc: 'Use our Design Studio to create or upload your original artwork.' },
              { step: '02', title: 'Publish', desc: 'Submit your design for review. Approved designs go live in 24 hours.' },
              { step: '03', title: 'Sell', desc: 'STRV handles production, shipping, and customer service.' },
              { step: '04', title: 'Earn', desc: 'Get 10% of every sale paid out to your GCash within 24 hours.' },
            ].map((item) => (
              <div key={item.step} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '3rem', fontWeight: 700, color: '#333', marginBottom: '0.5rem' }}>{item.step}</div>
                <h3 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.2rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>{item.title}</h3>
                <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', color: '#888', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Design Gallery */}
      <section style={{ padding: '4rem 1.5rem', borderBottom: '1px solid #222' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
            <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '2rem', fontWeight: 700, textTransform: 'uppercase', margin: 0 }}>
              Community Designs
            </h2>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', color: '#888' }}>Trending this week</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {sampleDesigns.map((design) => (
              <div key={design.id} style={{ backgroundColor: '#111', border: '1px solid #222', overflow: 'hidden' }}>
                <div style={{ aspectRatio: '4/5', backgroundColor: design.color, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.5rem', fontWeight: 700, color: '#FFFFFF', opacity: 0.9 }}>{design.title}</div>
                    <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.7rem', color: '#FFFFFF', opacity: 0.5, marginTop: '0.25rem' }}>STRV Community Design</div>
                  </div>
                  <div style={{ position: 'absolute', top: '10px', left: '10px', backgroundColor: '#FFFFFF', color: '#000', padding: '3px 8px', fontFamily: 'Montserrat, sans-serif', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    {design.category}
                  </div>
                </div>
                <div style={{ padding: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h3 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 600, margin: '0 0 0.2rem' }}>{design.title}</h3>
                      <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', color: '#888' }}>by @{design.designer}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.7rem', color: '#888' }}>{design.sales} sales</div>
                      <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', fontWeight: 700, color: '#FFFFFF' }}>{design.earnings} earned</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Designer Spotlight */}
      <section style={{ padding: '4rem 1.5rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '2rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '2rem' }}>
            Designer Spotlight
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {spotlightDesigners.map((d) => (
              <div key={d.name} style={{ backgroundColor: '#111', border: '1px solid #222', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div style={{ width: '48px', height: '48px', backgroundColor: '#333', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Oswald, sans-serif', fontSize: '1.2rem', fontWeight: 700 }}>
                    {d.name[0].toUpperCase()}
                  </div>
                  <span style={{ backgroundColor: '#FFFFFF', color: '#000', padding: '3px 10px', fontFamily: 'Montserrat, sans-serif', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    {d.badge}
                  </span>
                </div>
                <h3 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.1rem', fontWeight: 600, margin: '0 0 0.2rem' }}>@{d.name}</h3>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', color: '#888', marginBottom: '0.75rem' }}>{d.location} · {d.totalSales} total sales</div>
                <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', color: '#aaa', lineHeight: 1.6, margin: 0 }}>{d.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
