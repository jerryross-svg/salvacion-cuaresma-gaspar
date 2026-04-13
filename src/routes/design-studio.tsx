import { useState, useRef } from 'react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/design-studio')({
  component: DesignStudioPage,
})

const fabricOptions = [
  { value: 'cotton', label: '100% Combed Cotton' },
  { value: 'poly-cotton', label: 'Poly-Cotton Blend (50/50)' },
  { value: 'fleece', label: 'French Terry Fleece' },
  { value: 'ripstop', label: 'Ripstop Twill' },
]

const gsmOptions = [150, 180, 220, 260, 300, 320]
const colorOptions = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Charcoal', hex: '#333333' },
  { name: 'Dark Gray', hex: '#555555' },
  { name: 'Olive', hex: '#4A4A2A' },
  { name: 'Navy', hex: '#0A0A2A' },
  { name: 'Maroon', hex: '#3A0A0A' },
  { name: 'Cream', hex: '#F5F0E8' },
]
const sizeOptions = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const garmentTypes = ['T-Shirt', 'Hoodie', 'Jacket', 'Polo', 'Jogger Pants']

function DesignStudioPage() {
  const [garmentType, setGarmentType] = useState('T-Shirt')
  const [fabric, setFabric] = useState('cotton')
  const [gsm, setGsm] = useState(180)
  const [color, setColor] = useState(colorOptions[0])
  const [sizes, setSizes] = useState<string[]>(['M'])
  const [customText, setCustomText] = useState('YOUR TEXT')
  const [artworkBase64, setArtworkBase64] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const [ordered, setOrdered] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const toggleSize = (size: string) => {
    setSizes((prev) => prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size])
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setArtworkBase64(ev.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleSave = () => {
    const design = { garmentType, fabric, gsm, color: color.name, sizes, customText, artworkBase64, savedAt: new Date().toISOString() }
    localStorage.setItem('strv_saved_design', JSON.stringify(design))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleOrder = () => {
    handleSave()
    setOrdered(true)
    setTimeout(() => setOrdered(false), 3000)
  }

  const textColor = color.hex === '#FFFFFF' || color.hex === '#F5F0E8' || color.hex === '#E5E5E5' ? '#000000' : '#FFFFFF'

  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh', color: '#fff' }}>
      {/* Header */}
      <div style={{ borderBottom: '1px solid #222', padding: '3rem 1.5rem 2rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#888', marginBottom: '0.5rem' }}>
            Customize
          </div>
          <h1 style={{ fontFamily: 'Oswald, sans-serif', fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: 700, textTransform: 'uppercase', margin: 0 }}>
            Design Studio
          </h1>
          <p style={{ fontFamily: 'Montserrat, sans-serif', color: '#888', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            Create your custom STRV piece. Upload artwork, choose your options, and order directly.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '3rem 1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
        {/* Garment Preview */}
        <div style={{ position: 'sticky', top: '80px', alignSelf: 'start' }}>
          <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888', marginBottom: '1rem' }}>
            Preview
          </div>
          <div style={{ backgroundColor: color.hex, border: '1px solid #333', borderRadius: '4px', padding: '3rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px', position: 'relative', transition: 'background-color 0.3s' }}>
            {/* Garment Shape Simulation */}
            <div style={{ width: '200px', height: '240px', backgroundColor: color.hex === '#000000' ? '#111' : 'rgba(0,0,0,0.08)', border: `2px solid ${textColor === '#FFFFFF' ? '#444' : '#ccc'}`, borderRadius: '8px 8px 4px 4px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '1rem' }}>
              {/* STRV small logo top-left */}
              <div style={{ position: 'absolute', top: '12px', left: '16px', fontFamily: 'Oswald, sans-serif', fontSize: '0.7rem', fontWeight: 700, color: textColor, opacity: 0.6 }}>STRV</div>
              {/* Uploaded artwork */}
              {artworkBase64 ? (
                <img src={artworkBase64} alt="Custom artwork" style={{ width: '80px', height: '80px', objectFit: 'contain', marginBottom: '12px' }} />
              ) : (
                <div style={{ width: '80px', height: '80px', border: `1px dashed ${textColor === '#FFFFFF' ? '#555' : '#bbb'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px', color: textColor, opacity: 0.4, fontSize: '0.65rem', textAlign: 'center', fontFamily: 'Montserrat, sans-serif' }}>
                  Artwork<br />Here
                </div>
              )}
              <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 700, color: textColor, textAlign: 'center', letterSpacing: '0.05em', maxWidth: '140px', wordBreak: 'break-word' }}>
                {customText || 'YOUR TEXT'}
              </div>
            </div>
            <div style={{ marginTop: '1rem', fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', color: '#888' }}>
              {garmentType} · {color.name}
            </div>
          </div>

          {/* Design Summary */}
          <div style={{ marginTop: '1.5rem', backgroundColor: '#111', border: '1px solid #222', padding: '1.25rem' }}>
            <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Design Summary</div>
            {[
              { label: 'Garment', value: garmentType },
              { label: 'Fabric', value: fabricOptions.find(f => f.value === fabric)?.label ?? fabric },
              { label: 'GSM', value: `${gsm}g/m²` },
              { label: 'Color', value: color.name },
              { label: 'Sizes', value: sizes.length > 0 ? sizes.join(', ') : 'None selected' },
            ].map((row) => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', color: '#888' }}>{row.label}</span>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', color: '#FFFFFF' }}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div>
          {/* Garment Type */}
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888', display: 'block', marginBottom: '0.75rem' }}>Garment Type</label>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {garmentTypes.map((g) => (
                <button key={g} onClick={() => setGarmentType(g)} style={{ padding: '0.5rem 1rem', backgroundColor: garmentType === g ? '#FFFFFF' : 'transparent', color: garmentType === g ? '#000' : '#FFFFFF', border: garmentType === g ? '2px solid #FFFFFF' : '1px solid #444', cursor: 'pointer', fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', fontWeight: 600, transition: 'all 0.15s' }}>
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Upload Artwork */}
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888', display: 'block', marginBottom: '0.75rem' }}>Upload Artwork</label>
            <input type="file" ref={fileRef} accept="image/*" onChange={handleFileUpload} style={{ display: 'none' }} />
            <button onClick={() => fileRef.current?.click()} style={{ padding: '0.75rem 1.5rem', backgroundColor: 'transparent', color: '#FFFFFF', border: '1px dashed #555', cursor: 'pointer', fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', fontWeight: 600, width: '100%', textAlign: 'center', transition: 'border-color 0.2s' }}>
              {artworkBase64 ? '✓ Artwork Uploaded — Click to Change' : '+ Click to Upload Artwork (PNG, JPG, SVG)'}
            </button>
            {artworkBase64 && (
              <button onClick={() => setArtworkBase64(null)} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', marginTop: '0.5rem' }}>Remove artwork</button>
            )}
          </div>

          {/* Custom Text */}
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888', display: 'block', marginBottom: '0.75rem' }}>Custom Text</label>
            <input
              type="text"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Enter your text"
              maxLength={30}
              style={{ width: '100%', padding: '0.75rem 1rem', backgroundColor: '#111', border: '1px solid #333', color: '#FFFFFF', fontFamily: 'Montserrat, sans-serif', fontSize: '0.9rem', outline: 'none' }}
            />
          </div>

          {/* Fabric */}
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888', display: 'block', marginBottom: '0.75rem' }}>Fabric Type</label>
            <select
              value={fabric}
              onChange={(e) => setFabric(e.target.value)}
              style={{ width: '100%', padding: '0.75rem 1rem', backgroundColor: '#111', border: '1px solid #333', color: '#FFFFFF', fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', outline: 'none', cursor: 'pointer' }}
            >
              {fabricOptions.map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
          </div>

          {/* GSM */}
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888', display: 'block', marginBottom: '0.75rem' }}>
              GSM (Weight): <span style={{ color: '#FFFFFF' }}>{gsm}g/m²</span>
            </label>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {gsmOptions.map((g) => (
                <button key={g} onClick={() => setGsm(g)} style={{ padding: '0.4rem 0.9rem', backgroundColor: gsm === g ? '#FFFFFF' : 'transparent', color: gsm === g ? '#000' : '#FFFFFF', border: gsm === g ? '2px solid #FFFFFF' : '1px solid #444', cursor: 'pointer', fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', fontWeight: 600, transition: 'all 0.15s' }}>
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888', display: 'block', marginBottom: '0.75rem' }}>
              Color: <span style={{ color: '#FFFFFF' }}>{color.name}</span>
            </label>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {colorOptions.map((c) => (
                <button key={c.name} onClick={() => setColor(c)} title={c.name} style={{ width: '36px', height: '36px', backgroundColor: c.hex, border: color.name === c.name ? '3px solid #FFFFFF' : '1px solid #555', cursor: 'pointer', borderRadius: '50%', transition: 'all 0.15s' }} />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div style={{ marginBottom: '2.5rem' }}>
            <label style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888', display: 'block', marginBottom: '0.75rem' }}>Sizes (Select all that apply)</label>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {sizeOptions.map((s) => (
                <button key={s} onClick={() => toggleSize(s)} style={{ padding: '0.5rem 1rem', backgroundColor: sizes.includes(s) ? '#FFFFFF' : 'transparent', color: sizes.includes(s) ? '#000' : '#FFFFFF', border: sizes.includes(s) ? '2px solid #FFFFFF' : '1px solid #444', cursor: 'pointer', fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', fontWeight: 600, transition: 'all 0.15s' }}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {ordered && (
              <div style={{ padding: '1rem', backgroundColor: '#111', border: '1px solid #333', fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', color: '#aaa', textAlign: 'center' }}>
                ✓ Design saved! Redirecting to checkout...
              </div>
            )}
            <button
              onClick={handleSave}
              style={{ padding: '1rem', backgroundColor: '#FFFFFF', color: '#000', border: 'none', cursor: 'pointer', fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'background-color 0.2s' }}
            >
              {saved ? '✓ Design Saved!' : 'Save Design'}
            </button>
            <button
              onClick={handleOrder}
              style={{ padding: '1rem', backgroundColor: 'transparent', color: '#FFFFFF', border: '2px solid #FFFFFF', cursor: 'pointer', fontFamily: 'Oswald, sans-serif', fontSize: '1rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}
            >
              Order This Design
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
