import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Send, Calendar, Package, User, Mail, Phone, MessageSquare, CheckCircle, ArrowRight } from 'lucide-react';
import { products } from '../data/products';

const Quote = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    productInterest: '',
    quantity: '',
    deliveryDate: '',
    eventType: '',
    comments: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Quote request:', formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-stone-50 min-h-screen pt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-600/10 rounded-full mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-4xl font-serif font-bold text-green-900 mb-4">Quote Request Received!</h1>
            <p className="text-lg text-gray-600 mb-8">
              Thank you for your interest in John A. Puckett Ferneries. Our team will review your request and get back to you within 24 business hours.
            </p>
            <div className="bg-white rounded-2xl p-8 shadow-soft border border-gray-100 text-left mb-8">
              <h2 className="text-xl font-serif font-bold text-green-900 mb-4">What happens next?</h2>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
                  <span>Our sales team will review your product requirements</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
                  <span>We'll prepare a customized quote based on your needs</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
                  <span>A representative will contact you to discuss details</span>
                </li>
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/products"
                className="group inline-flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
              >
                <span>Browse Products</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/"
                className="inline-flex items-center space-x-2 text-green-900 font-semibold hover:text-green-600 transition-colors"
              >
                <span>Return Home</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 bg-green-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-green-300 mb-4">
              Get Started
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Request a Quote</h1>
            <p className="text-xl text-green-200 leading-relaxed">
              Tell us about your needs and we'll provide a customized quote for your wholesale greenery requirements.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 md:p-10 shadow-soft border border-gray-100">
            {/* Contact Information */}
            <div className="mb-10">
              <h2 className="text-xl font-serif font-bold text-green-900 mb-6 flex items-center space-x-2">
                <div className="w-10 h-10 bg-green-600/10 rounded-lg flex items-center justify-center">
                  <User className="text-green-600" size={20} />
                </div>
                <span>Contact Information</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="companyName" className="block text-sm font-semibold text-gray-700 mb-2">
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all bg-stone-50"
                    placeholder="Your company name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="contactName" className="block text-sm font-semibold text-gray-700 mb-2">
                    Contact Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="contactName"
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all bg-stone-50"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    <Mail className="inline w-4 h-4 mr-1" />
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all bg-stone-50"
                    placeholder="you@company.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    <Phone className="inline w-4 h-4 mr-1" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all bg-stone-50"
                    placeholder="(555) 000-0000"
                  />
                </div>
              </div>
            </div>

            {/* Product Information */}
            <div className="mb-10">
              <h2 className="text-xl font-serif font-bold text-green-900 mb-6 flex items-center space-x-2">
                <div className="w-10 h-10 bg-green-600/10 rounded-lg flex items-center justify-center">
                  <Package className="text-green-600" size={20} />
                </div>
                <span>Product Information</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="productInterest" className="block text-sm font-semibold text-gray-700 mb-2">
                    Product Interest <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="productInterest"
                    name="productInterest"
                    value={formData.productInterest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all bg-stone-50"
                    required
                  >
                    <option value="">Select a product category</option>
                    {products.map(product => (
                      <option key={product.id} value={product.name}>{product.name}</option>
                    ))}
                    <option value="Multiple Products">Multiple Products</option>
                    <option value="Custom Order">Custom Order</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="quantity" className="block text-sm font-semibold text-gray-700 mb-2">
                    Estimated Quantity
                  </label>
                  <select
                    id="quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all bg-stone-50"
                  >
                    <option value="">Select quantity range</option>
                    <option value="1-50 bunches">1-50 bunches</option>
                    <option value="51-100 bunches">51-100 bunches</option>
                    <option value="101-250 bunches">101-250 bunches</option>
                    <option value="251-500 bunches">251-500 bunches</option>
                    <option value="500+ bunches">500+ bunches</option>
                    <option value="Custom/Recurring">Custom/Recurring Order</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="deliveryDate" className="block text-sm font-semibold text-gray-700 mb-2">
                    <Calendar className="inline w-4 h-4 mr-1" />
                    Desired Delivery Date
                  </label>
                  <input
                    type="date"
                    id="deliveryDate"
                    name="deliveryDate"
                    value={formData.deliveryDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all bg-stone-50"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label htmlFor="eventType" className="block text-sm font-semibold text-gray-700 mb-2">
                    Event/Use Type
                  </label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all bg-stone-50"
                  >
                    <option value="">Select type</option>
                    <option value="Wholesale Distribution">Wholesale Distribution</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Corporate Event">Corporate Event</option>
                    <option value="Holiday/Seasonal">Holiday/Seasonal</option>
                    <option value="Retail Floral Shop">Retail Floral Shop</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Additional Comments */}
            <div className="mb-10">
              <h2 className="text-xl font-serif font-bold text-green-900 mb-6 flex items-center space-x-2">
                <div className="w-10 h-10 bg-green-600/10 rounded-lg flex items-center justify-center">
                  <MessageSquare className="text-green-600" size={20} />
                </div>
                <span>Additional Details</span>
              </h2>
              <div>
                <label htmlFor="comments" className="block text-sm font-semibold text-gray-700 mb-2">
                  Special Requirements or Comments
                </label>
                <textarea
                  id="comments"
                  name="comments"
                  value={formData.comments}
                  onChange={handleChange}
                  rows="5"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all resize-none bg-stone-50"
                  placeholder="Tell us about any specific requirements, recurring order needs, or questions you have..."
                ></textarea>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="group w-full flex items-center justify-center space-x-2 bg-green-600 text-white font-semibold py-4 px-6 rounded-xl hover:bg-green-700 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <span>Submit Quote Request</span>
              <Send size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-center text-sm text-gray-500 mt-4">
              We typically respond within 24 business hours.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Quote;
