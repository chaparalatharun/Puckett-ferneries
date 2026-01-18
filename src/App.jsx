import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Leaf, ArrowRight, Facebook, Instagram, Linkedin } from 'lucide-react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Hydroseal from './pages/Hydroseal';
import Contact from './pages/Contact';
import Quote from './pages/Quote';
import Partners from './pages/Partners';
import About from './pages/About';

const Footer = () => (
  <footer className="bg-gradient-to-br from-green-900 via-green-800 to-green-900 text-white relative overflow-hidden">
    {/* Animated Background */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-green-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-green-400/15 rounded-full blur-3xl"></div>
    </div>

    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
      {/* Top Section - Newsletter CTA */}
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-12 flex flex-col md:flex-row items-center justify-between gap-6 border border-white/20">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-green-500/30 rounded-xl">
            <Leaf size={28} className="text-green-300" />
          </div>
          <div>
            <h3 className="text-xl font-serif font-bold text-white">Ready to grow with us?</h3>
            <p className="text-green-200 text-sm">Get started with premium wholesale foliage today.</p>
          </div>
        </div>
        <Link
          to="/quote"
          className="group flex items-center space-x-2 bg-white text-green-800 px-6 py-3 rounded-xl font-semibold hover:bg-green-100 transition-all duration-300"
        >
          <span>Request a Quote</span>
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Brand Column */}
        <div className="lg:col-span-1">
          <div className="flex items-center space-x-2 mb-4">
            <div className="p-2 bg-green-500/30 rounded-lg">
              <Leaf size={24} className="text-green-300" />
            </div>
            <h3 className="text-xl font-serif font-bold text-white">John A. Puckett Ferneries</h3>
          </div>
          <p className="text-green-200 text-sm mb-6 leading-relaxed">
            Three generations of Florida's finest wholesale foliage growers. Quality greenery delivered with care since 1980.
          </p>
          <div className="flex items-center space-x-3">
            <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors group">
              <Facebook size={18} className="text-green-200 group-hover:text-white transition-colors" />
            </a>
            <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors group">
              <Instagram size={18} className="text-green-200 group-hover:text-white transition-colors" />
            </a>
            <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors group">
              <Linkedin size={18} className="text-green-200 group-hover:text-white transition-colors" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif font-bold mb-5 text-lg text-white">Quick Links</h4>
          <ul className="space-y-3">
            {[
              { to: '/products', label: 'Our Products' },
              { to: '/hydroseal', label: 'Hydroseal Process' },
              { to: '/about', label: 'About Us' },
              { to: '/partners', label: 'Partners' },
              { to: '/quote', label: 'Request Quote' },
            ].map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-green-200 hover:text-white transition-colors text-sm inline-flex items-center space-x-2 group"
                >
                  <ArrowRight size={14} className="opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  <span>{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-serif font-bold mb-5 text-lg text-white">Contact</h4>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3">
              <div className="p-2 bg-green-500/30 rounded-lg flex-shrink-0">
                <MapPin size={16} className="text-green-300" />
              </div>
              <div>
                <p className="text-green-200 text-sm">Barberville, FL</p>
                <p className="text-xs text-green-300 mt-1">Family-owned and operated</p>
              </div>
            </li>
            <li className="flex items-center space-x-3">
              <div className="p-2 bg-green-500/30 rounded-lg">
                <Phone size={16} className="text-green-300" />
              </div>
              <span className="text-green-200 text-sm">1-888-508-0505</span>
            </li>
            <li className="flex items-center space-x-3">
              <div className="p-2 bg-green-500/30 rounded-lg">
                <Mail size={16} className="text-green-300" />
              </div>
              <span className="text-green-200 text-sm">info@puckettferneries.com</span>
            </li>
          </ul>
        </div>

        {/* Business Hours */}
        <div>
          <h4 className="font-serif font-bold mb-5 text-lg text-white">Business Hours</h4>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-green-200">Monday - Friday</span>
              <span className="text-white font-medium">7:00 AM - 4:00 PM</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-green-200">Saturday</span>
              <span className="text-white font-medium">7:00 AM - 12:00 PM</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-green-200">Sunday</span>
              <span className="text-white font-medium">Closed</span>
            </div>
            <p className="text-xs text-green-300 pt-2 border-t border-green-700">Eastern Time (ET)</p>
          </div>
          <div className="mt-6 p-4 bg-white/10 rounded-xl">
            <p className="text-xs text-green-200">
              <span className="text-green-300 font-semibold">Need urgent assistance?</span><br />
              Call us for time-sensitive orders.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-green-700/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-green-200">&copy; {new Date().getFullYear()} John A. Puckett Ferneries. All Rights Reserved.</p>
        <div className="flex items-center space-x-6 text-sm text-green-200">
          <span className="flex items-center space-x-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span>Premium Florida Foliage Since 1980</span>
          </span>
        </div>
      </div>
    </div>
  </footer>
);


function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-brand-light">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/hydroseal" element={<Hydroseal />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/quote" element={<Quote />} />
            <Route path="/partners" element={<Partners />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App