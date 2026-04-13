import { useState } from 'react'
import { addToCart } from '@/lib/cart'
import products from '@/data/products'

export function BuyButton({
  productId,
  size = 'M',
  color,
  quantity = 1,
  className = '',
}: {
  productId: number
  size?: string
  color?: string
  quantity?: number
  className?: string
}) {
  const [added, setAdded] = useState(false)

  const handleClick = () => {
    const product = products.find((p) => p.id === productId)
    if (!product) return
    const selectedColor = color ?? product.colors[0] ?? 'Black'
    addToCart(
      { id: product.id, name: product.name, price: product.price, image: product.image },
      size,
      selectedColor,
      quantity
    )
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <button
      onClick={handleClick}
      className={`px-6 py-2 rounded-lg font-semibold transition-all ${className}`}
      style={{
        backgroundColor: added ? '#333' : '#FFFFFF',
        color: '#000000',
        fontFamily: 'Montserrat, sans-serif',
        border: '2px solid #FFFFFF',
      }}
    >
      {added ? 'Added!' : 'Add to Cart'}
    </button>
  )
}
