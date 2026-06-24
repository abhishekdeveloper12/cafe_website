import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CreditCard, MapPin, Clock, CheckCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Textarea from '@/components/ui/Textarea'
import { useCart } from '@/contexts/CartContext'
import { useAuth } from '@/contexts/AuthContext'
import { formatPrice } from '@/lib/utils'
import api from '@/lib/api'
import toast from 'react-hot-toast'

const Checkout = () => {
  const navigate = useNavigate()
  const { cart, getCartTotal, getDiscountAmount, getFinalTotal, coupon, clearCart } = useCart()
  const { user, isAuthenticated } = useAuth()
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [orderData, setOrderData] = useState({
    orderType: 'pickup',
    deliveryAddress: null,
    specialInstructions: '',
  })

  const orderTypeOptions = [
    { value: 'pickup', label: 'Pickup' },
    { value: 'delivery', label: 'Delivery' },
  ]

  const handlePlaceOrder = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to place an order')
      navigate('/login')
      return
    }

    setLoading(true)
    try {
      const orderPayload = {
        items: cart.map(item => ({
          menuItem: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        totalAmount: getFinalTotal(),
        discountAmount: getDiscountAmount(),
        couponCode: coupon?.code,
        orderType: orderData.orderType,
        deliveryAddress: orderData.deliveryAddress,
        specialInstructions: orderData.specialInstructions,
      }

      const response = await api.post('/api/orders', orderPayload)
      
      // Simulate payment
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      toast.success('Order placed successfully!')
      clearCart()
      navigate('/dashboard')
    } catch (error) {
      console.error('Error placing order:', error)
      toast.error('Failed to place order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0) {
    navigate('/cart')
    return null
  }

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-espresso-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="mb-8 text-4xl font-serif font-bold text-espresso-900 dark:text-cream-50">
          Checkout
        </h1>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Type */}
            <Card className="p-6">
              <h2 className="mb-4 text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                Order Type
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {orderTypeOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setOrderData({ ...orderData, orderType: option.value })}
                    className={`rounded-lg border-2 p-4 text-left transition-all ${
                      orderData.orderType === option.value
                        ? 'border-gold-500 bg-gold-50 dark:bg-gold-900/20'
                        : 'border-espresso-200 hover:border-espresso-300 dark:border-espresso-700 dark:hover:border-espresso-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {option.value === 'delivery' ? (
                        <MapPin className="h-6 w-6 text-espresso-600 dark:text-espresso-400" />
                      ) : (
                        <Clock className="h-6 w-6 text-espresso-600 dark:text-espresso-400" />
                      )}
                      <div>
                        <p className="font-semibold text-espresso-900 dark:text-cream-50">
                          {option.label}
                        </p>
                        <p className="text-sm text-espresso-600 dark:text-espresso-400">
                          {option.value === 'delivery' ? 'Delivered to your door' : 'Ready in 30 minutes'}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </Card>

            {/* Delivery Address */}
            {orderData.orderType === 'delivery' && (
              <Card className="p-6">
                <h2 className="mb-4 text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                  Delivery Address
                </h2>
                <div className="space-y-4">
                  <Input
                    label="Street Address"
                    placeholder="123 Main Street"
                    value={orderData.deliveryAddress?.street || ''}
                    onChange={(e) => setOrderData({
                      ...orderData,
                      deliveryAddress: { ...orderData.deliveryAddress, street: e.target.value }
                    })}
                  />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="City"
                      placeholder="New Delhi"
                      value={orderData.deliveryAddress?.city || ''}
                      onChange={(e) => setOrderData({
                        ...orderData,
                        deliveryAddress: { ...orderData.deliveryAddress, city: e.target.value }
                      })}
                    />
                    <Input
                      label="State"
                      placeholder="Delhi"
                      value={orderData.deliveryAddress?.state || ''}
                      onChange={(e) => setOrderData({
                        ...orderData,
                        deliveryAddress: { ...orderData.deliveryAddress, state: e.target.value }
                      })}
                    />
                  </div>
                  <Input
                    label="ZIP Code"
                    placeholder="110001"
                    value={orderData.deliveryAddress?.zipCode || ''}
                    onChange={(e) => setOrderData({
                      ...orderData,
                      deliveryAddress: { ...orderData.deliveryAddress, zipCode: e.target.value }
                    })}
                  />
                </div>
              </Card>
            )}

            {/* Special Instructions */}
            <Card className="p-6">
              <h2 className="mb-4 text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                Special Instructions
              </h2>
              <Textarea
                placeholder="Any special requests or dietary requirements..."
                rows={3}
                value={orderData.specialInstructions}
                onChange={(e) => setOrderData({ ...orderData, specialInstructions: e.target.value })}
              />
            </Card>

            {/* Payment */}
            <Card className="p-6">
              <h2 className="mb-4 text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                Payment Method
              </h2>
              <div className="flex items-center gap-3 rounded-lg border-2 border-gold-500 bg-gold-50 p-4 dark:bg-gold-900/20">
                <CreditCard className="h-6 w-6 text-gold-600" />
                <div>
                  <p className="font-semibold text-espresso-900 dark:text-cream-50">
                    Credit/Debit Card
                  </p>
                  <p className="text-sm text-espresso-600 dark:text-espresso-400">
                    Secure payment processing
                  </p>
                </div>
                <CheckCircle className="ml-auto h-6 w-6 text-green-600" />
              </div>
              <p className="mt-3 text-sm text-espresso-500 dark:text-espresso-400">
                This is a demo. No actual payment will be processed.
              </p>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24 p-6">
              <h2 className="mb-6 text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                {cart.map((item) => (
                  <div key={item._id} className="flex justify-between text-sm">
                    <span className="text-espresso-600 dark:text-espresso-400">
                      {item.name} x{item.quantity}
                    </span>
                    <span className="font-medium text-espresso-900 dark:text-cream-50">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
                <hr className="border-espresso-200 dark:border-espresso-700" />
                <div className="flex justify-between text-espresso-600 dark:text-espresso-400">
                  <span>Subtotal</span>
                  <span>{formatPrice(getCartTotal())}</span>
                </div>
                {coupon && (
                  <div className="flex justify-between text-green-600 dark:text-green-400">
                    <span>Discount ({coupon.code})</span>
                    <span>-{formatPrice(getDiscountAmount())}</span>
                  </div>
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

              <Button
                size="lg"
                onClick={handlePlaceOrder}
                loading={loading}
                className="w-full"
              >
                Place Order
              </Button>

              <p className="mt-4 text-center text-xs text-espresso-500 dark:text-espresso-400">
                By placing this order, you agree to our Terms of Service
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
