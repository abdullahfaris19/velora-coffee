import { useState } from 'react'

import {
  ArrowLeft,
  Store,
  Truck,
  ArrowRight,
} from 'lucide-react'

import { formatCurrency } from '../utils/formatCurrency'

function Checkout({
  cartItems,
  subtotal,
  onBack,
  onConfirm,
}) {

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [orderType, setOrderType] = useState('pickup')
  const [error, setError] = useState('')

  const deliveryFee = orderType === 'delivery' ? 350 : 0

  const total = subtotal + deliveryFee

  function handleSubmit(event) {

    event.preventDefault()

    setError('')

    if (name.trim().length < 2) {
      setError('Please enter your full name.')
      return
    }

    const cleanPhone = phone.replace(/[\s-]/g, '')

    if (!/^(?:0|\+94)7\d{8}$/.test(cleanPhone)) {
      setError('Please enter a valid Sri Lankan mobile number.')
      return
    }

    if (
      orderType === 'delivery' &&
      address.trim().length < 10
    ) {
      setError('Please enter a complete delivery address.')
      return
    }

    if (cartItems.length === 0) {
      setError('Your cart is empty.')
      return
    }

    const orderDetails = {
      customerName: name.trim(),
      phone: cleanPhone,
      address: orderType === 'delivery'
        ? address.trim()
        : '',
      orderType,
      items: cartItems,
      subtotal,
      deliveryFee,
      total,
    }

    onConfirm(orderDetails)

  }

  const inputStyle = `
    w-full bg-white border border-espresso/15
    rounded-xl px-4 py-3 mt-2
    text-espresso outline-none
    focus:border-coffee focus:ring-2
    focus:ring-coffee/15
    transition-all duration-300
  `

  return (
    <div className="flex flex-col h-full">

      {/* Checkout Header */}
      <div
        className="flex items-center gap-4
                   p-6 border-b border-espresso/10"
      >

        <button
          type="button"
          onClick={onBack}
          aria-label="Back to cart"
          className="p-2 hover:bg-latte rounded-full"
        >
          <ArrowLeft size={22} />
        </button>

        <h2
          id="cart-title"
          className="font-display text-2xl font-bold"
        >
          Checkout
        </h2>

      </div>

      {/* Checkout Form */}
      <form
        onSubmit={handleSubmit}
        className="flex-1 overflow-y-auto p-6"
      >

        <p className="text-sm text-muted mb-6">
          Demo checkout. Please use sample customer details.
        </p>

        {/* Order Type */}
        <h3 className="font-sans font-semibold mb-4">
          How would you like your coffee?
        </h3>

        <div className="grid grid-cols-2 gap-3">

          <button
            type="button"
            onClick={() => setOrderType('pickup')}
            aria-pressed={orderType === 'pickup'}
            className={`flex flex-col items-center gap-2
              py-5 rounded-2xl border transition-all
              ${
                orderType === 'pickup'
                  ? 'bg-coffee text-white border-coffee'
                  : 'bg-white border-espresso/15'
              }`}
          >

            <Store size={24} />

            <span className="font-medium">
              Pickup
            </span>

            <span className="text-xs">
              Free
            </span>

          </button>

          <button
            type="button"
            onClick={() => setOrderType('delivery')}
            aria-pressed={orderType === 'delivery'}
            className={`flex flex-col items-center gap-2
              py-5 rounded-2xl border transition-all
              ${
                orderType === 'delivery'
                  ? 'bg-coffee text-white border-coffee'
                  : 'bg-white border-espresso/15'
              }`}
          >

            <Truck size={24} />

            <span className="font-medium">
              Delivery
            </span>

            <span className="text-xs">
              Rs. 350
            </span>

          </button>

        </div>

        {/* Customer Information */}
        <h3 className="font-sans font-semibold mt-8 mb-5">
          Customer Details
        </h3>

        <div className="space-y-5">

          <div>

            <label
              htmlFor="customer-name"
              className="text-sm font-medium"
            >
              Full Name
            </label>

            <input
              id="customer-name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputStyle}
              maxLength={100}
              required
            />

          </div>

          <div>

            <label
              htmlFor="customer-phone"
              className="text-sm font-medium"
            >
              Mobile Number
            </label>

            <input
              id="customer-phone"
              type="tel"
              placeholder="07X XXX XXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputStyle}
              required
            />

          </div>

          {/* Conditional Address */}
          {orderType === 'delivery' && (

            <div>

              <label
                htmlFor="customer-address"
                className="text-sm font-medium"
              >
                Delivery Address
              </label>

              <textarea
                id="customer-address"
                placeholder="Enter your delivery address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={3}
                maxLength={300}
                className={`${inputStyle} resize-none`}
                required
              />

            </div>

          )}

        </div>

        {/* Order Summary */}
        <div className="mt-8 bg-latte rounded-2xl p-5">

          <h3 className="font-display text-xl font-bold mb-5">
            Order Summary
          </h3>

          {cartItems.map((item) => (

            <div
              key={item.id}
              className="flex justify-between
                         gap-3 text-sm mb-4"
            >

              <span>
                {item.name} × {item.quantity}
              </span>

              <span className="font-medium whitespace-nowrap">
                {formatCurrency(item.price * item.quantity)}
              </span>

            </div>

          ))}

          <div className="border-t border-espresso/15 my-4" />

          <div className="flex justify-between text-sm mb-3">

            <span>Subtotal</span>

            <span>{formatCurrency(subtotal)}</span>

          </div>

          <div className="flex justify-between text-sm mb-4">

            <span>Delivery Fee</span>

            <span>
              {deliveryFee === 0
                ? 'Free'
                : formatCurrency(deliveryFee)}
            </span>

          </div>

          <div className="border-t border-espresso/15 my-4" />

          <div className="flex justify-between font-bold text-lg">

            <span>Total</span>

            <span className="text-coffee">
              {formatCurrency(total)}
            </span>

          </div>

        </div>

        {/* Validation Error */}
        {error && (

          <p
            role="alert"
            className="mt-5 bg-red-50 text-red-700
                       px-4 py-3 rounded-xl text-sm"
          >
            {error}
          </p>

        )}

        {/* Confirm Order */}
        <button
          type="submit"
          className="w-full flex items-center
                     justify-center gap-3
                     bg-coffee text-white
                     py-4 rounded-full mt-6
                     font-medium hover:bg-espresso
                     transition-colors duration-300"
        >

          Confirm Demo Order

          <ArrowRight size={19} />

        </button>

      </form>

    </div>
  )
}

export default Checkout