import { findPromoCode } from '../data/promoCodes'

export function calculateCartTotals(cartItems, products, promoCode) {
  const productMap = new Map(products.map((product) => [Number(product.id), product]))
  const lines = cartItems
    .map((item) => {
      const product = productMap.get(Number(item.id))
      if (!product) return null
      return {
        ...product,
        quantity: item.quantity,
        lineTotal: product.price * item.quantity,
      }
    })
    .filter(Boolean)

  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0)
  const promo = findPromoCode(promoCode)
  const discountPercent = promo ? promo.percent : 0
  const discount = Math.round((subtotal * discountPercent) / 100)
  const total = subtotal - discount
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0)

  return {
    lines,
    subtotal,
    discountPercent,
    discount,
    total,
    itemCount,
  }
}
