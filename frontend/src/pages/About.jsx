import { motion } from 'framer-motion'
import { Award, Leaf, Heart, Users, Coffee, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

const About = () => {
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We pursue perfection in every cup, from bean selection to final presentation.',
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Our love for coffee drives us to create exceptional experiences daily.',
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'We source responsibly and minimize our environmental footprint.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building connections, one conversation at a time.',
    },
  ]

  const team = [
    {
      name: 'Arjun Kapoor',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      bio: 'Former barista champion with a vision to revolutionize India\'s cafe culture.',
    },
    {
      name: 'Priya Sharma',
      role: 'Head Barista',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      bio: 'Award-winning barista with 10+ years of experience in specialty coffee.',
    },
    {
      name: 'Rahul Mehta',
      role: 'Executive Chef',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      bio: 'Culinary artist creating fusion desserts that delight the senses.',
    },
  ]

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-espresso-950">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-espresso-900 via-espresso-800 to-espresso-950">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1920')] bg-cover bg-center opacity-20" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="mb-6 text-5xl font-serif font-bold text-cream-50 sm:text-6xl">
              Our Story
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-cream-200">
              From a small dream to Delhi's most beloved premium cafe destination
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white dark:bg-espresso-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800"
                alt="Our story"
                className="rounded-2xl shadow-premium"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6 text-4xl font-serif font-bold text-espresso-900 dark:text-cream-50">
                The Beginning
              </h2>
              <p className="mb-4 text-lg text-espresso-600 dark:text-espresso-400">
                Velvet Brew was born in 2018 from a simple observation: Delhi deserved a cafe 
                that offered more than just coffee—it deserved an experience.
              </p>
              <p className="mb-4 text-lg text-espresso-600 dark:text-espresso-400">
                Our founder, Arjun Kapoor, spent years traveling the world's coffee capitals, 
                studying the art of coffee making and understanding what makes a great cafe truly exceptional.
              </p>
              <p className="text-lg text-espresso-600 dark:text-espresso-400">
                Today, Velvet Brew stands as a testament to that vision—a place where premium 
                quality meets warm hospitality, where every visit feels like coming home.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-cream-50 dark:bg-espresso-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-4xl font-serif font-bold text-espresso-900 dark:text-cream-50">
              Our Values
            </h2>
            <p className="mx-auto max-w-2xl text-espresso-600 dark:text-espresso-400">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 text-center h-full">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold-100 dark:bg-gold-900">
                    <value.icon className="h-8 w-8 text-gold-600 dark:text-gold-400" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-espresso-900 dark:text-cream-50">
                    {value.title}
                  </h3>
                  <p className="text-sm text-espresso-600 dark:text-espresso-400">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-espresso-900 text-cream-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6 text-4xl font-serif font-bold">
                Our Mission
              </h2>
              <p className="mb-6 text-lg text-espresso-300">
                To create spaces where people can connect, create, and find inspiration 
                over exceptional coffee and food. We believe that great experiences 
                start with great hospitality.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Target className="h-6 w-6 text-gold-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold">Premium Quality</h3>
                    <p className="text-espresso-400">Only the finest beans and ingredients make it to your cup.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Coffee className="h-6 w-6 text-gold-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold">Artisan Craft</h3>
                    <p className="text-espresso-400">Every drink is crafted with precision and passion.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800"
                alt="Our mission"
                className="rounded-2xl shadow-premium"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white dark:bg-espresso-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-4xl font-serif font-bold text-espresso-900 dark:text-cream-50">
              Meet Our Team
            </h2>
            <p className="mx-auto max-w-2xl text-espresso-600 dark:text-espresso-400">
              The passionate people behind your perfect cup
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-64 w-full object-cover"
                  />
                  <div className="p-6">
                    <h3 className="mb-1 text-xl font-serif font-semibold text-espresso-900 dark:text-cream-50">
                      {member.name}
                    </h3>
                    <p className="mb-3 text-gold-600">{member.role}</p>
                    <p className="text-sm text-espresso-600 dark:text-espresso-400">
                      {member.bio}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-20 bg-cream-50 dark:bg-espresso-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800"
                alt="Sustainability"
                className="rounded-2xl shadow-premium"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6 text-4xl font-serif font-bold text-espresso-900 dark:text-cream-50">
                Sustainability
              </h2>
              <p className="mb-4 text-lg text-espresso-600 dark:text-espresso-400">
                We believe that great coffee shouldn't come at the expense of our planet. 
                That's why sustainability is at the heart of everything we do.
              </p>
              <ul className="space-y-3 text-lg text-espresso-600 dark:text-espresso-400">
                <li className="flex items-start gap-3">
                  <Leaf className="h-5 w-5 text-green-600 flex-shrink-0 mt-1" />
                  <span>Ethically sourced beans from certified farms</span>
                </li>
                <li className="flex items-start gap-3">
                  <Leaf className="h-5 w-5 text-green-600 flex-shrink-0 mt-1" />
                  <span>Biodegradable packaging and utensils</span>
                </li>
                <li className="flex items-start gap-3">
                  <Leaf className="h-5 w-5 text-green-600 flex-shrink-0 mt-1" />
                  <span>Energy-efficient equipment and practices</span>
                </li>
                <li className="flex items-start gap-3">
                  <Leaf className="h-5 w-5 text-green-600 flex-shrink-0 mt-1" />
                  <span>Partnerships with local organic suppliers</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-gold">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 text-4xl font-serif font-bold text-espresso-950">
            Join Our Journey
          </h2>
          <p className="mb-8 text-lg text-espresso-800">
            Be part of the Velvet Brew story. Visit us today and experience the difference.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link to="/menu">
              <Button variant="secondary" size="lg" className="bg-espresso-900 text-cream-50">
                Explore Menu
              </Button>
            </Link>
            <Link to="/reservation">
              <Button size="lg">
                Book a Table
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
