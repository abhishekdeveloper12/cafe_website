import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingCart, User, Moon, Sun, Heart } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useCart } from '@/contexts/CartContext'
import { useTheme } from '@/contexts/ThemeContext'
import { cn } from '@/lib/utils'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const { user, isAuthenticated, logout } = useAuth()
  const { getCartCount } = useCart()
  const { isDark, toggleTheme } = useTheme()

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Events', path: '/events' },
    { name: 'About', path: '/about' },
    { name: 'Reservation', path: '/reservation' },
  ]

  return (
    <nav className="sticky top-0 z-50 glass border-b border-espresso-100 dark:border-espresso-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-gold">
              <span className="text-xl font-serif font-bold text-espresso-950">V</span>
            </div>
            <span className="text-xl font-serif font-bold text-gradient">
              Velvet Brew
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-gold-600',
                  location.pathname === link.path
                    ? 'text-espresso-900 dark:text-cream-50'
                    : 'text-espresso-600 dark:text-espresso-400'
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="rounded-lg p-2 text-espresso-600 transition-colors hover:bg-espresso-100 dark:text-cream-400 dark:hover:bg-espresso-800"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative rounded-lg p-2 text-espresso-600 transition-colors hover:bg-espresso-100 dark:text-cream-400 dark:hover:bg-espresso-800"
            >
              <ShoppingCart className="h-5 w-5" />
              {getCartCount() > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold-500 text-xs font-bold text-espresso-950">
                  {getCartCount()}
                </span>
              )}
            </Link>

            {/* User */}
            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center gap-2 rounded-lg p-2 text-espresso-600 transition-colors hover:bg-espresso-100 dark:text-cream-400 dark:hover:bg-espresso-800">
                  <User className="h-5 w-5" />
                </button>
                <div className="absolute right-0 top-full mt-2 w-48 rounded-lg bg-white shadow-xl dark:bg-espresso-900 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <div className="p-2">
                    <p className="px-3 py-2 text-sm font-medium text-espresso-900 dark:text-cream-50">
                      {user?.name}
                    </p>
                    <hr className="my-2 border-espresso-100 dark:border-espresso-800" />
                    <Link
                      to="/dashboard"
                      className="block px-3 py-2 text-sm text-espresso-600 hover:bg-espresso-50 dark:text-espresso-400 dark:hover:bg-espresso-800"
                    >
                      Dashboard
                    </Link>
                    {user?.role === 'admin' && (
                      <Link
                        to="/admin"
                        className="block px-3 py-2 text-sm text-espresso-600 hover:bg-espresso-50 dark:text-espresso-400 dark:hover:bg-espresso-800"
                      >
                        Admin Panel
                      </Link>
                    )}
                    <button
                      onClick={logout}
                      className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:block rounded-lg px-4 py-2 text-sm font-medium text-espresso-600 transition-colors hover:bg-espresso-100 dark:text-cream-400 dark:hover:bg-espresso-800"
              >
                Login
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden rounded-lg p-2 text-espresso-600 transition-colors hover:bg-espresso-100 dark:text-cream-400 dark:hover:bg-espresso-800"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-espresso-100 dark:border-espresso-800">
          <div className="space-y-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'block px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  location.pathname === link.path
                    ? 'bg-espresso-100 text-espresso-900 dark:bg-espresso-800 dark:text-cream-50'
                    : 'text-espresso-600 hover:bg-espresso-50 dark:text-espresso-400 dark:hover:bg-espresso-800'
                )}
              >
                {link.name}
              </Link>
            ))}
            {!isAuthenticated && (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-espresso-600 hover:bg-espresso-50 dark:text-espresso-400 dark:hover:bg-espresso-800"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
