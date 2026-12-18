import { useState } from 'react'
import products from '../data/products'

export default function useCart() {

  const [cart, setCart] = useState({})

  // Add a product
  function addToCart(product) {

    setCart((previousCart) => ({
      ...previousCart,
      [product.id]: (previousCart[product.id] || 0) + 1,
    }))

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

  // Remove a product completely
  function removeFromCart(id) {

    setCart((previousCart) => {

      const updatedCart = { ...previousCart }

      delete updatedCart[id]

      return updatedCart

    })

  }

  // Get products currently in cart
  const cartItems = products
    .filter((product) => cart[product.id] > 0)
    .map((product) => ({
      ...product,
      quantity: cart[product.id],
    }))

  // Calculate total quantity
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
  }

}