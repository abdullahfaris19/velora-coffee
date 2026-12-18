import { useRef } from 'react'

import ProductCard from '../components/ProductCard'
import products from '../data/products'
import useMenuAnimation from '../hooks/useMenuAnimation'

function Menu({ cart, onAddToCart }) {

  const menuRef = useRef(null)

  useMenuAnimation(menuRef)

  return (
    <section
      ref={menuRef}
      id="menu"
      className="max-w-[1440px] mx-auto
                 px-6 md:px-12 lg:px-24
                 py-16 lg:py-24"
    >

      {/* Section Heading */}
      <div className="mb-10 lg:mb-14">

        <p
          className="menu-text text-copper uppercase
                     text-xs md:text-sm
                     font-semibold tracking-[0.2em]
                     mb-4"
        >
          Handpicked Favourites
        </p>

        <h2
          className="menu-text font-display font-bold
                     text-[32px] sm:text-4xl
                     md:text-5xl lg:text-[56px]
                     leading-tight tracking-tight
                     text-espresso"
        >

          Our Signature{' '}

          <span className="italic text-copper">
            Brews
          </span>

        </h2>

        <p
          className="menu-text text-muted mt-4
                     text-sm md:text-base
                     leading-relaxed
                     lg:tracking-[0.12em]"
        >
          Find your perfect cup, crafted with passion
          and served with love.
        </p>

      </div>

      {/* Product Grid */}
      <div
        className="menu-grid grid grid-cols-1
                   md:grid-cols-2
                   lg:grid-cols-3
                   gap-6 lg:gap-10"
      >

        {products.map((product) => (

          <div
            key={product.id}
            className="menu-card h-full"
          >

            <ProductCard
              product={product}
              onAddToCart={onAddToCart}
              quantity={cart[product.id] || 0}
            />

          </div>

        ))}

      </div>

    </section>
  )
}

export default Menu