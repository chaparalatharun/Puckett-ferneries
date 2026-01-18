import { useParams, Link, Navigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, CheckCircle, Package, Leaf, Calendar, Star } from 'lucide-react';
import { products } from '../data/products';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  // Get related products (same category, excluding current)
  const relatedProducts = product
    ? products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 2)
    : [];

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="bg-gradient-to-b from-white to-gray-50 min-h-screen pt-20">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-500 hover:text-green-600 transition-colors">Home</Link>
            <ChevronRight size={16} className="text-gray-400" />
            <Link to="/products" className="text-gray-500 hover:text-green-600 transition-colors">Products</Link>
            <ChevronRight size={16} className="text-gray-400" />
            <span className="text-green-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link
          to="/products"
          className="inline-flex items-center space-x-2 text-green-600 hover:text-green-700 transition-colors mb-8"
        >
          <ChevronLeft size={20} />
          <span className="font-medium">Back to Products</span>
        </Link>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-strong">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.featured && (
                <span className="inline-flex items-center space-x-1 bg-green-600 text-white text-sm font-semibold px-3 py-1.5 rounded-full shadow-medium">
                  <Star size={14} />
                  <span>Featured</span>
                </span>
              )}
              <span className={`inline-flex items-center space-x-1 text-sm font-semibold px-3 py-1.5 rounded-full shadow-medium ${
                product.availability === 'Year-Round'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-amber-100 text-amber-800'
              }`}>
                <Calendar size={14} />
                <span>{product.availability}</span>
              </span>
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-2">
              <span className="inline-flex items-center space-x-1 text-green-600 text-sm font-semibold uppercase tracking-wider">
                <Leaf size={16} />
                <span>{product.category}</span>
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif font-bold text-green-900 mb-4">
              {product.name}
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              {product.detailedDescription}
            </p>

            {/* Pack Size */}
            <div className="flex items-center space-x-2 mb-8 p-4 bg-gray-50 rounded-lg">
              <Package className="text-green-600" size={20} />
              <span className="text-gray-700">
                <span className="font-semibold">Pack Size:</span> {product.packSize}
              </span>
            </div>

            {/* What's Included */}
            <div className="mb-8">
              <h3 className="text-xl font-serif font-bold text-green-900 mb-4">What's Included</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.includes.map((item, index) => (
                  <li key={index} className="flex items-center space-x-2 text-gray-700">
                    <CheckCircle className="text-green-600 flex-shrink-0" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Use Cases */}
            <div className="mb-8">
              <h3 className="text-xl font-serif font-bold text-green-900 mb-4">Perfect For</h3>
              <div className="flex flex-wrap gap-2">
                {product.useCases.map((useCase, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-green-600/10 text-green-700 rounded-full text-sm font-medium"
                  >
                    {useCase}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/quote"
                className="flex-1 flex items-center justify-center space-x-2 bg-green-600 text-white font-sans font-semibold py-4 px-6 rounded-lg hover:bg-green-700 shadow-medium hover:shadow-strong transition-all duration-300"
              >
                <span>Request Quote</span>
                <ChevronRight size={18} />
              </Link>
              <Link
                to="/contact"
                className="flex-1 flex items-center justify-center space-x-2 bg-white text-green-900 font-sans font-semibold py-4 px-6 rounded-lg border-2 border-gray-200 hover:border-green-600 hover:text-green-600 transition-all duration-300"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Hydroseal Banner */}
        <div className="bg-gradient-to-r from-green-800 to-green-900 rounded-2xl p-8 md:p-12 mb-16 shadow-strong">
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4">
              Treated with Hydroseal Technology
            </h2>
            <p className="text-green-100 text-lg mb-6">
              All our products are treated with our proprietary Hydroseal process, ensuring maximum hydration and up to 2x longer vase life compared to untreated foliage.
            </p>
            <Link
              to="/hydroseal"
              className="inline-flex items-center space-x-2 text-green-300 hover:text-white transition-colors font-semibold"
            >
              <span>Learn about our Hydroseal Process</span>
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-serif font-bold text-green-900 mb-8">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProducts.map(related => (
                <Link
                  key={related.id}
                  to={`/products/${related.id}`}
                  className="group flex bg-white rounded-xl overflow-hidden shadow-soft hover:shadow-strong transition-all duration-300 border border-gray-100"
                >
                  <div className="w-1/3 aspect-square overflow-hidden">
                    <img
                      src={related.image}
                      alt={related.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1 p-6">
                    <span className="text-xs text-green-600 font-semibold uppercase tracking-wider">{related.category}</span>
                    <h3 className="text-xl font-serif font-bold text-green-900 mt-1 mb-2 group-hover:text-green-600 transition-colors">
                      {related.name}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">{related.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
