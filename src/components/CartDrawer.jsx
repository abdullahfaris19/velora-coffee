import { useEffect, useRef, useState } from 'react'

import Checkout from './Checkout'
import OrderSuccess from './OrderSuccess'

import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
} from 'lucide-react'

import { formatCurrency } from '../utils/formatCurrency'

function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  totalItems,
  subtotal,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
}) {

  const dialogRef = useRef(null)
  const [step, setStep] = useState('cart')

const [confirmedOrder, setConfirmedOrder] = useState(null)

function handleConfirmOrder(orderDetails) {

  setConfirmedOrder(orderDetails)

  setStep('success')

  clearCart()

}

  useEffect(() => {

    const dialog = dialogRef.current

    if (!isOpen) {
      dialog.close()
      return
    }

    const previousOverflow = document.body.style.overflow

    dialog.showModal()

    document.body.style.overflow = 'hidden'

    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
    }

  }, [isOpen])

  function handleExploreMenu() {

    onClose()

    requestAnimationFrame(() => {
      document
        .getElementById('menu')
        ?.scrollIntoView()
    })

  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
      className="cart-drawer fixed inset-y-0
                 left-auto right-0 m-0
                 w-full max-w-[460px]
                 h-dvh max-h-none
                 bg-cream text-espresso
                 shadow-2xl"
    >
        {step === 'checkout' ? (

  <Checkout
    cartItems={cartItems}
    subtotal={subtotal}
    onBack={() => setStep('cart')}
    onConfirm={handleConfirmOrder}
  />

) : step === 'success' ? (

  <OrderSuccess
    order={confirmedOrder}
    onClose={onClose}
  />

) : (

      <div className="flex flex-col h-full">

        {/* Cart Header */}
        <div
          className="flex items-center justify-between
                     p-6 border-b border-espresso/10"
        >

          <div className="flex items-center gap-3">

            <ShoppingBag size={25} />

            <h2
              id="cart-title"
              className="font-display font-bold text-2xl"
            >
              Your Cart
            </h2>

            <span className="text-sm text-muted">
              ({totalItems})
            </span>

          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="p-2 rounded-full
                       hover:bg-latte
                       transition-colors"
          >
            <X size={24} />
          </button>

        </div>

        {/* Empty Cart */}
        {cartItems.length === 0 ? (

          <div
            className="flex-1 flex flex-col
                       items-center justify-center
                       text-center px-8"
          >

            <div
              className="w-24 h-24 rounded-full
                         bg-latte flex items-center
                         justify-center mb-6"
            >

              <ShoppingBag
                size={42}
                className="text-coffee"
                strokeWidth={1.5}
              />

            </div>

            <h3 className="font-display text-3xl font-bold">
              Your cart is empty
            </h3>

            <p className="text-muted mt-3 leading-relaxed">
              A freshly brewed cup is waiting for you.
            </p>

            <button
              type="button"
              onClick={handleExploreMenu}
              className="mt-7 flex items-center gap-2
                         bg-coffee text-white
                         px-7 py-4 rounded-full
                         hover:bg-espresso
                         transition-colors duration-300"
            >

              Explore Menu

              <ArrowRight size={18} />

            </button>

          </div>

        ) : (

          <>

            {/* Cart Products */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
                <div className="flex justify-end mb-2">

  <button
    type="button"
    onClick={() => {
      if (window.confirm('Remove all items from your cart?')) {
        clearCart()
      }
    }}
    className="flex items-center gap-1.5
               text-sm text-muted
               hover:text-red-600
               transition-colors duration-300"
  >

    <Trash2 size={15} />

    Clear Cart

  </button>

</div>

              {cartItems.map((item) => (

                <div
                  key={item.id}
                  className="flex gap-4 py-5
                             border-b border-espresso/10"
                >

                  {/* Product Image */}
                  <div
                    className="w-20 h-20 sm:w-24 sm:h-24
                               bg-latte rounded-2xl
                               flex items-center justify-center
                               shrink-0"
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-[85%] h-[85%]
                                 object-contain"
                    />

                  </div>

                  {/* Product Information */}
                  <div className="flex-1 min-w-0">

                    <div className="flex justify-between gap-2">

                      <h3
                        className="font-display font-bold
                                   text-lg leading-tight"
                      >
                        {item.name}
                      </h3>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-muted hover:text-red-600
                                   transition-colors p-1"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                    <p className="text-sm text-muted mt-1">
                      {formatCurrency(item.price)} each
                    </p>

                    {/* Quantity Controls */}
                    <div
                      className="flex items-center
                                 justify-between
                                 flex-wrap gap-3 mt-4"
                    >

                      <div
                        className="flex items-center
                                   border border-coffee/25
                                   rounded-full"
                      >

                        <button
                          type="button"
                          onClick={() =>
                            decreaseQuantity(item.id)
                          }
                          aria-label={`Decrease ${item.name} quantity`}
                          className="p-2.5 rounded-full
                                     hover:bg-latte"
                        >
                          <Minus size={16} />
                        </button>

                        <span
                          className="min-w-7 text-center
                                     text-sm font-semibold"
                        >
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            increaseQuantity(item.id)
                          }
                          aria-label={`Increase ${item.name} quantity`}
                          className="p-2.5 rounded-full
                                     hover:bg-latte"
                        >
                          <Plus size={16} />
                        </button>

                      </div>

                      <p className="font-bold text-coffee">

                        {formatCurrency(
                          item.price * item.quantity
                        )}

                      </p>

                    </div>

                  </div>

                </div>

              ))}

            </div>

            {/* Cart Summary */}
            <div
              className="p-6 border-t border-espresso/10
                         bg-cream"
            >

              <div
                className="flex items-center
                           justify-between mb-5"
              >

                <span className="font-semibold text-lg">
                  Subtotal
                </span>

                <span
                  className="font-bold text-2xl text-coffee"
                  aria-live="polite"
                >
                  {formatCurrency(subtotal)}
                </span>

              </div>

              <button
  type="button"
  onClick={() => setStep('checkout')}
  className="group w-full bg-coffee text-white
             py-4 rounded-full font-medium
             flex items-center justify-center gap-3
             hover:bg-espresso
             transition-colors duration-300"
>

  Proceed to Checkout

  <ArrowRight
    size={19}
    className="group-hover:translate-x-1
               transition-transform duration-300"
  />

</button>

              <button
                type="button"
                onClick={onClose}
                className="w-full mt-4 text-coffee
                           font-medium hover:underline"
              >
                Continue Shopping
              </button>

            </div>

          </>

        )}

            </div>

      )}

    </dialog>
  )}

export default CartDrawer
