import { MapPin, Phone, Mail, Clock, Send, Truck, Leaf } from 'lucide-react';

const ContactInfo = ({ icon, title, children }) => (
  <div className="flex items-start space-x-4">
    <div className="flex-shrink-0">
      <div className="w-12 h-12 bg-green-600/10 rounded-xl flex items-center justify-center text-green-600">
        {icon}
      </div>
    </div>
    <div>
      <h3 className="text-lg font-serif font-bold text-green-900 mb-1">{title}</h3>
      <div className="text-gray-600">{children}</div>
    </div>
  </div>
);

const Contact = () => {
  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 bg-green-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-green-300 mb-4">
              Get In Touch
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              Let's Grow Together
            </h1>
            <p className="text-xl text-green-200 leading-relaxed">
              Ready to place an order or have questions about our products? Our dedicated team is here to help you succeed.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto">
          {/* Contact Information */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-soft border border-gray-100 h-fit">
            <h2 className="text-2xl font-serif font-bold text-green-900 mb-8">Contact Information</h2>
            <div className="space-y-8">
              <ContactInfo icon={<MapPin size={24} />} title="Location">
                <p>Barberville</p>
                <p>Barberville, FL</p>
                <p className="text-sm mt-2 text-green-600 italic">"The Fern Capital of the World"</p>
              </ContactInfo>

              <ContactInfo icon={<Phone size={24} />} title="Phone">
                <p>1-888-508-0505</p>
                <p className="text-sm mt-1 text-gray-500">Wholesale inquiries only</p>
              </ContactInfo>

              <ContactInfo icon={<Mail size={24} />} title="Email">
                <p>info@puckettferneries.com</p>
              </ContactInfo>

              <ContactInfo icon={<Clock size={24} />} title="Business Hours">
                <div className="space-y-1">
                  <p>Monday - Friday: 7:00 AM - 4:00 PM</p>
                  <p>Saturday: 7:00 AM - 12:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
                <p className="text-xs mt-2 text-gray-500">Eastern Time (ET)</p>
              </ContactInfo>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 bg-white rounded-2xl p-8 shadow-soft border border-gray-100">
            <h2 className="text-2xl font-serif font-bold text-green-900 mb-6">Send Us a Message</h2>
            <form className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all bg-stone-50"
                  placeholder="Your company name"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all bg-stone-50"
                    placeholder="you@company.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all bg-stone-50"
                    placeholder="(555) 000-0000"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  rows="6"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all resize-none bg-stone-50"
                  placeholder="Tell us about your needs..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="group w-full flex items-center justify-center space-x-2 bg-green-600 text-white font-semibold py-4 px-6 rounded-xl hover:bg-green-700 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <span>Send Message</span>
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        {/* Visit Us Section */}
        <div className="mt-16 max-w-7xl mx-auto">
          <div className="bg-green-900 rounded-2xl overflow-hidden shadow-strong">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Map Placeholder */}
              <div className="relative h-64 lg:h-auto min-h-[300px] bg-stone-100">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-16 h-16 bg-green-600/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MapPin size={32} className="text-green-600" />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-green-900 mb-2">Visit Our Farm</h3>
                    <p className="text-gray-600 text-sm mb-4">Barberville, Barberville, FL</p>
                    <a
                      href="https://maps.google.com/?q=1860+Stone+Road+Pierson+FL+32180"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors"
                    >
                      <span>Get Directions</span>
                      <MapPin size={14} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Visit Info */}
              <div className="p-8 lg:p-12 text-white">
                <h3 className="text-2xl font-serif font-bold mb-6">Plan Your Visit</h3>
                <p className="text-green-200 mb-8 leading-relaxed">
                  Located in Barberville, Florida — known as "The Fern Capital of the World" — our farms are open for wholesale customer tours by appointment.
                </p>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Truck size={20} className="text-green-300" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Easy Access</h4>
                      <p className="text-green-200 text-sm">Located near I-95, easily accessible from major Florida cities</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock size={20} className="text-green-300" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Tour Hours</h4>
                      <p className="text-green-200 text-sm">Farm tours available Monday-Friday, 9AM-3PM by appointment</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Leaf size={20} className="text-green-300" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">What You'll See</h4>
                      <p className="text-green-200 text-sm">Growing operations, Hydroseal processing, and cold chain facilities</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
