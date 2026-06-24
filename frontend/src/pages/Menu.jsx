import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, Heart, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Rating from '@/components/ui/Rating'
import Badge from '@/components/ui/Badge'
import { useCart } from '@/contexts/CartContext'
import { formatPrice } from '@/lib/utils'
import api from '@/lib/api'

const Menu = () => {
  const [menuItems, setMenuItems] = useState([])
  const [filteredItems, setFilteredItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const { addToCart } = useCart()

  const categories = [
    { id: 'all', name: 'All', icon: '🍽️' },
    { id: 'coffee', name: 'Coffee', icon: '☕' },
    { id: 'tea', name: 'Tea', icon: '🍵' },
    { id: 'desserts', name: 'Desserts', icon: '🍰' },
    { id: 'breakfast', name: 'Breakfast', icon: '🥐' },
  ]

  useEffect(() => {
    fetchMenuItems()
  }, [])

  useEffect(() => {
    filterItems()
  }, [menuItems, selectedCategory, searchQuery])

  const fetchMenuItems = async () => {
    try {
      const response = await api.get('/api/menu')
      setMenuItems(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching menu items:', error)
      setLoading(false)
    }
  }

  const filterItems = () => {
    let filtered = menuItems

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory)
    }

    if (searchQuery) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    setFilteredItems(filtered)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-gold-500 border-t-transparent mx-auto" />
          <p className="mt-4 text-espresso-600 dark:text-espresso-400">Loading menu...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-espresso-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-5xl font-serif font-bold text-espresso-900 dark:text-cream-50">
            Our Menu
          </h1>
          <p className="mx-auto max-w-2xl text-espresso-600 dark:text-espresso-400">
            Discover our carefully curated selection of premium beverages and artisanal creations
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-espresso-400" />
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-espresso-200 bg-white py-2.5 pl-10 pr-4 text-espresso-900 placeholder-espresso-400 focus:outline-none focus:ring-2 focus:ring-gold-500 dark:bg-espresso-900 dark:border-espresso-700 dark:text-cream-50 dark:placeholder-espresso-500"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden"
          >
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>

        {/* Categories */}
        <div className={`${showFilters ? 'block' : 'hidden'} mb-8 md:block`}>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'gradient-gold text-espresso-950'
                    : 'bg-white text-espresso-600 hover:bg-espresso-100 dark:bg-espresso-900 dark:text-espresso-400 dark:hover:bg-espresso-800'
                }`}
              >
                {category.icon} {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-espresso-600 dark:text-espresso-400">
              No items found matching your criteria
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="overflow-hidden group">
                  <div className="relative h-56 overflow-hidden">
                    <Link to={`/menu/${item._id}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </Link>
                    {item.isSignature && (
                      <div className="absolute top-3 left-3">
                        <Badge variant="primary">Signature</Badge>
                      </div>
                    )}
                    {item.isFeatured && (
                      <div className="absolute top-3 right-3">
                        <Badge variant="warning">Featured</Badge>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <Link to={`/menu/${item._id}`}>
                      <h3 className="mb-2 text-lg font-serif font-semibold text-espresso-900 dark:text-cream-50 transition-colors hover:text-gold-600">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="mb-3 line-clamp-2 text-sm text-espresso-600 dark:text-espresso-400">
                      {item.description}
                    </p>
                    <div className="mb-3">
                      <Rating value={item.rating} count={item.reviewCount} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xl font-bold text-espresso-900 dark:text-cream-50">
                          {formatPrice(item.price)}
                        </span>
                        {item.originalPrice && (
                          <span className="ml-2 text-sm text-espresso-400 line-through">
                            {formatPrice(item.originalPrice)}
                          </span>
                        )}
                      </div>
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
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Menu
