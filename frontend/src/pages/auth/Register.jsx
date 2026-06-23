import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Coffee, Mail, Lock, User, Phone, ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Card from '@/components/ui/Card'
import { useAuth } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'

const Register = () => {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await register(formData.name, formData.email, formData.password, formData.phone)
      toast.success('Registration successful!')
      navigate('/')
    } catch (error) {
      console.error('Registration error:', error)
      toast.error(error.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream-50 dark:bg-espresso-950 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full gradient-gold">
              <Coffee className="h-6 w-6 text-espresso-950" />
            </div>
            <span className="text-2xl font-serif font-bold text-gradient">
              Velvet Brew
            </span>
          </Link>
          <h1 className="text-3xl font-serif font-bold text-espresso-900 dark:text-cream-50">
            Create Account
          </h1>
          <p className="mt-2 text-espresso-600 dark:text-espresso-400">
            Join Velvet Brew for exclusive offers
          </p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Full Name"
              placeholder="John Doe"
              icon={<User className="h-5 w-5" />}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <Input
              label="Email"
              type="email"
              placeholder="your@email.com"
              icon={<Mail className="h-5 w-5" />}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />

            <Input
              label="Phone Number"
              placeholder="+91 98765 43210"
              icon={<Phone className="h-5 w-5" />}
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              icon={<Lock className="h-5 w-5" />}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              minLength={6}
            />

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                required
                className="mt-1 rounded border-espresso-300"
              />
              <label className="text-sm text-espresso-600 dark:text-espresso-400">
                I agree to the{' '}
                <Link to="#" className="text-gold-600 hover:text-gold-700">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="#" className="text-gold-600 hover:text-gold-700">
                  Privacy Policy
                </Link>
              </label>
            </div>

            <Button type="submit" size="lg" loading={loading} className="w-full">
              Create Account
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-espresso-600 dark:text-espresso-400">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-gold-600 hover:text-gold-700">
                Sign in
              </Link>
            </p>
          </div>
        </Card>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-espresso-600 hover:text-gold-600 dark:text-espresso-400"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
            Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default Register
