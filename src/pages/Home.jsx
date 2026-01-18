import { ShieldCheck, Globe, Users, ChevronRight, Award, Quote, Star, Truck, Droplets, Leaf, ThermometerSnowflake, CheckCircle2, ArrowRight, ChevronDown, MapPin, Phone, Clock, Store, Calendar, Snowflake, Handshake } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { products } from '../data/products';

// Scroll reveal hook
const useScrollReveal = (threshold = 0.1) => {
  const ref = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsRevealed(true);
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isRevealed];
};

// Animated counter
const AnimatedCounter = ({ end, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [ref, isRevealed] = useScrollReveal(0.5);

  useEffect(() => {
    if (!isRevealed) return;
    let startTime;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isRevealed, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

// Section wrapper for consistent styling
const Section = ({ children, className = "", dark = false, id }) => (
  <section id={id} className={`py-20 lg:py-28 ${dark ? 'bg-green-900 text-white' : 'bg-white'} ${className}`}>
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  </section>
);

// Section header
const SectionHeader = ({ label, title, description, dark = false, center = true }) => (
  <div className={`${center ? 'text-center' : ''} mb-16`}>
    <span className={`inline-block text-sm font-semibold uppercase tracking-widest mb-4 ${dark ? 'text-green-300' : 'text-green-600'}`}>
      {label}
    </span>
    <h2 className={`text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 ${dark ? 'text-white' : 'text-green-900'}`}>
      {title}
    </h2>
    {description && (
      <p className={`text-lg max-w-2xl ${center ? 'mx-auto' : ''} ${dark ? 'text-green-200' : 'text-gray-600'}`}>
        {description}
      </p>
    )}
  </div>
);

// Entry Point Card - Key B2B conversion element
const EntryPointCard = ({ icon, title, description, link, delay }) => {
  const [ref, isRevealed] = useScrollReveal();
  return (
    <Link
      to={link}
      ref={ref}
      className={`group block bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100 hover:border-green-500 hover:shadow-xl transition-all duration-300 ${isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-serif font-bold text-green-900 mb-2 group-hover:text-green-600 transition-colors">
        {title}
      </h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <span className="inline-flex items-center gap-2 text-green-600 font-semibold text-sm group-hover:gap-3 transition-all">
        Get Started <ArrowRight size={16} />
      </span>
    </Link>
  );
};

const Home = () => {
  const [openFAQ, setOpenFAQ] = useState(0);
  const featuredProducts = products.filter(p => p.featured).slice(0, 3);

  const stats = [
    { number: 40, suffix: '+', label: 'Years of Excellence' },
    { number: 1000, suffix: '+', label: 'Wholesale Partners' },
    { number: 50, suffix: 'M+', label: 'Stems Shipped Yearly' },
  ];

  // Entry points - Flipping the dynamic (Company asks user about their needs)
  const entryPoints = [
    {
      icon: <Store size={32} />,
      title: "I'm a Wholesale Florist",
      description: "Reliable weekly supply of premium Florida foliage with volume pricing.",
      link: "/products",
    },
    {
      icon: <Calendar size={32} />,
      title: "I'm Planning an Event",
      description: "Large-scale orders for weddings, corporate events, and installations.",
      link: "/quote",
    },
    {
      icon: <Snowflake size={32} />,
      title: "I Need Seasonal Greenery",
      description: "Christmas greens, wreaths, and garlands for the holiday season.",
      link: "/products",
    },
    {
      icon: <Handshake size={32} />,
      title: "I Want to Partner",
      description: "Become a long-term wholesale partner with dedicated support.",
      link: "/partners",
    },
  ];

  const values = [
    {
      icon: <Users size={28} />,
      title: 'Family Heritage',
      description: 'Three generations of expertise and personal commitment to every customer.',
    },
    {
      icon: <ShieldCheck size={28} />,
      title: 'Hydroseal™ Process',
      description: 'Proprietary treatment ensures 2x longer vase life with maximum hydration.',
    },
    {
      icon: <Globe size={28} />,
      title: 'Nationwide Delivery',
      description: 'Temperature-controlled logistics delivering fresh foliage anywhere.',
    },
  ];

  const process = [
    { icon: <Leaf size={24} />, title: 'Expert Growing', desc: 'Hand-cultivated on our Florida farms' },
    { icon: <Droplets size={24} />, title: 'Hydroseal™ Treatment', desc: 'Proprietary hydration process' },
    { icon: <ThermometerSnowflake size={24} />, title: 'Cold Chain', desc: '38°F from farm to delivery' },
    { icon: <CheckCircle2 size={24} />, title: 'Quality Guaranteed', desc: 'Satisfaction guaranteed' },
  ];

  const testimonials = [
    {
      quote: "Puckett Ferneries has been our go-to supplier for over 15 years. Their Hydroseal process makes a real difference.",
      author: "Sarah Mitchell",
      title: "Mitchell's Floral Design",
      location: "Atlanta, GA",
    },
    {
      quote: "The quality and consistency are unmatched. We've tried other suppliers, but always come back to Puckett.",
      author: "James Rodriguez",
      title: "Bloom Wholesale",
      location: "Miami, FL",
    },
    {
      quote: "For our high-end wedding installations, we need foliage that lasts. Puckett delivers every time.",
      author: "Emily Chen",
      title: "Elegant Events",
      location: "New York, NY",
    },
  ];

  const faqs = [
    { q: "What is the Hydroseal™ process?", a: "Hydroseal is our proprietary post-harvest treatment that maximizes hydration in each stem, ensuring your foliage stays fresher up to 2x longer than untreated greens." },
    { q: "What are your minimum order requirements?", a: "We work with wholesale customers and have flexible minimums depending on product type. Contact our sales team for specific requirements." },
    { q: "How do you ship your products?", a: "All products ship via refrigerated trucks maintaining cold chain integrity from our Florida farms to your location." },
    { q: "Do you offer custom products?", a: "Yes! Our garlands are made to order in custom lengths, and we can accommodate special requests for mixed bunches." },
  ];

  return (
    <div className="bg-white">
      {/* ===== HERO SECTION ===== */}
      {/* First impression in 50ms - Clear value proposition */}
      <section className="relative min-h-screen flex items-center bg-green-900 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-green-800 to-green-900"></div>
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2322c55e' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></div>
          {/* Gradient orbs */}
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-green-500/20 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-green-400/15 rounded-full blur-[80px]"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="max-w-4xl">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
              <Award size={18} className="text-green-300" />
              <span className="text-sm text-white">Florida's Premier Wholesale Grower Since 1980</span>
            </div>

            {/* Main Heading - Tell something essential instantly */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-[1.1]">
              Premium Wholesale
              <span className="block text-green-300">Florida Foliage</span>
            </h1>

            {/* Value Proposition */}
            <p className="text-xl md:text-2xl text-green-100 mb-8 max-w-2xl leading-relaxed">
              Farm-fresh greenery with <span className="text-green-300 font-semibold">2x longer vase life</span> thanks to our proprietary Hydroseal™ process.
            </p>

            {/* Primary CTA - Action-oriented */}
            <div className="flex flex-wrap gap-4 mb-12">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-green-800 font-bold rounded-lg hover:bg-green-100 transition-all duration-300 shadow-lg"
              >
                Get Your Free Quote
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-white/40 text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300"
              >
                Browse Products
              </Link>
            </div>

            {/* Social Proof Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20">
              {stats.map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl md:text-4xl font-serif font-bold text-white mb-1">
                    <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-green-200">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-white/60 rounded-full animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* ===== ENTRY POINT SECTION ===== */}
      {/* Key B2B principle: Flip the dynamic - Company asks user about their needs */}
      <Section className="bg-stone-50 -mt-1">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark mb-4">
              How Can We Help You?
            </h2>
            <p className="text-lg text-gray-600 max-w-xl mx-auto">
              Tell us what you need and we'll guide you to the right solution.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {entryPoints.map((entry, i) => (
              <EntryPointCard key={i} {...entry} delay={i * 100} />
            ))}
          </div>
        </div>
      </Section>

      {/* ===== VALUES SECTION ===== */}
      <Section>
        <SectionHeader
          label="Why Puckett"
          title="The Grower's Advantage"
          description="Three generations of expertise, innovation, and commitment to quality"
        />

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {values.map((item, i) => {
            const [ref, isRevealed] = useScrollReveal();
            return (
              <div
                key={i}
                ref={ref}
                className={`bg-white rounded-2xl p-8 shadow-lg border border-gray-100 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-green-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <Section className="bg-stone-50">
        <SectionHeader
          label="Products"
          title="Featured Collection"
          description="Our most popular premium foliage, treated with Hydroseal™"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {featuredProducts.map((product, i) => {
            const [ref, isRevealed] = useScrollReveal();
            return (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                ref={ref}
                className={`group block transition-all duration-500 ${isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <span className={`absolute top-4 right-4 text-xs font-semibold px-3 py-1 rounded-full ${
                    product.availability === 'Year-Round' ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'
                  }`}>
                    {product.availability}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-serif font-bold text-white">{product.name}</h3>
                  </div>
                </div>
                <p className="text-gray-600 text-sm line-clamp-2 mb-2">{product.description}</p>
                <span className="inline-flex items-center gap-1 text-green-600 font-semibold text-sm group-hover:gap-2 transition-all">
                  View Details <ArrowRight size={16} />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-4 bg-green-700 text-white font-semibold rounded-lg hover:bg-green-800 transition-colors shadow-md"
          >
            View All Products
            <ArrowRight size={18} />
          </Link>
        </div>
      </Section>

      {/* ===== PROCESS SECTION ===== */}
      <Section dark>
        <SectionHeader
          label="Our Process"
          title="From Farm to Florist"
          description="Every step designed to deliver the freshest, longest-lasting foliage"
          dark
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {process.map((step, i) => {
            const [ref, isRevealed] = useScrollReveal();
            return (
              <div
                key={i}
                ref={ref}
                className={`text-center transition-all duration-500 ${isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-16 h-16 mx-auto bg-green-500/30 rounded-2xl flex items-center justify-center text-green-300 mb-4 relative">
                  {step.icon}
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h4 className="font-serif font-bold text-white mb-2">{step.title}</h4>
                <p className="text-green-200 text-sm">{step.desc}</p>
              </div>
            );
          })}
        </div>

        {/* CTA in process section */}
        <div className="text-center mt-12">
          <Link
            to="/hydroseal"
            className="inline-flex items-center gap-2 text-green-300 font-semibold hover:gap-3 transition-all hover:text-white"
          >
            Learn More About Hydroseal™ <ArrowRight size={18} />
          </Link>
        </div>
      </Section>

      {/* ===== TESTIMONIALS ===== */}
      <Section className="bg-stone-50">
        <SectionHeader
          label="Testimonials"
          title="Trusted by Industry Leaders"
          description="See what our partners say about working with us"
        />

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((item, i) => {
            const [ref, isRevealed] = useScrollReveal();
            return (
              <div
                key={i}
                ref={ref}
                className={`bg-white rounded-2xl p-8 shadow-lg border border-gray-100 transition-all duration-500 ${isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={18} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <Quote size={32} className="text-green-200 mb-4" />
                <p className="text-gray-700 mb-6 leading-relaxed">"{item.quote}"</p>
                <div className="border-t border-gray-100 pt-4">
                  <p className="font-semibold text-green-900">{item.author}</p>
                  <p className="text-sm text-gray-500">{item.title}</p>
                  <p className="text-sm text-green-600 flex items-center gap-1 mt-1">
                    <MapPin size={12} /> {item.location}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ===== CTA SECTION ===== */}
      {/* Strong conversion point */}
      <Section dark className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-800 to-green-900"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-green-500/15 rounded-l-full blur-3xl"></div>

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-green-100 mb-10">
            Join thousands of florists who trust Puckett Ferneries. Get your free quote in 24 hours.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 px-10 py-5 bg-white text-green-800 font-bold rounded-lg hover:bg-green-100 transition-all shadow-lg text-lg"
            >
              Request a Free Quote
              <ArrowRight size={22} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-5 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-all"
            >
              Talk to Sales
            </Link>
          </div>
        </div>
      </Section>

      {/* ===== FAQ SECTION ===== */}
      <Section>
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            label="FAQ"
            title="Common Questions"
            description="Everything you need to know about our products and services"
          />

          <div className="space-y-4">
            {faqs.map((faq, i) => {
              const [ref, isRevealed] = useScrollReveal();
              return (
                <div
                  key={i}
                  ref={ref}
                  className={`border border-gray-200 rounded-xl overflow-hidden transition-all duration-500 ${isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  <button
                    onClick={() => setOpenFAQ(openFAQ === i ? -1 : i)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-semibold text-green-900 pr-4">{faq.q}</span>
                    <ChevronDown
                      size={20}
                      className={`text-green-600 flex-shrink-0 transition-transform duration-300 ${openFAQ === i ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openFAQ === i ? 'max-h-48' : 'max-h-0'}`}>
                    <p className="px-6 pb-5 text-gray-600">{faq.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ===== CONTACT BANNER ===== */}
      <Section className="bg-stone-50">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-8 lg:p-12">
                <span className="text-sm font-semibold uppercase tracking-widest text-green-600 mb-4 block">
                  Get In Touch
                </span>
                <h3 className="text-2xl lg:text-3xl font-serif font-bold text-green-900 mb-4">
                  Questions? We're Here to Help.
                </h3>
                <p className="text-gray-600 mb-8">
                  Our team responds within 24 hours. Call us directly for urgent orders.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-semibold text-green-900">1-888-508-0505</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                      <Clock size={18} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Hours</p>
                      <p className="font-semibold text-green-900">Mon-Fri: 7AM - 4PM EST</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-semibold text-green-900">Barberville, FL</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-green-800 p-8 lg:p-12 flex flex-col justify-center">
                <h4 className="text-xl font-serif font-bold text-white mb-4">Get Your Free Quote</h4>
                <p className="text-green-200 mb-6">
                  Tell us about your needs and we'll get back to you within 24 hours with custom pricing.
                </p>
                <Link
                  to="/quote"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white text-green-800 font-bold rounded-lg hover:bg-green-100 transition-all"
                >
                  Request Free Quote
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Home;
