import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Star, Coffee, Cake, Music, Calendar, MapPin } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import Rating from '@/components/ui/Rating'
import { formatPrice } from '@/lib/utils'

const Home = () => {
  const featuredItems = [
    {
      _id: '1',
      name: 'Velvet Signature Latte',
      description: 'Our signature blend with vanilla bean and caramel drizzle',
      price: 350,
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800',
      rating: 4.9,
      reviewCount: 234,
      category: 'coffee',
      isSignature: true,
    },
    {
      _id: '2',
      name: 'Truffle Hot Chocolate',
      description: 'Rich Belgian chocolate with white truffle essence',
      price: 420,
      image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=800',
      rating: 4.8,
      reviewCount: 189,
      category: 'coffee',
      isSignature: true,
    },
    {
      _id: '3',
      name: 'Matcha Tiramisu',
      description: 'Japanese green tea meets Italian classic',
      price: 550,
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800',
      rating: 4.9,
      reviewCount: 156,
      category: 'desserts',
      isSignature: true,
    },
  ]

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Food Blogger',
      content: 'The most exquisite coffee experience in Delhi. The ambiance is pure luxury.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      rating: 5,
    },
    {
      name: 'Rahul Mehta',
      role: 'Entrepreneur',
      content: 'Perfect for business meetings. The service is impeccable and the coffee is outstanding.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      rating: 5,
    },
    {
      name: 'Ananya Patel',
      role: 'Designer',
      content: 'A visual and culinary masterpiece. Every visit feels like a special occasion.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      rating: 5,
    },
  ]

  const events = [
    {
      _id: '1',
      title: 'Jazz Night',
      date: '2024-01-20',
      time: '7:00 PM',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800',
      type: 'live-music',
    },
    {
      _id: '2',
      title: 'Coffee Tasting Workshop',
      date: '2024-01-25',
      time: '3:00 PM',
      image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800',
      type: 'tasting',
    },
    {
      _id: '3',
      title: 'Open Mic Poetry',
      date: '2024-01-27',
      time: '6:00 PM',
      image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800',
      type: 'open-mic',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-espresso-900 via-espresso-800 to-espresso-950">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920')] bg-cover bg-center opacity-30" />
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="mb-6 text-5xl font-serif font-bold text-cream-50 sm:text-6xl lg:text-7xl">
              Where Every Cup
              <span className="block text-gradient">Tells a Story</span>
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-cream-200 sm:text-xl">
              Experience the art of coffee in an atmosphere of elegance and luxury. 
              Premium blends, artisanal creations, and unforgettable moments await.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link to="/menu">
                <Button size="lg" className="w-full sm:w-auto">
                  Explore Menu
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/reservation">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Reserve a Table
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="h-8 w-5 rounded-full border-2 border-gold-400">
            <div className="mx-auto mt-2 h-2 w-1 rounded-full bg-gold-400" />
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 bg-cream-50 dark:bg-espresso-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-4xl font-serif font-bold text-espresso-900 dark:text-cream-50">
              Signature Creations
            </h2>
            <p className="mx-auto max-w-2xl text-espresso-600 dark:text-espresso-400">
              Our master baristas craft each drink with precision and passion
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredItems.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden group">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {item.isSignature && (
                      <div className="absolute top-4 left-4">
                        <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-semibold text-espresso-950">
                          Signature
                        </span>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <h3 className="mb-2 text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                      {item.name}
                    </h3>
                    <p className="mb-4 text-sm text-espresso-600 dark:text-espresso-400">
                      {item.description}
                    </p>
                    <div className="mb-4">
                      <Rating value={item.rating} count={item.reviewCount} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-espresso-900 dark:text-cream-50">
                        {formatPrice(item.price)}
                      </span>
                      <Link to={`/menu/${item._id}`}>
                        <Button size="sm">View Details</Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/menu">
              <Button variant="outline" size="lg">
                View Full Menu
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-espresso-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Coffee,
                title: 'Premium Coffee',
                description: 'Sourced from the finest estates worldwide',
              },
              {
                icon: Cake,
                title: 'Artisan Pastries',
                description: 'Freshly baked daily by master chefs',
              },
              {
                icon: Music,
                title: 'Live Entertainment',
                description: 'Jazz nights and cultural performances',
              },
              {
                icon: Calendar,
                title: 'Private Events',
                description: 'Exclusive spaces for your celebrations',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold-100 dark:bg-gold-900">
                  <feature.icon className="h-8 w-8 text-gold-600 dark:text-gold-400" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-espresso-900 dark:text-cream-50">
                  {feature.title}
                </h3>
                <p className="text-sm text-espresso-600 dark:text-espresso-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-espresso-900 text-cream-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-4xl font-serif font-bold">
              What Our Guests Say
            </h2>
            <p className="mx-auto max-w-2xl text-espresso-300">
              Join thousands of satisfied patrons who have made Velvet Brew their sanctuary
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full bg-espresso-800 dark:bg-espresso-800">
                  <CardContent className="p-6">
                    <div className="mb-4 flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
                      ))}
                    </div>
                    <p className="mb-4 text-espresso-200">"{testimonial.content}"</p>
                    <div className="flex items-center gap-3">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="h-12 w-12 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-semibold text-cream-50">{testimonial.name}</p>
                        <p className="text-sm text-espresso-400">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-20 bg-cream-50 dark:bg-espresso-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-4xl font-serif font-bold text-espresso-900 dark:text-cream-50">
              Upcoming Events
            </h2>
            <p className="mx-auto max-w-2xl text-espresso-600 dark:text-espresso-400">
              Experience live music, workshops, and special gatherings
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event, index) => (
              <motion.div
                key={event._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden group">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="rounded-full bg-espresso-900/80 px-3 py-1 text-xs font-semibold text-cream-50 backdrop-blur-sm">
                        {event.type.replace('-', ' ')}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="mb-2 text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                      {event.title}
                    </h3>
                    <div className="mb-4 flex items-center gap-4 text-sm text-espresso-600 dark:text-espresso-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {event.time}
                      </span>
                    </div>
                    <Link to={`/events/${event._id}`}>
                      <Button variant="outline" size="sm" className="w-full">
                        Learn More
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/events">
              <Button variant="outline" size="lg">
                View All Events
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 gradient-gold">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-4xl font-serif font-bold text-espresso-950">
            Join Our Coffee Club
          </h2>
          <p className="mb-8 text-espresso-800">
            Subscribe for exclusive offers, new menu launches, and special event invitations
          </p>
          <form className="flex flex-col gap-4 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-lg border-0 px-6 py-3 text-espresso-900 focus:ring-2 focus:ring-espresso-900"
            />
            <Button variant="secondary" size="lg" className="bg-espresso-900 text-cream-50">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </div>
  )
}

export default Home
