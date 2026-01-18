import { useState, useMemo, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { products as allProducts } from '../data/products';
import { Star, Package, Leaf, Filter, X, ArrowRight } from 'lucide-react';

// Custom hook for scroll reveal
const useScrollReveal = (threshold = 0.1) => {
  const ref = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isRevealed];
};

const ProductCard = ({ product, index }) => {
  const [ref, isRevealed] = useScrollReveal();

  return (
    <Link
      to={`/products/${product.id}`}
      ref={ref}
      className={`block group ${isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transition: 'all 0.6s ease-out', transitionDelay: `${index * 100}ms` }}
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-strong transition-all duration-500 border border-gray-100 hover:border-green-500/30 hover:-translate-y-1">
        {/* Image Container */}
        <div className="relative overflow-hidden aspect-[4/3]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          {/* Badges */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            {product.featured && (
              <span className="flex items-center space-x-1 bg-amber-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-md">
                <Star size={12} fill="currentColor" />
                <span>Featured</span>
              </span>
            )}
            <span className={`text-xs font-semibold px-3 py-1.5 rounded-full shadow-md ${
              product.availability === 'Year-Round'
                ? 'bg-emerald-500 text-white'
                : 'bg-amber-100 text-amber-800'
            }`}>
              {product.availability}
            </span>
          </div>

          {/* Category Badge */}
          <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="bg-white/95 text-green-900 text-xs font-semibold px-3 py-1.5 rounded-full">
              {product.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-4">
            <h3 className="text-xl font-serif font-bold text-green-900 group-hover:text-green-600 transition-colors">
              {product.name}
            </h3>
            <div className="flex items-center space-x-2 mt-2 text-sm text-gray-500">
              <Package size={14} />
              <span>{product.packSize}</span>
            </div>
          </div>

          <p className="text-sm text-gray-600 line-clamp-2 mb-5 leading-relaxed">
            {product.description}
          </p>

          <div className="w-full flex items-center justify-center space-x-2 bg-green-900 text-white font-sans font-semibold py-3 rounded-xl group-hover:bg-green-700 transition-colors duration-300">
            <span>View Details</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
};

const Products = () => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedAvailabilities, setSelectedAvailabilities] = useState([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const categories = useMemo(() => [...new Set(allProducts.map(p => p.category))], []);
  const availabilities = useMemo(() => [...new Set(allProducts.map(p => p.availability))], []);

  const handleCategoryChange = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleAvailabilityChange = (availability) => {
    setSelectedAvailabilities(prev =>
      prev.includes(availability)
        ? prev.filter(a => a !== availability)
        : [...prev, availability]
    );
  };

  const filteredProducts = useMemo(() => {
    return allProducts.filter(product => {
      const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const availabilityMatch = selectedAvailabilities.length === 0 || selectedAvailabilities.includes(product.availability);
      return categoryMatch && availabilityMatch;
    });
  }, [selectedCategories, selectedAvailabilities]);

  const activeFiltersCount = selectedCategories.length + selectedAvailabilities.length;

  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 bg-green-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-sm font-semibold uppercase tracking-widest text-green-300 mb-4">
              Premium Collection
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              Our Foliage Products
            </h1>
            <p className="text-xl text-green-200 leading-relaxed">
              Explore our extensive catalog of Florida-grown foliage, each treated with our proprietary Hydroseal™ process for maximum freshness.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Mobile Filter Button */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setShowMobileFilters(true)}
            className="flex items-center space-x-2 bg-white px-4 py-3 rounded-xl shadow-soft border border-gray-100 w-full justify-center font-semibold text-green-900"
          >
            <Filter size={18} />
            <span>Filters</span>
            {activeFiltersCount > 0 && (
              <span className="bg-green-600 text-white text-xs px-2 py-0.5 rounded-full">{activeFiltersCount}</span>
            )}
          </button>
        </div>

        {/* Mobile Filter Overlay */}
        {showMobileFilters && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setShowMobileFilters(false)}></div>
            <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-white shadow-strong animate-slide-up">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-serif font-bold text-green-900">Filters</h2>
                  <button onClick={() => setShowMobileFilters(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X size={20} />
                  </button>
                </div>
                {/* Filter content */}
                <div className="space-y-6">
                  <div>
                    <h3 className="font-sans font-semibold text-sm uppercase tracking-wider text-gray-700 mb-3">Category</h3>
                    <div className="space-y-3">
                      {categories.map(category => (
                        <label key={category} className="flex items-center space-x-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            className="w-5 h-5 rounded border-gray-300 text-green-600 focus:ring-2 focus:ring-brand-accent/20"
                            checked={selectedCategories.includes(category)}
                            onChange={() => handleCategoryChange(category)}
                          />
                          <span className="font-sans text-gray-700 group-hover:text-green-900">{category}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-gray-200 pt-6">
                    <h3 className="font-sans font-semibold text-sm uppercase tracking-wider text-gray-700 mb-3">Availability</h3>
                    <div className="space-y-3">
                      {availabilities.map(availability => (
                        <label key={availability} className="flex items-center space-x-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            className="w-5 h-5 rounded border-gray-300 text-green-600 focus:ring-2 focus:ring-brand-accent/20"
                            checked={selectedAvailabilities.includes(availability)}
                            onChange={() => handleAvailabilityChange(availability)}
                          />
                          <span className="font-sans text-gray-700 group-hover:text-green-900">{availability}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="mt-8 w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-28 bg-white rounded-2xl p-6 shadow-soft border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <Filter size={18} className="text-green-600" />
                  <h2 className="text-lg font-serif font-bold text-green-900">Filters</h2>
                </div>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={() => {
                      setSelectedCategories([]);
                      setSelectedAvailabilities([]);
                    }}
                    className="text-xs text-green-600 hover:text-green-700 font-semibold"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <div className="space-y-6">
                {/* Category Filter */}
                <div>
                  <h3 className="font-sans font-semibold text-sm uppercase tracking-wider text-gray-500 mb-4">
                    Category
                  </h3>
                  <div className="space-y-3">
                    {categories.map(category => (
                      <label
                        key={category}
                        className="flex items-center space-x-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          className="w-5 h-5 rounded-md border-2 border-gray-300 text-green-600 focus:ring-2 focus:ring-brand-accent/20 transition-all cursor-pointer"
                          checked={selectedCategories.includes(category)}
                          onChange={() => handleCategoryChange(category)}
                        />
                        <span className="text-sm font-sans text-gray-700 group-hover:text-green-900 transition-colors">
                          {category}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                  <h3 className="font-sans font-semibold text-sm uppercase tracking-wider text-gray-500 mb-4">
                    Availability
                  </h3>
                  <div className="space-y-3">
                    {availabilities.map(availability => (
                      <label
                        key={availability}
                        className="flex items-center space-x-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          className="w-5 h-5 rounded-md border-2 border-gray-300 text-green-600 focus:ring-2 focus:ring-brand-accent/20 transition-all cursor-pointer"
                          checked={selectedAvailabilities.includes(availability)}
                          onChange={() => handleAvailabilityChange(availability)}
                        />
                        <span className="text-sm font-sans text-gray-700 group-hover:text-green-900 transition-colors">
                          {availability}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Help Section */}
              <div className="mt-8 p-4 bg-stone-50 rounded-xl">
                <div className="flex items-center space-x-2 mb-2">
                  <Leaf size={16} className="text-green-600" />
                  <span className="text-sm font-semibold text-green-900">Need Help?</span>
                </div>
                <p className="text-xs text-gray-600 mb-3">Can't find what you're looking for?</p>
                <Link to="/contact" className="text-xs text-green-600 font-semibold hover:text-green-700">
                  Contact Us →
                </Link>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            <div className="mb-8 flex items-center justify-between bg-white rounded-xl p-4 shadow-soft">
              <p className="text-sm text-gray-600">
                Showing <span className="font-bold text-green-900">{filteredProducts.length}</span> {filteredProducts.length === 1 ? 'product' : 'products'}
              </p>
              {activeFiltersCount > 0 && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">{activeFiltersCount} filter{activeFiltersCount > 1 ? 's' : ''} active</span>
                </div>
              )}
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-16 text-center shadow-soft">
                <div className="max-w-sm mx-auto">
                  <div className="w-20 h-20 bg-stone-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Package size={40} className="text-green-600" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-green-900 mb-3">
                    No products found
                  </h3>
                  <p className="text-gray-600 mb-8">
                    Try adjusting your filters to see more products
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategories([]);
                      setSelectedAvailabilities([]);
                    }}
                    className="px-8 py-3 bg-green-600 text-white font-sans font-semibold rounded-xl hover:bg-green-700 transition-colors shadow-md"
                  >
                    Clear All Filters
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Products;
