import { Link } from 'react-router-dom';
import { Handshake, Globe, TrendingUp, Shield, ArrowRight, CheckCircle, Users, Award, Truck } from 'lucide-react';

const partners = [
  {
    name: 'Wholesale Florists',
    description: 'We supply premium foliage to wholesale florists across the United States and internationally.',
    icon: <Users size={28} />
  },
  {
    name: 'Event Designers',
    description: 'Partner with us for large-scale events, weddings, and corporate installations.',
    icon: <Award size={28} />
  },
  {
    name: 'Retail Floral Shops',
    description: 'Quality greenery for boutique florists and retail flower shops.',
    icon: <TrendingUp size={28} />
  },
  {
    name: 'Supermarket Chains',
    description: 'Reliable bulk supply for supermarket floral departments nationwide.',
    icon: <Truck size={28} />
  }
];

const benefits = [
  'Competitive wholesale pricing',
  'Consistent product quality',
  'Reliable year-round supply',
  'Priority order fulfillment',
  'Dedicated account manager',
  'Custom packaging options',
  'Volume discounts available',
  'Extended payment terms'
];

const PartnerCard = ({ partner }) => (
  <div className="group bg-white rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 border border-gray-100">
    <div className="w-14 h-14 bg-green-600/10 rounded-xl flex items-center justify-center text-green-600 mb-5 group-hover:scale-110 transition-transform duration-300">
      {partner.icon}
    </div>
    <h3 className="text-lg font-serif font-bold text-green-900 mb-2">{partner.name}</h3>
    <p className="text-gray-600 text-sm">{partner.description}</p>
  </div>
);

const Partners = () => {
  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 bg-green-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-green-300 mb-4">
              Partner Program
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              Grow Your Business With Us
            </h1>
            <p className="text-xl text-green-200 max-w-2xl mx-auto mb-8 leading-relaxed">
              Join our network of trusted partners and gain access to premium wholesale foliage, competitive pricing, and dedicated support.
            </p>
            <Link
              to="/quote"
              className="group inline-flex items-center space-x-2 px-8 py-4 bg-white text-green-900 font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
            >
              <span>Become a Partner</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Partner Types */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-sm font-semibold uppercase tracking-widest text-green-600 mb-4">
                Who We Work With
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-900 mb-4">Who We Partner With</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We work with businesses of all sizes across the floral and event industries.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {partners.map((partner, index) => (
                <PartnerCard key={index} partner={partner} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Partner With Us */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Left Content */}
            <div>
              <span className="inline-block text-sm font-semibold uppercase tracking-widest text-green-600 mb-4">
                Partnership Benefits
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-900 mb-6">
                Why Partner With Puckett Ferneries?
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                For over 40 years, we've built lasting relationships with partners who trust us for quality, reliability, and service. As a third-generation family business, we understand the importance of treating every partner like family.
              </p>

              {/* Benefits Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="text-green-600 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Stats */}
            <div className="bg-green-900 rounded-2xl p-10 text-white shadow-strong">
              <h3 className="text-2xl font-serif font-bold mb-8">Partnership Stats</h3>
              <div className="space-y-8">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center">
                    <Globe className="text-green-300" size={28} />
                  </div>
                  <div>
                    <div className="text-3xl font-serif font-bold text-white">50+ States</div>
                    <div className="text-green-200">Active shipping destinations</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center">
                    <Users className="text-green-300" size={28} />
                  </div>
                  <div>
                    <div className="text-3xl font-serif font-bold text-white">1,000+</div>
                    <div className="text-green-200">Wholesale partners</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center">
                    <TrendingUp className="text-green-300" size={28} />
                  </div>
                  <div>
                    <div className="text-3xl font-serif font-bold text-white">40+ Years</div>
                    <div className="text-green-200">Industry experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-green-600 rounded-2xl p-10 md:p-12 text-center shadow-strong">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
              Ready to Start a Partnership?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Contact our team to discuss your wholesale needs and learn more about becoming a Puckett Ferneries partner.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/quote"
                className="group inline-flex items-center space-x-2 px-8 py-4 bg-white text-green-700 font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                <span>Request Quote</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-green-600 transition-all duration-300"
              >
                Contact Sales Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partners;
