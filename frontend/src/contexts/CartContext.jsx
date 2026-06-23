import { createContext, useContext, useState, useEffect } from 'react'
import toast from 'react-hot-toast'

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart')
    return savedCart ? JSON.parse(savedCart) : []
  })
  const [coupon, setCoupon] = useState(null)

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (item, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem._id === item._id)
      
      if (existingItem) {
        toast.success(`Updated ${item.name} quantity in cart`)
        return prevCart.map(cartItem =>
          cartItem._id === item._id
            ? { ...cartItem, quantity: cartItem.quantity + quantity }
            : cartItem
        )
      }
      
      toast.success(`Added ${item.name} to cart`)
      return [...prevCart, { ...item, quantity }]
    })
  }

  const removeFromCart = (itemId) => {
    setCart(prevCart => {
      const item = prevCart.find(cartItem => cartItem._id === itemId)
      toast.success(`Removed ${item?.name} from cart`)
      return prevCart.filter(cartItem => cartItem._id !== itemId)
    })
  }

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId)
      return
    }
    
    setCart(prevCart =>
      prevCart.map(cartItem =>
        cartItem._id === itemId ? { ...cartItem, quantity } : cartItem
      )
    )
  }

  const clearCart = () => {
    setCart([])
    toast.success('Cart cleared')
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0)
  }

  const applyCoupon = (couponCode) => {
    // Dummy coupon logic
    if (couponCode === 'VELVET20') {
      setCoupon({ code: couponCode, discount: 0.2 })
      toast.success('20% discount applied!')
    } else if (couponCode === 'WELCOME10') {
      setCoupon({ code: couponCode, discount: 0.1 })
      toast.success('10% discount applied!')
    } else {
      toast.error('Invalid coupon code')
      setCoupon(null)
    }
  }

  const removeCoupon = () => {
    setCoupon(null)
    toast.success('Coupon removed')
  }

  const getDiscountAmount = () => {
    if (!coupon) return 0
    return getCartTotal() * coupon.discount
  }

  const getFinalTotal = () => {
    return getCartTotal() - getDiscountAmount()
  }

  const value = {
    cart,
    coupon,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
    applyCoupon,
    removeCoupon,
    getDiscountAmount,
    getFinalTotal,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
