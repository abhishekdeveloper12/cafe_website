import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Coffee, Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Card from '@/components/ui/Card'
import toast from 'react-hot-toast'

const ForgotPassword = () => {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    setSubmitted(true)
    setLoading(false)
    toast.success('Password reset link sent to your email')
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-50 dark:bg-espresso-950 py-12 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <Card className="p-8 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
              <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
            </div>
            <h1 className="mb-4 text-3xl font-serif font-bold text-espresso-900 dark:text-cream-50">
              Check Your Email
            </h1>
            <p className="mb-6 text-espresso-600 dark:text-espresso-400">
              We've sent a password reset link to{' '}
              <span className="font-semibold text-espresso-900 dark:text-cream-50">{email}</span>
            </p>
            <p className="mb-8 text-sm text-espresso-500 dark:text-espresso-400">
              The link will expire in 24 hours. If you don't receive it, check your spam folder.
            </p>
            <Link to="/login">
              <Button variant="outline" className="w-full">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Login
              </Button>
            </Link>
          </Card>
        </motion.div>
      </div>
    )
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
            Forgot Password?
          </h1>
          <p className="mt-2 text-espresso-600 dark:text-espresso-400">
            Enter your email to receive a reset link
          </p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Email"
              type="email"
              placeholder="your@email.com"
              icon={<Mail className="h-5 w-5" />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Button type="submit" size="lg" loading={loading} className="w-full">
              Send Reset Link
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm text-espresso-600 hover:text-gold-600 dark:text-espresso-400"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Login
            </Link>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}

export default ForgotPassword
