import { useState } from 'react'

import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Menu from './sections/Menu'

function App() {

  const [cart, setCart] = useState({})

  function handleAddToCart(product) {

    setCart((previousCart) => ({

      ...previousCart,

      [product.id]:
        (previousCart[product.id] || 0) + 1,

    }))

  }

  return (
    <div id="home" className="min-h-screen bg-cream">

      <Navbar />

      <main>

        <Hero />

        <Menu
          cart={cart}
          onAddToCart={handleAddToCart}
        />

      </main>

    </div>
  )
}

export default App