import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Share2, Plus, Minus, ShoppingCart, Star, Clock } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Rating from '@/components/ui/Rating'
import Badge from '@/components/ui/Badge'
import { useCart } from '@/contexts/CartContext'
import { formatPrice } from '@/lib/utils'
import axios from 'axios'

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [relatedProducts, setRelatedProducts] = useState([])
  const { addToCart } = useCart()

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`/api/menu/${id}`)
      setProduct(response.data)
      setSelectedImage(0)
      
      // Fetch related products
      const relatedResponse = await axios.get(`/api/menu?category=${response.data.category}`)
      setRelatedProducts(relatedResponse.data.filter(p => p._id !== id).slice(0, 4))
      
      setLoading(false)
    } catch (error) {
      console.error('Error fetching product:', error)
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    addToCart(product, quantity)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-gold-500 border-t-transparent mx-auto" />
          <p className="mt-4 text-espresso-600 dark:text-espresso-400">Loading...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-espresso-600 dark:text-espresso-400">Product not found</p>
      </div>
    )
  }

  const images = [product.image, ...(product.images || [])]

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-espresso-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-espresso-600 dark:text-espresso-400">
          <Link to="/" className="hover:text-gold-600">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/menu" className="hover:text-gold-600">Menu</Link>
          <span className="mx-2">/</span>
          <span className="text-espresso-900 dark:text-cream-50">{product.name}</span>
        </nav>

        {/* Product Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid gap-12 lg:grid-cols-2"
        >
          {/* Images */}
          <div>
            <div className="mb-4 overflow-hidden rounded-2xl">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="h-96 w-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-2">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`h-20 w-20 overflow-hidden rounded-lg border-2 transition-all ${
                      selectedImage === index
                        ? 'border-gold-500'
                        : 'border-transparent hover:border-espresso-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              {product.isSignature && <Badge variant="primary">Signature</Badge>}
              {product.isFeatured && <Badge variant="warning">Featured</Badge>}
              <Badge>{product.category}</Badge>
            </div>

            <h1 className="mb-4 text-4xl font-serif font-bold text-espresso-900 dark:text-cream-50">
              {product.name}
            </h1>

            <div className="mb-4">
              <Rating value={product.rating} count={product.reviewCount} />
            </div>

            <p className="mb-6 text-lg text-espresso-600 dark:text-espresso-400">
              {product.description}
            </p>

            <div className="mb-6">
              <span className="text-4xl font-bold text-espresso-900 dark:text-cream-50">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="ml-3 text-xl text-espresso-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="ml-2 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800 dark:bg-green-900 dark:text-green-200">
                    {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>

            {product.preparationTime && (
              <div className="mb-6 flex items-center gap-2 text-espresso-600 dark:text-espresso-400">
                <Clock className="h-5 w-5" />
                <span>Preparation time: {product.preparationTime} minutes</span>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-medium text-espresso-800 dark:text-cream-200">
                Quantity
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-espresso-200 bg-white text-espresso-900 transition-colors hover:bg-espresso-100 dark:border-espresso-700 dark:bg-espresso-900 dark:text-cream-50 dark:hover:bg-espresso-800"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center text-xl font-semibold text-espresso-900 dark:text-cream-50">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-espresso-200 bg-white text-espresso-900 transition-colors hover:bg-espresso-100 dark:border-espresso-700 dark:bg-espresso-900 dark:text-cream-50 dark:hover:bg-espresso-800"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="mb-6 flex flex-wrap gap-3">
              <Button size="lg" onClick={handleAddToCart} className="flex-1">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <Button variant="outline" size="lg">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Ingredients */}
            {product.ingredients && product.ingredients.length > 0 && (
              <div className="mb-6 rounded-lg bg-white p-4 dark:bg-espresso-900">
                <h3 className="mb-2 font-semibold text-espresso-900 dark:text-cream-50">
                  Ingredients
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ingredient, index) => (
                    <span
                      key={index}
                      className="rounded-full bg-espresso-100 px-3 py-1 text-sm text-espresso-700 dark:bg-espresso-800 dark:text-espresso-300"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Nutrition */}
            {product.nutrition && (
              <div className="rounded-lg bg-white p-4 dark:bg-espresso-900">
                <h3 className="mb-3 font-semibold text-espresso-900 dark:text-cream-50">
                  Nutrition Information
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-espresso-600 dark:text-espresso-400">Calories:</span>
                    <span className="ml-2 font-semibold text-espresso-900 dark:text-cream-50">
                      {product.nutrition.calories} kcal
                    </span>
                  </div>
                  <div>
                    <span className="text-espresso-600 dark:text-espresso-400">Protein:</span>
                    <span className="ml-2 font-semibold text-espresso-900 dark:text-cream-50">
                      {product.nutrition.protein}
                    </span>
                  </div>
                  <div>
                    <span className="text-espresso-600 dark:text-espresso-400">Carbs:</span>
                    <span className="ml-2 font-semibold text-espresso-900 dark:text-cream-50">
                      {product.nutrition.carbs}
                    </span>
                  </div>
                  <div>
                    <span className="text-espresso-600 dark:text-espresso-400">Fat:</span>
                    <span className="ml-2 font-semibold text-espresso-900 dark:text-cream-50">
                      {product.nutrition.fat}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-8 text-3xl font-serif font-bold text-espresso-900 dark:text-cream-50">
              You May Also Like
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <Card key={item._id} className="overflow-hidden group">
                  <div className="relative h-48 overflow-hidden">
                    <Link to={`/menu/${item._id}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </Link>
                  </div>
                  <div className="p-4">
                    <Link to={`/menu/${item._id}`}>
                      <h3 className="mb-2 font-serif font-semibold text-espresso-900 dark:text-cream-50 transition-colors hover:text-gold-600">
                        {item.name}
                      </h3>
                    </Link>
                    <div className="mb-2">
                      <Rating value={item.rating} count={item.reviewCount} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-espresso-900 dark:text-cream-50">
                        {formatPrice(item.price)}
                      </span>
                      <Button
                        size="sm"
                        onClick={() => addToCart(item)}
                        className="rounded-full p-2"
                      >
                        <ShoppingCart className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductDetail
