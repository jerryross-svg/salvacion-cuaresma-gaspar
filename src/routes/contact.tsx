import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required'
    if (!form.subject.trim()) e.subject = 'Subject is required'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    setSubmitted(true)
  }

  const inputStyle = (field: string): React.CSSProperties => ({
    width: '100%',
    padding: '0.85rem 1rem',
    backgroundColor: '#111',
    border: errors[field] ? '1px solid #CC3333' : '1px solid #333',
    color: '#FFFFFF',
    fontFamily: 'Montserrat, sans-serif',
    fontSize: '0.9rem',
    outline: 'none',
    boxSizing: 'border-box',
  })

  const labelStyle: React.CSSProperties = {
    fontFamily: 'Montserrat, sans-serif',
    fontSize: '0.75rem',
    fontWeight: 600,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: '#888',
    display: 'block',
    marginBottom: '0.5rem',
  }

  const errorStyle: React.CSSProperties = {
    fontFamily: 'Montserrat, sans-serif',
    fontSize: '0.75rem',
    color: '#CC5555',
    marginTop: '0.35rem',
  }

  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh', color: '#fff' }}>
      {/* Header */}
      <div style={{ borderBottom: '1px solid #222', padding: '3rem 1.5rem 2rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#888', marginBottom: '0.5rem' }}>Get in Touch</div>
          <h1 style={{ fontFamily: 'Oswald, sans-serif', fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: 700, textTransform: 'uppercase', margin: 0 }}>Contact Us</h1>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '4rem 1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
        {/* Contact Info */}
        <div>
          <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.5rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '2rem' }}>Let's Connect</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
            <div>
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888', marginBottom: '0.4rem' }}>Email</div>
              <a href="mailto:hello@strv.ph" style={{ fontFamily: 'Montserrat, sans-serif', color: '#FFFFFF', textDecoration: 'none', fontSize: '0.95rem' }}>hello@strv.ph</a>
            </div>
            <div>
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888', marginBottom: '0.4rem' }}>Location</div>
              <p style={{ fontFamily: 'Montserrat, sans-serif', color: '#ccc', fontSize: '0.9rem', margin: 0, lineHeight: 1.6 }}>Cubao, Quezon City<br />Metro Manila, Philippines</p>
            </div>
            <div>
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888', marginBottom: '0.4rem' }}>Hours</div>
              <p style={{ fontFamily: 'Montserrat, sans-serif', color: '#ccc', fontSize: '0.9rem', margin: 0, lineHeight: 1.6 }}>Mon – Fri: 9am – 6pm PHT<br />Sat: 10am – 3pm PHT</p>
            </div>
          </div>

          <div>
            <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888', marginBottom: '1rem' }}>Follow Us</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { platform: 'Instagram', handle: '@strv.ph', href: '#' },
                { platform: 'Facebook', handle: 'STRV Philippine Streetwear', href: '#' },
                { platform: 'TikTok', handle: '@strvph', href: '#' },
                { platform: 'Twitter / X', handle: '@strvph', href: '#' },
              ].map((social) => (
                <a key={social.platform} href={social.href} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
                  <div style={{ width: '36px', height: '36px', backgroundColor: '#111', border: '1px solid #333', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Oswald, sans-serif', fontSize: '0.65rem', fontWeight: 700, color: '#FFFFFF' }}>
                    {social.platform[0]}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', color: '#888' }}>{social.platform}</div>
                    <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', color: '#FFFFFF' }}>{social.handle}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          {submitted ? (
            <div style={{ backgroundColor: '#111', border: '1px solid #333', padding: '3rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>✉️</div>
              <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.8rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.75rem' }}>Message Sent!</h2>
              <p style={{ fontFamily: 'Montserrat, sans-serif', color: '#aaa', lineHeight: 1.7 }}>
                Salamat, {form.name}! We'll get back to you within 1–2 business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={labelStyle}>Name</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Juan dela Cruz" style={inputStyle('name')} />
                {errors.name && <div style={errorStyle}>{errors.name}</div>}
              </div>
              <div>
                <label style={labelStyle}>Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="juan@email.com" style={inputStyle('email')} />
                {errors.email && <div style={errorStyle}>{errors.email}</div>}
              </div>
              <div>
                <label style={labelStyle}>Subject</label>
                <input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Order inquiry, design collab, etc." style={inputStyle('subject')} />
                {errors.subject && <div style={errorStyle}>{errors.subject}</div>}
              </div>
              <div>
                <label style={labelStyle}>Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Your message here..."
                  rows={6}
                  style={{ ...inputStyle('message'), resize: 'vertical' as const }}
                />
                {errors.message && <div style={errorStyle}>{errors.message}</div>}
              </div>
              <button
                type="submit"
                style={{ padding: '1rem', backgroundColor: '#FFFFFF', color: '#000000', border: 'none', cursor: 'pointer', fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
