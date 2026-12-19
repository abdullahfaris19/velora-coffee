import { useState } from 'react'

import Navbar from './components/Navbar'
import CartDrawer from './components/CartDrawer'

import Hero from './sections/Hero'
import Menu from './sections/Menu'
import OurStory from './sections/OurStory'
import Footer from './sections/Footer'

import useCart from './hooks/useCart'

function App() {

  const [isCartOpen, setIsCartOpen] = useState(false)

  const {
    cart,
    cartItems,
    totalItems,
    subtotal,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
clearCart,
} = useCart()

  return (
    <div id="home" className="min-h-screen bg-cream">

      <Navbar
        totalItems={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>

        <Hero />

        <Menu
          cart={cart}
          onAddToCart={addToCart}
        />

        <OurStory />

      </main>

      <Footer />

      <CartDrawer
       key={isCartOpen ? 'open' : 'closed'}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        totalItems={totalItems}
        subtotal={subtotal}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
      />

    </div>
  )
}

export default App