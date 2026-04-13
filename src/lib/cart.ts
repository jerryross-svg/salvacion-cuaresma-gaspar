export interface CartItem {
  id: string
  productId: number
  name: string
  price: number
  size: string
  color: string
  quantity: number
  image: string
}

const CART_KEY = 'strv_cart'

export function getCart(): CartItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(CART_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveCart(cart: CartItem[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(CART_KEY, JSON.stringify(cart))
}

export function addToCart(
  product: { id: number; name: string; price: number; image: string },
  size: string,
  color: string,
  quantity: number = 1
): void {
  const cart = getCart()
  const itemId = `${product.id}-${size}-${color}`
  const existing = cart.find((item) => item.id === itemId)
  if (existing) {
    existing.quantity += quantity
  } else {
    cart.push({
      id: itemId,
      productId: product.id,
      name: product.name,
      price: product.price,
      size,
      color,
      quantity,
      image: product.image,
    })
  }
  saveCart(cart)
  window.dispatchEvent(new Event('cart-updated'))
}

export function removeFromCart(id: string): void {
  const cart = getCart().filter((item) => item.id !== id)
  saveCart(cart)
  window.dispatchEvent(new Event('cart-updated'))
}

export function updateQuantity(id: string, quantity: number): void {
  const cart = getCart()
  const item = cart.find((i) => i.id === id)
  if (item) {
    item.quantity = Math.max(1, quantity)
    saveCart(cart)
    window.dispatchEvent(new Event('cart-updated'))
  }
}

export function clearCart(): void {
  saveCart([])
  window.dispatchEvent(new Event('cart-updated'))
}

export function getCartCount(): number {
  return getCart().reduce((sum, item) => sum + item.quantity, 0)
}

export function getCartTotal(): number {
  return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0)
}
