import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Leaf } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: '/', text: 'Home' },
    { to: '/products', text: 'Products' },
    { to: '/hydroseal', text: 'Hydroseal' },
    { to: '/about', text: 'About' },
    { to: '/partners', text: 'Partners' },
    { to: '/contact', text: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-medium border-b border-green-100'
          : 'bg-gradient-to-b from-black/50 to-transparent backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-green-500/10 rounded-lg group-hover:bg-green-500/20 transition-colors">
              <Leaf className={`w-6 h-6 ${scrolled ? 'text-green-600' : 'text-white'}`} />
            </div>
            <div>
              <span className={`text-xl font-serif font-bold tracking-tight ${scrolled ? 'text-green-900' : 'text-white'}`}>
                John A. Puckett Ferneries
              </span>
              <p className={`text-xs font-sans ${scrolled ? 'text-gray-600' : 'text-gray-300'}`}>
                Since 1980
              </p>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-sans text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? scrolled
                        ? 'text-green-700 bg-green-100'
                        : 'text-green-300 bg-white/10'
                      : scrolled
                        ? 'text-gray-700 hover:text-green-700 hover:bg-green-50'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {link.text}
              </NavLink>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              to="/quote"
              className={`
              group relative px-6 py-2.5 rounded-lg font-sans font-semibold text-sm
              transition-all duration-300 overflow-hidden inline-block
              ${scrolled
                ? 'bg-green-600 text-white hover:bg-green-700 shadow-soft hover:shadow-medium'
                : 'bg-white text-green-700 hover:bg-green-600 hover:text-white shadow-strong'
              }
            `}>
              <span className="relative z-10">Request Quote</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled
                ? 'text-green-900 hover:bg-gray-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden animate-slide-down bg-white border-t border-gray-200 shadow-strong">
          <div className="container mx-auto px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg font-sans font-medium transition-colors ${
                    isActive
                      ? 'bg-green-600 text-white'
                      : 'text-gray-700 hover:bg-green-50'
                  }`
                }
              >
                {link.text}
              </NavLink>
            ))}
            <Link
              to="/quote"
              onClick={() => setIsOpen(false)}
              className="block w-full mt-4 px-6 py-3 bg-green-600 text-white font-sans font-semibold rounded-lg shadow-medium hover:bg-green-700 transition-colors text-center"
            >
              Request Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
