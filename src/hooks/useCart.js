import { useState, useEffect } from 'react'
import products from '../data/products'

const CART_KEY = 'velora-cart'

// Load saved cart
function loadCart() {

  try {

    const savedCart = localStorage.getItem(CART_KEY)

    if (!savedCart) {
      return {}
    }

    const parsedCart = JSON.parse(savedCart)

    if (
      !parsedCart ||
      typeof parsedCart !== 'object' ||
      Array.isArray(parsedCart)
    ) {
      return {}
    }

    const validCart = {}

    products.forEach((product) => {

      const quantity = parsedCart[product.id]

      if (Number.isSafeInteger(quantity) && quantity > 0) {
        validCart[product.id] = quantity
      }

    })

    return validCart

  } catch {
    return {}
  }

}

export default function useCart() {

  // Initialize cart from localStorage
  const [cart, setCart] = useState(loadCart)

  // Save cart whenever it changes
  useEffect(() => {

    try {

      if (Object.keys(cart).length === 0) {

        localStorage.removeItem(CART_KEY)

      } else {

        localStorage.setItem(
          CART_KEY,
          JSON.stringify(cart)
        )

      }

    } catch {

      console.warn('Unable to save shopping cart')

    }

  }, [cart])

  // Add product
  function addToCart(product) {

    increaseQuantity(product.id)

  }

  // Increase quantity
  function increaseQuantity(id) {

    setCart((previousCart) => ({
      ...previousCart,
      [id]: (previousCart[id] || 0) + 1,
    }))

  }

  // Decrease quantity
  function decreaseQuantity(id) {

    setCart((previousCart) => {

      const updatedCart = { ...previousCart }

      if (updatedCart[id] > 1) {

        updatedCart[id] -= 1

      } else {

        delete updatedCart[id]

      }

      return updatedCart

    })

  }

  // Remove single product
  function removeFromCart(id) {

    setCart((previousCart) => {

      const updatedCart = { ...previousCart }

      delete updatedCart[id]

      return updatedCart

    })

  }

  // Clear entire cart
  function clearCart() {

    setCart({})

  }

  // Get cart products
  const cartItems = products
    .filter((product) => cart[product.id] > 0)
    .map((product) => ({
      ...product,
      quantity: cart[product.id],
    }))

  // Calculate total items
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return {
    cart,
    cartItems,
    totalItems,
    subtotal,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  }

}