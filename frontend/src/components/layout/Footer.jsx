import { Link } from 'react-router-dom'
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Coffee } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-espresso-900 text-cream-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-gold">
                <Coffee className="h-5 w-5 text-espresso-950" />
              </div>
              <span className="text-xl font-serif font-bold text-cream-50">
                Velvet Brew
              </span>
            </div>
            <p className="text-sm text-espresso-300">
              Experience the art of coffee in an atmosphere of elegance and luxury.
              Where every cup tells a story.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-espresso-400 hover:text-gold-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-espresso-400 hover:text-gold-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-espresso-400 hover:text-gold-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-serif font-semibold text-cream-50">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/menu" className="text-sm text-espresso-300 hover:text-gold-400 transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-sm text-espresso-300 hover:text-gold-400 transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/reservation" className="text-sm text-espresso-300 hover:text-gold-400 transition-colors">
                  Reservations
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-espresso-300 hover:text-gold-400 transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-serif font-semibold text-cream-50">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-espresso-300">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-gold-400" />
                <span>123 Premium Street, Connaught Place, New Delhi - 110001</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-espresso-300">
                <Phone className="h-4 w-4 text-gold-400" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-espresso-300">
                <Mail className="h-4 w-4 text-gold-400" />
                <span>hello@velvetbrew.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="mb-4 font-serif font-semibold text-cream-50">Hours</h3>
            <ul className="space-y-2 text-sm text-espresso-300">
              <li className="flex justify-between">
                <span>Monday - Friday</span>
                <span>7:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span>8:00 AM - 12:00 AM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span>8:00 AM - 10:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-espresso-800 pt-8 text-center text-sm text-espresso-400">
          <p>&copy; 2024 Velvet Brew. All rights reserved. Crafted with ☕ and passion.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
