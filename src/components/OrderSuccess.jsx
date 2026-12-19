import { Check, Coffee, ArrowRight } from 'lucide-react'

import { formatCurrency } from '../utils/formatCurrency'

function OrderSuccess({ order, onClose }) {

  return (
    <div
      className="flex flex-col items-center
                 justify-center min-h-full
                 text-center px-7 py-10"
    >

      {/* Success Icon */}
      <div
        className="w-24 h-24 bg-latte
                   rounded-full flex items-center
                   justify-center mb-7"
      >

        <Check
          size={48}
          strokeWidth={1.8}
          className="text-coffee"
        />

      </div>

      <p
        className="text-copper uppercase
                   text-xs tracking-[0.2em]
                   font-semibold mb-4"
      >
        Demo Order Confirmed
      </p>

      <h2
        id="cart-title"
        className="font-display text-4xl
                   font-bold text-espresso"
      >
        Thank You
        <span className="text-caramel">.</span>
      </h2>

      <p className="text-muted mt-5 leading-relaxed">

        {order.customerName}, your demo checkout
        was completed successfully.

      </p>

      {/* Order Details */}
      <div
        className="w-full bg-white rounded-2xl
                   p-6 mt-8 text-left space-y-4"
      >

        <div className="flex justify-between gap-3 text-sm">

          <span className="text-muted">
            Order Type
          </span>

          <span className="capitalize font-medium">
            {order.orderType}
          </span>

        </div>

        <div className="flex justify-between gap-3 text-sm">

          <span className="text-muted">
            Total Items
          </span>

          <span className="font-medium">
            {order.items.reduce(
              (total, item) => total + item.quantity,
              0
            )}
          </span>

        </div>

        <div className="border-t border-espresso/10" />

        <div className="flex justify-between font-bold">

          <span>Order Total</span>

          <span className="text-coffee">
            {formatCurrency(order.total)}
          </span>

        </div>

      </div>

      <div className="flex items-center gap-2 mt-7 text-coffee">

        <Coffee size={20} />

        <span className="text-sm">
          Life Begins With Coffee.
        </span>

      </div>

      <p className="text-xs text-muted mt-5 leading-relaxed">
        This is a demonstration. No real order or payment
        has been processed.
      </p>

      <button
        type="button"
        onClick={onClose}
        className="flex items-center justify-center
                   gap-3 mt-8 bg-coffee text-white
                   px-8 py-4 rounded-full
                   hover:bg-espresso
                   transition-colors duration-300"
      >

        Continue Exploring

        <ArrowRight size={18} />

      </button>

    </div>
  )
}

export default OrderSuccess