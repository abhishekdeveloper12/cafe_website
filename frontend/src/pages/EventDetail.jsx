import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Users, Music, ArrowLeft, CheckCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Input from '@/components/ui/Input'
import { useAuth } from '@/contexts/AuthContext'
import axios from 'axios'
import toast from 'react-hot-toast'

const EventDetail = () => {
  const { id } = useParams()
  const { user, isAuthenticated } = useAuth()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [bookingLoading, setBookingLoading] = useState(false)
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    tickets: '1',
  })

  useEffect(() => {
    fetchEvent()
  }, [id])

  const fetchEvent = async () => {
    try {
      const response = await axios.get(`/api/events/${id}`)
      setEvent(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching event:', error)
      setLoading(false)
    }
  }

  const handleBooking = async (e) => {
    e.preventDefault()
    
    if (!isAuthenticated) {
      toast.error('Please login to book an event')
      return
    }

    setBookingLoading(true)
    try {
      await axios.post(`/api/events/${id}/book`, {
        ...formData,
        tickets: parseInt(formData.tickets),
      })
      toast.success('Event booked successfully!')
      setShowBookingForm(false)
      fetchEvent() // Refresh to update booking count
    } catch (error) {
      console.error('Error booking event:', error)
      toast.error('Failed to book event. Please try again.')
    } finally {
      setBookingLoading(false)
    }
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

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-espresso-600 dark:text-espresso-400">Event not found</p>
      </div>
    )
  }

  const isSoldOut = event.bookedCount >= event.capacity

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-espresso-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/events" className="inline-flex items-center gap-2 text-espresso-600 hover:text-gold-600 dark:text-espresso-400 mb-8">
          <ArrowLeft className="h-4 w-4" />
          Back to Events
        </Link>

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="mb-8 overflow-hidden rounded-2xl">
                <img
                  src={event.image}
                  alt={event.title}
                  className="h-96 w-full object-cover"
                />
              </div>

              <div className="mb-6">
                <h1 className="mb-4 text-4xl font-serif font-bold text-espresso-900 dark:text-cream-50">
                  {event.title}
                </h1>
                <p className="text-lg text-espresso-600 dark:text-espresso-400">
                  {event.description}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-gold-600" />
                  <div>
                    <p className="text-sm text-espresso-600 dark:text-espresso-400">Date</p>
                    <p className="font-semibold text-espresso-900 dark:text-cream-50">
                      {new Date(event.date).toLocaleDateString('en-US', { 
                        weekday: 'short', 
                        month: 'short', 
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-gold-600" />
                  <div>
                    <p className="text-sm text-espresso-600 dark:text-espresso-400">Time</p>
                    <p className="font-semibold text-espresso-900 dark:text-cream-50">
                      {event.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-gold-600" />
                  <div>
                    <p className="text-sm text-espresso-600 dark:text-espresso-400">Capacity</p>
                    <p className="font-semibold text-espresso-900 dark:text-cream-50">
                      {event.capacity} guests
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Music className="h-5 w-5 text-gold-600" />
                  <div>
                    <p className="text-sm text-espresso-600 dark:text-espresso-400">Type</p>
                    <p className="font-semibold text-espresso-900 dark:text-cream-50">
                      {event.eventType.replace('-', ' ')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Booking Form */}
              {showBookingForm && (
                <Card className="mb-8 p-6">
                  <h2 className="mb-4 text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                    Book Your Spot
                  </h2>
                  <form onSubmit={handleBooking} className="space-y-4">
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
                    <div>
                      <label className="mb-2 block text-sm font-medium text-espresso-800 dark:text-cream-200">
                        Number of Tickets
                      </label>
                      <select
                        value={formData.tickets}
                        onChange={(e) => setFormData({ ...formData, tickets: e.target.value })}
                        className="w-full rounded-lg border border-espresso-200 bg-white px-4 py-2.5 text-espresso-900 focus:outline-none focus:ring-2 focus:ring-gold-500 dark:bg-espresso-900 dark:border-espresso-700 dark:text-cream-50"
                        required
                      >
                        {Array.from({ length: Math.min(5, event.capacity - event.bookedCount) }, (_, i) => (
                          <option key={i + 1} value={i + 1}>{i + 1} ticket{i > 0 ? 's' : ''}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex gap-3">
                      <Button type="submit" loading={bookingLoading} className="flex-1">
                        Confirm Booking
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowBookingForm(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </Card>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div>
            <Card className="sticky top-24 p-6">
              <div className="mb-6">
                <p className="text-sm text-espresso-600 dark:text-espresso-400 mb-2">Price</p>
                {event.price > 0 ? (
                  <p className="text-3xl font-bold text-espresso-900 dark:text-cream-50">
                    ₹{event.price}
                    <span className="text-lg font-normal text-espresso-600 dark:text-espresso-400">
                      /person
                    </span>
                  </p>
                ) : (
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                    Free
                  </p>
                )}
              </div>

              <div className="mb-6">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-espresso-600 dark:text-espresso-400">Booked</span>
                  <span className="font-semibold text-espresso-900 dark:text-cream-50">
                    {event.bookedCount}/{event.capacity}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-espresso-200 dark:bg-espresso-700">
                  <div
                    className="h-full rounded-full gradient-gold"
                    style={{ width: `${(event.bookedCount / event.capacity) * 100}%` }}
                  />
                </div>
              </div>

              {isSoldOut ? (
                <Button disabled className="w-full">
                  Sold Out
                </Button>
              ) : (
                <Button
                  size="lg"
                  onClick={() => setShowBookingForm(true)}
                  className="w-full"
                >
                  Book Now
                </Button>
              )}

              {!isAuthenticated && (
                <p className="mt-4 text-center text-sm text-espresso-500 dark:text-espresso-400">
                  Login to book this event
                </p>
              )}

              <hr className="my-6 border-espresso-200 dark:border-espresso-700" />

              <div className="space-y-3 text-sm text-espresso-600 dark:text-espresso-400">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Instant confirmation</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Free cancellation up to 24 hours</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Exclusive event access</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventDetail
