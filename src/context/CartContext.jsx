import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { findPromoCode } from '../data/promoCodes'
import { storageKeys } from '../data/storageKeys'
import { readStorage, removeStorage, writeStorage } from '../utils/storage'

const CartContext = createContext(null)

function normalizeCart(raw) {
  if (!Array.isArray(raw)) return []
  const map = new Map()

  raw.forEach((item) => {
    const id = Number(item?.id)
    const quantity = Number(item?.quantity)
    if (!Number.isInteger(id) || id <= 0) return
    if (!Number.isInteger(quantity) || quantity <= 0) return
    const nextQuantity = Math.min(99, (map.get(id) || 0) + quantity)
    map.set(id, nextQuantity)
  })

  return Array.from(map, ([id, quantity]) => ({ id, quantity }))
}

function readInitialCart() {
  return normalizeCart(readStorage(storageKeys.cart, []))
}

function readInitialPromo() {
  const saved = readStorage(storageKeys.promo, '')
  const promo = findPromoCode(saved)
  return promo ? promo.code : ''
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(readInitialCart)
  const [promoCode, setPromoCode] = useState(readInitialPromo)
  const [promoMessage, setPromoMessage] = useState({ type: '', text: '' })

  useEffect(() => {
    writeStorage(storageKeys.cart, cartItems)
  }, [cartItems])

  useEffect(() => {
    if (promoCode) {
      writeStorage(storageKeys.promo, promoCode)
    } else {
      removeStorage(storageKeys.promo)
    }
  }, [promoCode])

  const addToCart = useCallback((productOrId, quantity = 1) => {
    const rawId = typeof productOrId === 'object' && productOrId !== null ? productOrId.id : productOrId
    const id = Number(rawId)
    const amount = Math.max(1, Number(quantity) || 1)
    if (!Number.isInteger(id) || id <= 0) return

    setCartItems((current) => {
      const existing = current.find((item) => item.id === id)
      if (existing) {
        return current.map((item) =>
          item.id === id ? { ...item, quantity: Math.min(99, item.quantity + amount) } : item,
        )
      }
      return [...current, { id, quantity: Math.min(99, amount) }]
    })
  }, [])

  const removeFromCart = useCallback((productId) => {
    const id = Number(productId)
    setCartItems((current) => current.filter((item) => item.id !== id))
  }, [])

  const changeQuantity = useCallback((productId, delta) => {
    const id = Number(productId)
    setCartItems((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.min(99, Math.max(1, item.quantity + delta)) }
          : item,
      ),
    )
  }, [])

  const clearCart = useCallback(() => {
    setCartItems([])
    setPromoCode('')
    setPromoMessage({ type: '', text: '' })
  }, [])

  const applyPromo = useCallback((value) => {
    const promo = findPromoCode(value)
    if (!String(value || '').trim()) {
      const message = { type: 'error', text: 'Введите промокод' }
      setPromoMessage(message)
      return message
    }
    if (!promo) {
      const message = { type: 'error', text: 'Промокод не найден' }
      setPromoMessage(message)
      return message
    }
    setPromoCode(promo.code)
    const message = {
      type: 'success',
      text: `Промокод ${promo.code} применён: скидка ${promo.percent}%`,
    }
    setPromoMessage(message)
    return message
  }, [])

  const removePromo = useCallback(() => {
    setPromoCode('')
    setPromoMessage({ type: '', text: '' })
  }, [])

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  )

  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      promoCode,
      promoMessage,
      addToCart,
      removeFromCart,
      changeQuantity,
      clearCart,
      applyPromo,
      removePromo,
      setPromoMessage,
    }),
    [
      cartItems,
      cartCount,
      promoCode,
      promoMessage,
      addToCart,
      removeFromCart,
      changeQuantity,
      clearCart,
      applyPromo,
      removePromo,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart должен использоваться внутри CartProvider')
  return context
}
