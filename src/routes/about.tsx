import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

const timeline = [
  { year: '2019', event: 'STRV Founded in Cubao, Quezon City. First 50 tees sold in 3 days at a pop-up.' },
  { year: '2020', event: 'Launched online store during the pandemic. Community grew to 2,000+ followers.' },
  { year: '2021', event: 'Collaborated with 10 local Filipino hip-hop artists for a limited capsule collection.' },
  { year: '2022', event: 'Introduced the Design Studio — empowering community members to publish original designs.' },
  { year: '2023', event: 'Expanded to Cebu and Davao pop-ups. Hit 5,000 orders milestone.' },
  { year: '2024', event: 'Launched Publish to Earn program. 100+ designers joined in the first month.' },
]

const values = [
  { icon: '🇵🇭', title: 'Filipino First', desc: 'Every design is rooted in Philippine culture, history, and urban identity. We celebrate being Filipino, not despite it — because of it.' },
  { icon: '🎨', title: 'Create Freely', desc: 'We believe in the power of self-expression. Our platform exists to amplify Filipino creativity, not gatekeep it.' },
  { icon: '🤝', title: 'Community-Driven', desc: 'STRV is not just a brand — it\'s a movement. Designers, buyers, and culture-makers all shape what STRV is.' },
  { icon: '✊', title: 'Quality Over Hype', desc: 'We source premium fabrics and produce locally. Every piece is built to last, not just built to flex.' },
]

const team = [
  { name: 'Marcus Reyes', role: 'Founder & Creative Director', location: 'Quezon City' },
  { name: 'Jessa Tan', role: 'Head of Community', location: 'Makati' },
  { name: 'Paolo Santos', role: 'Lead Designer', location: 'Cubao' },
  { name: 'Aira Cruz', role: 'Operations Manager', location: 'Pasig' },
]

function AboutPage() {
  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh', color: '#fff' }}>
      {/* Hero */}
      <section style={{ padding: '5rem 1.5rem', textAlign: 'center', borderBottom: '1px solid #222', background: 'linear-gradient(180deg, #111 0%, #000 100%)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#888', marginBottom: '1rem' }}>Our Story</div>
          <h1 style={{ fontFamily: 'Oswald, sans-serif', fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: 700, textTransform: 'uppercase', margin: '0 0 1.5rem', lineHeight: 1 }}>
            Born from<br />the Streets
          </h1>
          <p style={{ fontFamily: 'Montserrat, sans-serif', color: '#aaa', fontSize: '1rem', lineHeight: 1.8 }}>
            STRV was born in a cramped apartment in Cubao, Quezon City in 2019. A group of friends obsessed with Filipino hip-hop, street art, and self-expression decided to create what they couldn't find in stores — streetwear that felt genuinely Filipino.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section style={{ padding: '5rem 1.5rem', borderBottom: '1px solid #222' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p style={{ fontFamily: 'Montserrat, sans-serif', color: '#ccc', fontSize: '1rem', lineHeight: 2, marginBottom: '1.5rem' }}>
            The name STRV — derived from "Strive" — embodies the hustle of every Filipino chasing their dreams. We started with a heat press, a secondhand sewing machine, and a dream. The first collection was 50 hand-printed black tees sold at an alley pop-up in Cubao. They sold out in 3 days.
          </p>
          <p style={{ fontFamily: 'Montserrat, sans-serif', color: '#ccc', fontSize: '1rem', lineHeight: 2, marginBottom: '1.5rem' }}>
            Since then, STRV has grown into a community of thousands — designers, artists, musicians, students, and everyday Filipinos who believe in the power of authentic self-expression. We've collaborated with local hip-hop artists, mounted pop-ups across Luzon, Visayas, and Mindanao, and built a platform where Filipino designers can turn their art into income.
          </p>
          <p style={{ fontFamily: 'Montserrat, sans-serif', color: '#ccc', fontSize: '1rem', lineHeight: 2 }}>
            We remain committed to sourcing premium materials, producing locally, and keeping Filipino culture at the center of everything we do. STRV is not just a clothing brand. It's a movement.
          </p>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: '5rem 1.5rem', borderBottom: '1px solid #222', backgroundColor: '#111' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '2.5rem', fontWeight: 700, textTransform: 'uppercase', textAlign: 'center', marginBottom: '3rem' }}>
            What We Stand For
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
            {values.map((v) => (
              <div key={v.title} style={{ backgroundColor: '#000', border: '1px solid #222', padding: '2rem' }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{v.icon}</div>
                <h3 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.2rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.75rem' }}>{v.title}</h3>
                <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', color: '#aaa', lineHeight: 1.7, margin: 0 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: '5rem 1.5rem', borderBottom: '1px solid #222' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '2.5rem', fontWeight: 700, textTransform: 'uppercase', textAlign: 'center', marginBottom: '3rem' }}>
            The STRV Timeline
          </h2>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: '60px', top: 0, bottom: 0, width: '1px', backgroundColor: '#333' }} />
            {timeline.map((item) => (
              <div key={item.year} style={{ display: 'flex', gap: '2rem', marginBottom: '2.5rem', alignItems: 'flex-start' }}>
                <div style={{ width: '60px', flexShrink: 0, textAlign: 'right' }}>
                  <span style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 700, color: '#FFFFFF' }}>{item.year}</span>
                </div>
                <div style={{ width: '16px', height: '16px', backgroundColor: '#FFFFFF', borderRadius: '50%', flexShrink: 0, marginTop: '3px', position: 'relative', zIndex: 1 }} />
                <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.9rem', color: '#aaa', lineHeight: 1.7, margin: 0 }}>{item.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '5rem 1.5rem', backgroundColor: '#111' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '2.5rem', fontWeight: 700, textTransform: 'uppercase', textAlign: 'center', marginBottom: '3rem' }}>
            The Team
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {team.map((member) => (
              <div key={member.name} style={{ textAlign: 'center' }}>
                <div style={{ width: '80px', height: '80px', backgroundColor: '#333', borderRadius: '50%', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Oswald, sans-serif', fontSize: '1.5rem', fontWeight: 700 }}>
                  {member.name[0]}
                </div>
                <h3 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 600, margin: '0 0 0.25rem' }}>{member.name}</h3>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', color: '#888', marginBottom: '0.2rem' }}>{member.role}</div>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.7rem', color: '#555' }}>{member.location}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
