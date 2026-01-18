import { Link } from 'react-router-dom';
import { Droplets, Thermometer, Clock, Shield, ArrowRight, CheckCircle, Leaf } from 'lucide-react';

const ProcessStep = ({ icon, title, description, number }) => (
  <div className="flex gap-6 group">
    <div className="flex flex-col items-center">
      <div className="w-14 h-14 rounded-full bg-green-600 text-white flex items-center justify-center font-serif font-bold text-xl shadow-md group-hover:scale-110 transition-transform">
        {number}
      </div>
      <div className="w-0.5 flex-1 bg-gradient-to-b from-brand-accent to-transparent mt-4 min-h-[40px]"></div>
    </div>
    <div className="pb-12 flex-1">
      <div className="flex items-center space-x-3 mb-3">
        <div className="text-green-600">{icon}</div>
        <h3 className="text-xl md:text-2xl font-serif font-bold text-green-900">{title}</h3>
      </div>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  </div>
);

const BenefitCard = ({ icon, title, description }) => (
  <div className="bg-white rounded-xl p-6 shadow-soft border border-gray-100 hover:shadow-medium transition-shadow">
    <div className="w-12 h-12 bg-green-600/10 rounded-xl flex items-center justify-center text-green-600 mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-serif font-bold text-green-900 mb-2">{title}</h3>
    <p className="text-gray-600 text-sm">{description}</p>
  </div>
);

const Hydroseal = () => {
  const benefits = [
    {
      icon: <Clock size={24} />,
      title: "Extended Vase Life",
      description: "Our treatment doubles the shelf life compared to untreated foliage."
    },
    {
      icon: <Droplets size={24} />,
      title: "Optimal Hydration",
      description: "Proprietary solution ensures stems absorb and retain moisture."
    },
    {
      icon: <Shield size={24} />,
      title: "Natural Luster",
      description: "Super Shine treatment enhances the natural beauty of each leaf."
    },
    {
      icon: <Thermometer size={24} />,
      title: "Cold Chain Guarantee",
      description: "Unbroken 38°F temperature control from farm to delivery."
    }
  ];

  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 bg-green-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-green-300 mb-4">
              Our Proprietary Process
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              The Hydroseal™ Process
            </h1>
            <p className="text-xl text-green-200 leading-relaxed max-w-2xl mx-auto">
              Our proprietary post-harvest treatment ensures maximum freshness and extended vase life for every product we ship.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-sm font-semibold uppercase tracking-widest text-green-600 mb-4">
                Why Hydroseal
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-900 mb-4">
                The Benefits of Hydroseal™
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Over 40 years of refinement have made Hydroseal the industry standard for post-harvest quality.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <BenefitCard key={index} {...benefit} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block text-sm font-semibold uppercase tracking-widest text-green-600 mb-4">
                Step by Step
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-900 mb-4">
                How It Works
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                From harvest to delivery, every step is designed to preserve freshness and quality.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-soft border border-gray-100">
              <ProcessStep
                number="1"
                icon={<Thermometer size={28} />}
                title="Precision Temperature Control"
                description="Immediately after harvest, foliage is moved to our climate-controlled facility where temperatures are maintained at exactly 40°F. This rapid cooling slows respiration and preserves the natural moisture content of each stem."
              />

              <ProcessStep
                number="2"
                icon={<Droplets size={28} />}
                title="Hydration Dipping"
                description="Each bunch is submerged in our proprietary Hydroseal solution—a carefully balanced blend of nutrients and hydration agents. This treatment penetrates the stem tissue, ensuring optimal water uptake and preventing wilting during transport."
              />

              <ProcessStep
                number="3"
                icon={<Shield size={28} />}
                title="Super Shine™ Treatment"
                description="Select products receive our Super Shine treatment, a protective coating that enhances the natural luster of the foliage while creating a barrier against moisture loss. This process doubles the shelf life of our premium ferns."
              />

              <div className="flex gap-6 group">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-green-600 text-white flex items-center justify-center font-serif font-bold text-xl shadow-md group-hover:scale-110 transition-transform">
                    4
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="text-green-600"><Clock size={28} /></div>
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-green-900">38°F Cold Chain</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">From our facility to your cooler, products remain in an unbroken 38°F cold chain. Our logistics partners use refrigerated trucks, and we provide detailed handling instructions to ensure your greens arrive as fresh as the day they were cut.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Promise */}
      <section className="py-20 bg-green-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block text-sm font-semibold uppercase tracking-widest text-green-300 mb-4">
                  Our Promise
                </span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
                  Quality You Can Trust
                </h2>
                <p className="text-green-200 text-lg mb-8 leading-relaxed">
                  Every bunch that leaves our facility has been treated with care and precision.
                  Our Hydroseal process is backed by over 40 years of experience and continuous improvement.
                </p>
                <ul className="space-y-4">
                  {[
                    "Hand-selected quality for every order",
                    "Consistent freshness guaranteed",
                    "Temperature monitoring throughout delivery",
                    "Industry-leading vase life performance"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center space-x-3 text-white">
                      <CheckCircle size={20} className="text-green-300 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-green-600/20 rounded-xl flex items-center justify-center">
                    <Leaf size={32} className="text-green-300" />
                  </div>
                  <div>
                    <div className="text-4xl font-serif font-bold text-white">40+</div>
                    <div className="text-green-200">Years of Innovation</div>
                  </div>
                </div>
                <p className="text-green-200 mb-6">
                  The Hydroseal process has been refined over four decades, making it the most trusted
                  post-harvest treatment in the wholesale foliage industry.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                  <div>
                    <div className="text-2xl font-serif font-bold text-white">2x</div>
                    <div className="text-green-200 text-sm">Longer vase life</div>
                  </div>
                  <div>
                    <div className="text-2xl font-serif font-bold text-white">100%</div>
                    <div className="text-green-200 text-sm">Cold chain maintained</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-soft p-10 md:p-12 text-center border border-gray-100">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-900 mb-4">
              Experience the Hydroseal Difference
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-xl mx-auto">
              Join thousands of florists worldwide who trust Puckett Ferneries for their premium foliage needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/quote"
                className="group inline-flex items-center space-x-2 bg-green-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-md"
              >
                <span>Request a Sample</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center space-x-2 bg-stone-100 text-green-900 px-8 py-4 rounded-xl font-semibold hover:bg-stone-200 transition-colors"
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

export default Hydroseal;
