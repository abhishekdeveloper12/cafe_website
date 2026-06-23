import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Users, ShoppingBag, Calendar, TrendingUp, 
  Menu, X, Home, Package, Calendar as CalendarIcon,
  DollarSign, Settings, LogOut, BarChart3
} from 'lucide-react'
import Card from '@/components/ui/Card'
import { useAuth } from '@/contexts/AuthContext'
import axios from 'axios'

const AdminDashboard = () => {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (user?.role !== 'admin') {
      window.location.href = '/'
      return
    }
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/admin/stats')
      setStats(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching stats:', error)
      setLoading(false)
    }
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Home },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'reservations', label: 'Reservations', icon: CalendarIcon },
    { id: 'menu', label: 'Menu', icon: Menu },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'sales', label: 'Sales', icon: DollarSign },
  ]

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

  return (
    <div className="min-h-screen bg-espresso-100 dark:bg-espresso-950">
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between bg-espresso-900 p-4 text-cream-50">
        <h1 className="text-xl font-serif font-bold">Admin Panel</h1>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'block' : 'hidden'} lg:block w-64 min-h-screen bg-espresso-900 text-cream-50 p-6`}>
          <h1 className="mb-8 text-2xl font-serif font-bold">Admin Panel</h1>
          
          <nav className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id)
                    setSidebarOpen(false)
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-gold-600 text-espresso-950'
                      : 'hover:bg-espresso-800'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {tab.label}
                </button>
              )
            })}
          </nav>

          <hr className="my-6 border-espresso-700" />

          <Link
            to="/"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-espresso-300 hover:bg-espresso-800 transition-colors"
          >
            <Home className="h-5 w-5" />
            Back to Site
          </Link>

          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-red-400 hover:bg-espresso-800 transition-colors mt-2"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8">
          {activeTab === 'overview' && (
            <div>
              <h2 className="mb-6 text-3xl font-serif font-bold text-espresso-900 dark:text-cream-50">
                Dashboard Overview
              </h2>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-espresso-600 dark:text-espresso-400">Total Users</p>
                      <p className="text-2xl font-bold text-espresso-900 dark:text-cream-50">
                        {stats?.totalUsers || 0}
                      </p>
                    </div>
                    <Users className="h-8 w-8 text-gold-600" />
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-espresso-600 dark:text-espresso-400">Total Orders</p>
                      <p className="text-2xl font-bold text-espresso-900 dark:text-cream-50">
                        {stats?.totalOrders || 0}
                      </p>
                    </div>
                    <ShoppingBag className="h-8 w-8 text-gold-600" />
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-espresso-600 dark:text-espresso-400">Revenue</p>
                      <p className="text-2xl font-bold text-espresso-900 dark:text-cream-50">
                        ₹{((stats?.totalRevenue || 0) / 1000).toFixed(0)}K
                      </p>
                    </div>
                    <DollarSign className="h-8 w-8 text-green-600" />
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-espresso-600 dark:text-espresso-400">Reservations</p>
                      <p className="text-2xl font-bold text-espresso-900 dark:text-cream-50">
                        {stats?.totalReservations || 0}
                      </p>
                    </div>
                    <Calendar className="h-8 w-8 text-blue-600" />
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-espresso-600 dark:text-espresso-400">Pending Orders</p>
                      <p className="text-2xl font-bold text-espresso-900 dark:text-cream-50">
                        {stats?.pendingOrders || 0}
                      </p>
                    </div>
                    <Package className="h-8 w-8 text-orange-600" />
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-espresso-600 dark:text-espresso-400">Pending Reservations</p>
                      <p className="text-2xl font-bold text-espresso-900 dark:text-cream-50">
                        {stats?.pendingReservations || 0}
                      </p>
                    </div>
                    <CalendarIcon className="h-8 w-8 text-purple-600" />
                  </div>
                </Card>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <Card className="p-6">
                  <h3 className="mb-4 text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                    Quick Actions
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Link to="/menu">
                      <button className="w-full rounded-lg border border-espresso-200 bg-white p-4 text-left hover:bg-espresso-50 dark:border-espresso-700 dark:bg-espresso-900 dark:hover:bg-espresso-800">
                        <Menu className="mb-2 h-5 w-5 text-gold-600" />
                        <p className="font-semibold text-espresso-900 dark:text-cream-50">Manage Menu</p>
                      </button>
                    </Link>
                    <Link to="/events">
                      <button className="w-full rounded-lg border border-espresso-200 bg-white p-4 text-left hover:bg-espresso-50 dark:border-espresso-700 dark:bg-espresso-900 dark:hover:bg-espresso-800">
                        <Calendar className="mb-2 h-5 w-5 text-gold-600" />
                        <p className="font-semibold text-espresso-900 dark:text-cream-50">Manage Events</p>
                      </button>
                    </Link>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="mb-4 text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                    Recent Activity
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                      <span className="text-espresso-600 dark:text-espresso-400">
                        New order received
                      </span>
                      <span className="ml-auto text-espresso-400">2 min ago</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="h-2 w-2 rounded-full bg-blue-500" />
                      <span className="text-espresso-600 dark:text-espresso-400">
                        New reservation
                      </span>
                      <span className="ml-auto text-espresso-400">15 min ago</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="h-2 w-2 rounded-full bg-gold-500" />
                      <span className="text-espresso-600 dark:text-espresso-400">
                        New user registered
                      </span>
                      <span className="ml-auto text-espresso-400">1 hour ago</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <h2 className="mb-6 text-3xl font-serif font-bold text-espresso-900 dark:text-cream-50">
                Order Management
              </h2>
              <Card className="p-6">
                <p className="text-espresso-600 dark:text-espresso-400">
                  Order management interface - View, update status, and manage all orders
                </p>
              </Card>
            </div>
          )}

          {activeTab === 'reservations' && (
            <div>
              <h2 className="mb-6 text-3xl font-serif font-bold text-espresso-900 dark:text-cream-50">
                Reservation Management
              </h2>
              <Card className="p-6">
                <p className="text-espresso-600 dark:text-espresso-400">
                  Reservation management interface - View, confirm, and manage table reservations
                </p>
              </Card>
            </div>
          )}

          {activeTab === 'menu' && (
            <div>
              <h2 className="mb-6 text-3xl font-serif font-bold text-espresso-900 dark:text-cream-50">
                Menu Management
              </h2>
              <Card className="p-6">
                <p className="text-espresso-600 dark:text-espresso-400">
                  Menu management interface - Add, edit, and remove menu items
                </p>
              </Card>
            </div>
          )}

          {activeTab === 'events' && (
            <div>
              <h2 className="mb-6 text-3xl font-serif font-bold text-espresso-900 dark:text-cream-50">
                Event Management
              </h2>
              <Card className="p-6">
                <p className="text-espresso-600 dark:text-espresso-400">
                  Event management interface - Create and manage cafe events
                </p>
              </Card>
            </div>
          )}

          {activeTab === 'users' && (
            <div>
              <h2 className="mb-6 text-3xl font-serif font-bold text-espresso-900 dark:text-cream-50">
                User Management
              </h2>
              <Card className="p-6">
                <p className="text-espresso-600 dark:text-espresso-400">
                  User management interface - View and manage customer accounts
                </p>
              </Card>
            </div>
          )}

          {activeTab === 'sales' && (
            <div>
              <h2 className="mb-6 text-3xl font-serif font-bold text-espresso-900 dark:text-cream-50">
                Sales Reports
              </h2>
              <Card className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <BarChart3 className="h-8 w-8 text-gold-600" />
                  <div>
                    <p className="text-sm text-espresso-600 dark:text-espresso-400">Total Revenue</p>
                    <p className="text-2xl font-bold text-espresso-900 dark:text-cream-50">
                      ₹{stats?.totalRevenue?.toLocaleString() || 0}
                    </p>
                  </div>
                </div>
                <p className="text-espresso-600 dark:text-espresso-400">
                  Detailed sales analytics and reports coming soon
                </p>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default AdminDashboard
