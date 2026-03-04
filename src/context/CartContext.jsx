/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CART_STORAGE_KEY = 'sls-home-foods-cart'
const CartContext = createContext(null)

function readStoredCart() {
  try {
    const storedCart = window.localStorage.getItem(CART_STORAGE_KEY)
    if (!storedCart) {
      return []
    }

    return JSON.parse(storedCart).map((item) => {
      const discountedPrice = item.discountedPrice ?? item.price ?? 0
      const originalPrice = item.originalPrice ?? discountedPrice
      return { ...item, discountedPrice, originalPrice }
    })
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(readStoredCart)

  useEffect(() => {
    if (!cartItems.length) {
      window.localStorage.removeItem(CART_STORAGE_KEY)
      return
    }

    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = (product, quantity = 1) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id)

      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        )
      }

      return [
        ...prevItems,
        {
          ...product,
          discountedPrice: product.discountedPrice ?? product.price ?? 0,
          originalPrice:
            product.originalPrice ??
            product.discountedPrice ??
            product.price ??
            0,
          quantity,
        },
      ]
    })
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item,
      ),
    )
  }

  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId),
    )
  }

  const clearCart = () => {
    setCartItems([])
  }

  const itemCount = useMemo(
    () => cartItems.reduce((count, item) => count + item.quantity, 0),
    [cartItems],
  )

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total + (item.discountedPrice ?? item.price ?? 0) * item.quantity,
        0,
      ),
    [cartItems],
  )

  const originalSubtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total +
          (item.originalPrice ?? item.discountedPrice ?? item.price ?? 0) *
            item.quantity,
        0,
      ),
    [cartItems],
  )

  const value = {
    cartItems,
    itemCount,
    subtotal,
    originalSubtotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart must be used inside CartProvider')
  }

  return context
}
