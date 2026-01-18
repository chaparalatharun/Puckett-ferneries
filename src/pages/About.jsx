import { Link } from 'react-router-dom';
import { Users, Award, Leaf, Heart, ArrowRight, Phone, MapPin, Star } from 'lucide-react';

const ValueCard = ({ icon, title, description }) => (
  <div className="bg-white rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 border border-gray-100">
    <div className="w-12 h-12 bg-green-600/10 rounded-xl flex items-center justify-center text-green-600 mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-serif font-bold text-green-900 mb-2">{title}</h3>
    <p className="text-gray-600 text-sm">{description}</p>
  </div>
);

const OwnerCard = ({ name, role, description, imageUrl }) => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-soft border border-gray-100 hover:shadow-medium transition-all duration-300">
    <div className="aspect-square overflow-hidden bg-green-100">
      <img
        src={imageUrl}
        alt={name}
        className="w-full h-full object-cover"
      />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-serif font-bold text-green-900 mb-1">{name}</h3>
      <p className="text-green-600 font-semibold text-sm mb-3">{role}</p>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

const About = () => {
  const values = [
    {
      icon: <Award size={28} />,
      title: "Quality First",
      description: "We are dedicated to growing and supplying only the highest quality cut greenery."
    },
    {
      icon: <Users size={28} />,
      title: "Family Owned",
      description: "Family-owned and operated with a personal touch that sets us apart."
    },
    {
      icon: <Leaf size={28} />,
      title: "Third Generation",
      description: "Three generations of expertise in the art of growing premium greens."
    },
    {
      icon: <Heart size={28} />,
      title: "Customer Service",
      description: "Over 20 years of customer service experience ensuring your success."
    }
  ];

  const owners = [
    {
      name: "John Puckett",
      role: "Owner",
      description: "John is a third generation fern grower dedicated to growing and supplying the highest quality cut greenery. He has spent his life watching and learning the art of growing greens. He started his first business at the young age of 15 and has continued to grow and operate a successful farming operation.",
      imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80"
    },
    {
      name: "Michelle Puckett",
      role: "Owner",
      description: "Michelle has spent the last 20 years in the customer service industry, including over ten years as a Retail Banking Manager. Over these 20 years she has learned the true value of providing excellent service to customers. Her unique skills and dedication help make John A. Puckett Ferneries a success.",
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80"
    }
  ];

  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 bg-green-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-green-300 mb-4">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              We're Committed to Your Success
            </h1>
            <p className="text-xl text-green-200 leading-relaxed">
              Committed to helping our customers achieve their dreams
            </p>
          </div>
        </div>
      </section>

      {/* About John A. Puckett Ferneries */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-sm font-semibold uppercase tracking-widest text-green-600 mb-4">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-900 mb-6">
                About John A. Puckett Ferneries
              </h2>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                John A. Puckett Ferneries was founded and is operated by John and Michelle Puckett. John is a third generation fern grower. He is dedicated to growing and supplying the highest quality cut greenery. He has spent his life watching and learning the art of growing greens. He started his first business at the young age of 15 and has continued to grow and operate a successful farming operation.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                Michelle has spent the last 20 years in the customer service industry. Over ten years as a Retail Banking Manager. It is over these 20 years she has learned the true value of providing excellent service to our customers. It is their unique skills and dedication that make John A. Puckett Ferneries a success.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg">
                John A. Puckett Ferneries is family-owned and operated right here in <strong className="text-green-700">Barberville, FL</strong>. Other companies may offer similar services, but our services are the best, and come with a personal touch.
              </p>
            </div>

            {/* Contact Info */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 p-6 bg-green-50 rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                  <Phone size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Call Us</p>
                  <p className="text-xl font-bold text-green-900">1-888-508-0505</p>
                </div>
              </div>
              <div className="hidden sm:block w-px h-12 bg-green-200"></div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                  <MapPin size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="text-xl font-bold text-green-900">Barberville, FL</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Owners */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-sm font-semibold uppercase tracking-widest text-green-600 mb-4">
                Meet the Team
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-900 mb-4">
                Our Owners
              </h2>
              <p className="text-lg text-gray-600">
                The dedicated team behind John A. Puckett Ferneries
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {owners.map((owner, index) => (
                <OwnerCard key={index} {...owner} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-sm font-semibold uppercase tracking-widest text-green-600 mb-4">
                What Guides Us
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-900 mb-4">
                Our Values
              </h2>
              <p className="text-lg text-gray-600">
                The principles that guide us every day
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <ValueCard key={index} {...value} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-green-900 rounded-2xl p-10 md:p-12 text-center shadow-strong">
            <Star className="w-12 h-12 text-green-300 mx-auto mb-4" />
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
              Interested in Learning More?
            </h3>
            <p className="text-green-200 text-lg mb-8 max-w-xl mx-auto">
              We're committed to helping our customers achieve their dreams. Contact us today to learn how we can serve you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center space-x-2 bg-white text-green-900 px-8 py-4 rounded-xl font-semibold hover:bg-green-100 transition-colors shadow-md"
              >
                <span>Contact Us</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center space-x-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-green-900 transition-colors"
              >
                <span>View Products</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
