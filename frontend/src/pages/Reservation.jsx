import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, Users, MapPin, CheckCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Textarea from '@/components/ui/Textarea'
import { useAuth } from '@/contexts/AuthContext'
import axios from 'axios'
import toast from 'react-hot-toast'

const Reservation = () => {
  const { user, isAuthenticated } = useAuth()
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    date: '',
    time: '',
    guestCount: '2',
    specialRequests: '',
  })

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
    '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM',
  ]

  const guestOptions = Array.from({ length: 10 }, (_, i) => ({
    value: String(i + 1),
    label: `${i + 1} Guest${i > 0 ? 's' : ''}`,
  }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!isAuthenticated) {
      toast.error('Please login to make a reservation')
      return
    }

    setLoading(true)
    try {
      await axios.post('/api/reservations', formData)
      toast.success('Reservation submitted successfully!')
      setSubmitted(true)
    } catch (error) {
      console.error('Error making reservation:', error)
      toast.error('Failed to make reservation. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-cream-50 dark:bg-espresso-950 py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <Card className="p-8 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
              <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
            </div>
            <h1 className="mb-4 text-3xl font-serif font-bold text-espresso-900 dark:text-cream-50">
              Reservation Confirmed!
            </h1>
            <p className="mb-6 text-espresso-600 dark:text-espresso-400">
              Thank you for choosing Velvet Brew. We've received your reservation request 
              and will send a confirmation email shortly.
            </p>
            <div className="rounded-lg bg-espresso-50 p-6 text-left dark:bg-espresso-900">
              <h3 className="mb-4 font-semibold text-espresso-900 dark:text-cream-50">
                Reservation Details
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-espresso-600 dark:text-espresso-400">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(formData.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-2 text-espresso-600 dark:text-espresso-400">
                  <Clock className="h-4 w-4" />
                  <span>{formData.time}</span>
                </div>
                <div className="flex items-center gap-2 text-espresso-600 dark:text-espresso-400">
                  <Users className="h-4 w-4" />
                  <span>{formData.guestCount} guest(s)</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-espresso-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="mb-4 text-4xl font-serif font-bold text-espresso-900 dark:text-cream-50">
              Reserve Your Table
            </h1>
            <p className="mb-8 text-espresso-600 dark:text-espresso-400">
              Book a table at Velvet Brew for an unforgettable dining experience
            </p>

            <Card className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                  <Input
                    label="Phone"
                    placeholder="Your phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>

                <Input
                  label="Email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                  <Select
                    label="Time"
                    options={timeSlots.map(time => ({ value: time, label: time }))}
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    required
                  />
                </div>

                <Select
                  label="Number of Guests"
                  options={guestOptions}
                  value={formData.guestCount}
                  onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                  required
                />

                <Textarea
                  label="Special Requests (Optional)"
                  placeholder="Any dietary requirements or special occasions..."
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  rows={3}
                />

                <Button
                  type="submit"
                  size="lg"
                  loading={loading}
                  className="w-full"
                >
                  Confirm Reservation
                </Button>

                {!isAuthenticated && (
                  <p className="text-center text-sm text-espresso-500 dark:text-espresso-400">
                    Please login to complete your reservation
                  </p>
                )}
              </form>
            </Card>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <Card className="p-6">
              <h2 className="mb-4 text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                Location
              </h2>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-1 text-gold-600 flex-shrink-0" />
                <div>
                  <p className="text-espresso-900 dark:text-cream-50">
                    123 Premium Street
                  </p>
                  <p className="text-espresso-600 dark:text-espresso-400">
                    Connaught Place, New Delhi - 110001
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="mb-4 text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                Hours
              </h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-espresso-600 dark:text-espresso-400">Monday - Friday</span>
                  <span className="text-espresso-900 dark:text-cream-50">7:00 AM - 11:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-espresso-600 dark:text-espresso-400">Saturday</span>
                  <span className="text-espresso-900 dark:text-cream-50">8:00 AM - 12:00 AM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-espresso-600 dark:text-espresso-400">Sunday</span>
                  <span className="text-espresso-900 dark:text-cream-50">8:00 AM - 10:00 PM</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="mb-4 text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                Reservation Policy
              </h2>
              <ul className="space-y-2 text-sm text-espresso-600 dark:text-espresso-400">
                <li>• Tables are held for 15 minutes past reservation time</li>
                <li>• For parties of 6 or more, please call us directly</li>
                <li>• Cancellations should be made at least 2 hours in advance</li>
                <li>• Special occasions can be accommodated with prior notice</li>
              </ul>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Reservation
