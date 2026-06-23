import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, ShoppingBag, Calendar, Heart, MapPin, Settings, LogOut, Package } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { useAuth } from '@/contexts/AuthContext'
import axios from 'axios'

const Dashboard = () => {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('orders')
  const [orders, setOrders] = useState([])
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [activeTab])

  const fetchData = async () => {
    setLoading(true)
    try {
      if (activeTab === 'orders') {
        const response = await axios.get('/api/orders/my-orders')
        setOrders(response.data)
      } else if (activeTab === 'reservations') {
        const response = await axios.get('/api/reservations/my-reservations')
        setReservations(response.data)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'reservations', label: 'Reservations', icon: Calendar },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
  ]

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      confirmed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      preparing: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      ready: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      delivered: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    }
    return colors[status] || colors.pending
  }

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-espresso-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="mb-8 text-4xl font-serif font-bold text-espresso-900 dark:text-cream-50">
          My Dashboard
        </h1>

        <div className="grid gap-8 lg:grid-cols-4">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6">
              <div className="mb-6 text-center">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gold-100 dark:bg-gold-900">
                  <User className="h-10 w-10 text-gold-600 dark:text-gold-400" />
                </div>
                <h2 className="text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                  {user?.name}
                </h2>
                <p className="text-sm text-espresso-600 dark:text-espresso-400">
                  {user?.email}
                </p>
              </div>

              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${
                        activeTab === tab.id
                          ? 'bg-gold-100 text-espresso-900 dark:bg-gold-900 dark:text-cream-50'
                          : 'text-espresso-600 hover:bg-espresso-100 dark:text-espresso-400 dark:hover:bg-espresso-800'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      {tab.label}
                    </button>
                  )
                })}
              </nav>

              <hr className="my-6 border-espresso-200 dark:border-espresso-700" />

              <button
                onClick={logout}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                <LogOut className="h-5 w-5" />
                Logout
              </button>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'profile' && (
              <Card className="p-6">
                <h2 className="mb-6 text-2xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                  Profile Settings
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-espresso-800 dark:text-cream-200">
                      Full Name
                    </label>
                    <input
                      type="text"
                      defaultValue={user?.name}
                      className="w-full rounded-lg border border-espresso-200 bg-white px-4 py-2.5 text-espresso-900 focus:outline-none focus:ring-2 focus:ring-gold-500 dark:bg-espresso-900 dark:border-espresso-700 dark:text-cream-50"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-espresso-800 dark:text-cream-200">
                      Email
                    </label>
                    <input
                      type="email"
                      defaultValue={user?.email}
                      disabled
                      className="w-full rounded-lg border border-espresso-200 bg-espresso-50 px-4 py-2.5 text-espresso-400 dark:bg-espresso-800 dark:border-espresso-700 dark:text-espresso-500"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-espresso-800 dark:text-cream-200">
                      Phone
                    </label>
                    <input
                      type="tel"
                      defaultValue={user?.phone}
                      className="w-full rounded-lg border border-espresso-200 bg-white px-4 py-2.5 text-espresso-900 focus:outline-none focus:ring-2 focus:ring-gold-500 dark:bg-espresso-900 dark:border-espresso-700 dark:text-cream-50"
                    />
                  </div>
                  <Button>Save Changes</Button>
                </div>
              </Card>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h2 className="mb-6 text-2xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                  Order History
                </h2>
                {loading ? (
                  <Card className="p-8 text-center">
                    <p className="text-espresso-600 dark:text-espresso-400">Loading...</p>
                  </Card>
                ) : orders.length === 0 ? (
                  <Card className="p-8 text-center">
                    <Package className="mx-auto mb-4 h-16 w-16 text-espresso-300 dark:text-espresso-700" />
                    <p className="text-espresso-600 dark:text-espresso-400">No orders yet</p>
                    <Link to="/menu" className="mt-4 inline-block">
                      <Button>Browse Menu</Button>
                    </Link>
                  </Card>
                ) : (
                  orders.map((order) => (
                    <Card key={order._id} className="p-6">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="mb-2 flex items-center gap-2">
                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                            <span className="text-sm text-espresso-600 dark:text-espresso-400">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="font-semibold text-espresso-900 dark:text-cream-50">
                            {order.items.length} item(s)
                          </p>
                          <p className="text-sm text-espresso-600 dark:text-espresso-400">
                            {order.orderType === 'delivery' ? 'Delivery' : 'Pickup'}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-espresso-900 dark:text-cream-50">
                            ₹{order.totalAmount}
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            )}

            {activeTab === 'reservations' && (
              <div className="space-y-4">
                <h2 className="mb-6 text-2xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                  My Reservations
                </h2>
                {loading ? (
                  <Card className="p-8 text-center">
                    <p className="text-espresso-600 dark:text-espresso-400">Loading...</p>
                  </Card>
                ) : reservations.length === 0 ? (
                  <Card className="p-8 text-center">
                    <Calendar className="mx-auto mb-4 h-16 w-16 text-espresso-300 dark:text-espresso-700" />
                    <p className="text-espresso-600 dark:text-espresso-400">No reservations yet</p>
                    <Link to="/reservation" className="mt-4 inline-block">
                      <Button>Make a Reservation</Button>
                    </Link>
                  </Card>
                ) : (
                  reservations.map((reservation) => (
                    <Card key={reservation._id} className="p-6">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="mb-2 flex items-center gap-2">
                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(reservation.status)}`}>
                              {reservation.status}
                            </span>
                          </div>
                          <p className="font-semibold text-espresso-900 dark:text-cream-50">
                            {new Date(reservation.date).toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </p>
                          <p className="text-sm text-espresso-600 dark:text-espresso-400">
                            {reservation.time} • {reservation.guestCount} guest(s)
                          </p>
                        </div>
                        {reservation.tableNumber && (
                          <div className="text-right">
                            <p className="text-sm text-espresso-600 dark:text-espresso-400">Table</p>
                            <p className="text-xl font-bold text-espresso-900 dark:text-cream-50">
                              #{reservation.tableNumber}
                            </p>
                          </div>
                        )}
                      </div>
                    </Card>
                  ))
                )}
              </div>
            )}

            {activeTab === 'addresses' && (
              <Card className="p-6">
                <h2 className="mb-6 text-2xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                  Saved Addresses
                </h2>
                <p className="text-espresso-600 dark:text-espresso-400">
                  No addresses saved yet
                </p>
              </Card>
            )}

            {activeTab === 'wishlist' && (
              <Card className="p-6">
                <h2 className="mb-6 text-2xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                  Wishlist
                </h2>
                <p className="text-espresso-600 dark:text-espresso-400">
                  Your wishlist is empty
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
