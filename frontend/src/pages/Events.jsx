import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Users, Music, Mic, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import api from '@/lib/api'

const Events = () => {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  const eventTypes = [
    { id: 'all', name: 'All Events', icon: Sparkles },
    { id: 'live-music', name: 'Live Music', icon: Music },
    { id: 'open-mic', name: 'Open Mic', icon: Mic },
    { id: 'special-event', name: 'Special Events', icon: Sparkles },
    { id: 'tasting', name: 'Tasting', icon: Sparkles },
  ]

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const response = await api.get('/api/events')
      setEvents(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching events:', error)
      setLoading(false)
    }
  }

  const filteredEvents = filter === 'all' 
    ? events 
    : events.filter(event => event.eventType === filter)

  const getEventIcon = (type) => {
    const iconMap = {
      'live-music': Music,
      'open-mic': Mic,
      'special-event': Sparkles,
      'tasting': Sparkles,
    }
    return iconMap[type] || Sparkles
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-gold-500 border-t-transparent mx-auto" />
          <p className="mt-4 text-espresso-600 dark:text-espresso-400">Loading events...</p>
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
            Events & Experiences
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-espresso-600 dark:text-espresso-400">
            Join us for live music, workshops, and special gatherings at Velvet Brew
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {eventTypes.map((type) => {
            const Icon = type.icon
            return (
              <button
                key={type.id}
                onClick={() => setFilter(type.id)}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                  filter === type.id
                    ? 'gradient-gold text-espresso-950'
                    : 'bg-white text-espresso-600 hover:bg-espresso-100 dark:bg-espresso-900 dark:text-espresso-400 dark:hover:bg-espresso-800'
                }`}
              >
                <Icon className="h-4 w-4" />
                {type.name}
              </button>
            )
          })}
        </div>

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-espresso-600 dark:text-espresso-400">
              No events found for this category
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden group">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {event.isFeatured && (
                      <div className="absolute top-4 left-4">
                        <Badge variant="primary">Featured</Badge>
                      </div>
                    )}
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-espresso-900/80 text-cream-50 backdrop-blur-sm">
                        {event.eventType.replace('-', ' ')}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="mb-3 text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                      {event.title}
                    </h3>
                    <p className="mb-4 line-clamp-2 text-sm text-espresso-600 dark:text-espresso-400">
                      {event.description}
                    </p>
                    <div className="mb-4 space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-espresso-600 dark:text-espresso-400">
                        <Calendar className="h-4 w-4" />
                        <span>
                          {new Date(event.date).toLocaleDateString('en-US', { 
                            weekday: 'short', 
                            month: 'short', 
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-espresso-600 dark:text-espresso-400">
                        <Clock className="h-4 w-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-espresso-600 dark:text-espresso-400">
                        <Users className="h-4 w-4" />
                        <span>{event.bookedCount}/{event.capacity} booked</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        {event.price > 0 ? (
                          <span className="text-lg font-bold text-espresso-900 dark:text-cream-50">
                            ₹{event.price}
                          </span>
                        ) : (
                          <span className="text-lg font-bold text-green-600 dark:text-green-400">
                            Free
                          </span>
                        )}
                      </div>
                      <Link to={`/events/${event._id}`}>
                        <Button size="sm">Book Now</Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Info Section */}
        <div className="mt-16">
          <Card className="p-8 bg-espresso-900 text-cream-50 dark:bg-espresso-900">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="mb-4 text-2xl font-serif font-semibold">
                  Host Your Event
                </h3>
                <p className="mb-4 text-espresso-300">
                  Looking to host a private event, corporate gathering, or special celebration? 
                  Velvet Brew offers exclusive spaces for your memorable occasions.
                </p>
                <ul className="space-y-2 text-sm text-espresso-300">
                  <li>• Private dining rooms</li>
                  <li>• Corporate meetings and presentations</li>
                  <li>• Birthday celebrations</li>
                  <li>• Product launches</li>
                </ul>
              </div>
              <div className="flex items-center justify-center">
                <Button variant="outline" size="lg" className="border-cream-50 text-cream-50 hover:bg-cream-50 hover:text-espresso-900">
                  Contact Us
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Events
