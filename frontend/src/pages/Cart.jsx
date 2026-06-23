import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { useCart } from '@/contexts/CartContext'
import { formatPrice } from '@/lib/utils'

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, getDiscountAmount, getFinalTotal, coupon, applyCoupon, removeCoupon } = useCart()

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-cream-50 dark:bg-espresso-950 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center py-20">
            <ShoppingBag className="mb-4 h-24 w-24 text-espresso-300 dark:text-espresso-700" />
            <h1 className="mb-4 text-3xl font-serif font-bold text-espresso-900 dark:text-cream-50">
              Your Cart is Empty
            </h1>
            <p className="mb-8 text-espresso-600 dark:text-espresso-400">
              Looks like you haven't added any items yet
            </p>
            <Link to="/menu">
              <Button size="lg">
                Browse Menu
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-espresso-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="mb-8 text-4xl font-serif font-bold text-espresso-900 dark:text-cream-50">
          Shopping Cart
        </h1>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="p-4">
                  <div className="flex gap-4">
                    <Link to={`/menu/${item._id}`} className="flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-24 w-24 rounded-lg object-cover"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between">
                        <div>
                          <Link to={`/menu/${item._id}`}>
                            <h3 className="font-serif font-semibold text-espresso-900 dark:text-cream-50 transition-colors hover:text-gold-600">
                              {item.name}
                            </h3>
                          </Link>
                          <p className="text-sm text-espresso-600 dark:text-espresso-400">
                            {item.category}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item._id)}
                          className="text-espresso-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item._id, item.quantity - 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-espresso-200 bg-white text-espresso-900 transition-colors hover:bg-espresso-100 dark:border-espresso-700 dark:bg-espresso-900 dark:text-cream-50 dark:hover:bg-espresso-800"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-8 text-center font-semibold text-espresso-900 dark:text-cream-50">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-espresso-200 bg-white text-espresso-900 transition-colors hover:bg-espresso-100 dark:border-espresso-700 dark:bg-espresso-900 dark:text-cream-50 dark:hover:bg-espresso-800"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <span className="text-lg font-bold text-espresso-900 dark:text-cream-50">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24 p-6">
              <h2 className="mb-6 text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-espresso-600 dark:text-espresso-400">
                  <span>Subtotal</span>
                  <span>{formatPrice(getCartTotal())}</span>
                </div>
                {coupon && (
                  <>
                    <div className="flex justify-between text-green-600 dark:text-green-400">
                      <span>Discount ({coupon.code})</span>
                      <span>-{formatPrice(getDiscountAmount())}</span>
                    </div>
                  </>
                )}
                <div className="flex justify-between text-espresso-600 dark:text-espresso-400">
                  <span>Delivery Fee</span>
                  <span>Free</span>
                </div>
                <hr className="border-espresso-200 dark:border-espresso-700" />
                <div className="flex justify-between text-lg font-bold text-espresso-900 dark:text-cream-50">
                  <span>Total</span>
                  <span>{formatPrice(getFinalTotal())}</span>
                </div>
              </div>

              {/* Coupon */}
              <div className="mb-6">
                <label className="mb-2 block text-sm font-medium text-espresso-800 dark:text-cream-200">
                  Coupon Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code"
                    className="flex-1 rounded-lg border border-espresso-200 bg-white px-4 py-2 text-espresso-900 placeholder-espresso-400 focus:outline-none focus:ring-2 focus:ring-gold-500 dark:bg-espresso-900 dark:border-espresso-700 dark:text-cream-50 dark:placeholder-espresso-500"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        applyCoupon(e.target.value)
                      }
                    }}
                  />
                  <Button
                    variant="outline"
                    onClick={(e) => {
                      const input = e.target.previousElementSibling
                      applyCoupon(input.value)
                    }}
                  >
                    Apply
                  </Button>
                </div>
                {coupon && (
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm text-green-600 dark:text-green-400">
                      Coupon applied: {coupon.code}
                    </span>
                    <button
                      onClick={removeCoupon}
                      className="text-sm text-red-600 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              <Link to="/checkout" className="block">
                <Button size="lg" className="w-full">
                  Proceed to Checkout
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>

              <Link to="/menu" className="mt-4 block text-center text-sm text-espresso-600 hover:text-gold-600 dark:text-espresso-400">
                Continue Shopping
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
