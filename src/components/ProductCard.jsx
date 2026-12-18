import { Plus, Check } from 'lucide-react'
import { formatCurrency } from '../utils/formatCurrency'

function ProductCard({ product, onAddToCart, quantity }) {

  return (
    <article
      className="group bg-white rounded-[28px]
                 p-5 md:p-6
                 flex flex-col h-full
                 shadow-[0_8px_30px_rgba(44,24,16,0.06)]
                 hover:shadow-[0_16px_40px_rgba(44,24,16,0.12)]
                 hover:-translate-y-2
                 transition-all duration-500"
    >

      {/* Product Image */}
      <div
        className="bg-latte rounded-[20px]
                   h-[220px] lg:h-[240px]
                   flex items-center justify-center
                   overflow-hidden"
      >

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          draggable={false}
          className="w-[75%] h-[85%]
                     object-contain
                     drop-shadow-lg
                     group-hover:scale-110
                     group-hover:-rotate-3
                     transition-transform duration-500"
        />

      </div>

      {/* Product Name */}
      <h3
        className="font-display font-bold
                   text-2xl lg:text-[28px]
                   text-espresso mt-6"
      >
        {product.name}
      </h3>

      {/* Product Description */}
      <p
        className="text-muted text-sm
                   leading-relaxed mt-3 mb-8"
      >
        {product.description}
      </p>

      {/* Price and Button */}
      <div
        className="flex items-center
                   justify-between gap-3 mt-auto"
      >

        <span
          className="text-coffee font-bold
                     text-xl lg:text-2xl
                     whitespace-nowrap"
        >
          {formatCurrency(product.price)}
        </span>

        <button
          type="button"
          onClick={() => onAddToCart(product)}
          aria-label={`Add ${product.name} to cart`}
          className="flex items-center justify-center
                     gap-1.5 bg-coffee text-white
                     px-4 py-3 rounded-full
                     text-sm font-medium
                     whitespace-nowrap
                     hover:bg-espresso
                     active:scale-95
                     transition-all duration-300"
        >

          {quantity > 0 ? (
            <>
              Added ({quantity})
              <Check size={16} />
            </>
          ) : (
            <>
              Add to Cart
              <Plus size={16} />
            </>
          )}

        </button>

      </div>

    </article>
  )
}

export default ProductCard