 import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/productService';
import ProductCard from '../components/UI/ProductCard';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import { 
  FiHeart, 
  FiStar, 
  FiDroplet, 
  FiFeather,
  FiCheckCircle,
  FiShoppingBag,
  FiUser,
  FiClock,
  FiMail
} from 'react-icons/fi';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [testimonials] = useState([
    {
      id: 1,
      name: 'Sarah Ahmed',
      comment: 'Absolutely love the products! My skin has never looked better. The natural ingredients make such a difference.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/44.jpg'
    },
    {
      id: 2,
      name: 'Fatima Khan',
      comment: 'The Vitamin C serum is amazing. Visible results in just 2 weeks! My friends keep asking what I use.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/68.jpg'
    },
    {
      id: 3,
      name: 'Zara Ali',
      comment: 'Finally found a brand that cares about natural ingredients. My sensitive skin loves Arooj Brand!',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/33.jpg'
    }
  ]);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await productService.getFeaturedProducts();
        setFeaturedProducts(response.data);
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-pink-50">
      
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
  {/* Background Image */}
  <div className="absolute inset-0 z-0">
    <img 
      src="https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
      alt="Arooj Brand Skincare" 
      className="w-full h-full object-cover object-center"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-pink-600/70 via-purple-600/70 to-pink-600/70 mix-blend-multiply"></div>
  </div>
  
  {/* Floating Hearts */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {[...Array(8)].map((_, i) => (
      <div
        key={i}
        className="absolute animate-float"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 5}s`,
          animationDuration: `${8 + Math.random() * 5}s`,
          opacity: 0.2
        }}
      >
        <FiHeart className="text-white text-3xl" />
      </div>
    ))}
  </div>
  
  {/* Content */}
  <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
    <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full mb-6">
      <span className="text-sm font-medium">✨ Welcome to Arooj Brand ✨</span>
    </div>
    
    <h1 className="text-5xl md:text-7xl font-bold mb-6">
      Where Beauty Meets
      <span className="block text-pink-200 mt-2">Nature</span>
    </h1>
    
    <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
      Discover the magic of natural skincare. Handcrafted with love, powered by nature.
    </p>
    
    {/* 🔥 FIXED BUTTONS */}
    <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
      <Link
        to="/products"
        className="bg-white text-pink-600 px-8 py-4 rounded-full font-semibold hover:bg-pink-50 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center space-x-2"
      >
        <FiShoppingBag />
        <span>Shop Collection</span>
      </Link>
      <Link
        to="/about"
        className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-pink-600 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
      >
        <FiHeart />
        <span>Our Story</span>
      </Link>
    </div>
  </div>

  {/* Clean Wave */}
  <div className="absolute bottom-0 left-0 right-0 z-10">
    <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <path 
        d="M0,20L48,25C96,30,192,40,288,45C384,50,480,50,576,45C672,40,768,30,864,27C960,24,1056,30,1152,38C1248,46,1344,54,1392,58L1440,62L1440,100L1392,100C1344,100,1248,100,1152,100C1056,100,960,100,864,100C768,100,672,100,576,100C480,100,384,100,288,100C192,100,96,100,48,100L0,100Z" 
        fill="white" 
        fillOpacity="0.8"
      />
    </svg>
    <div className="h-10 bg-gradient-to-t from-pink-50 to-transparent"></div>
  </div>
</section>
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-pink-600 font-semibold text-sm tracking-wider uppercase">Why Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              The Arooj Difference
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We bring you the finest ingredients from nature, carefully formulated for your skin's health and radiance.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group relative bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 text-center">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-100 to-purple-100 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative">
                <div className="bg-gradient-to-r from-pink-500 to-purple-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 transform rotate-12 group-hover:rotate-0 transition-all duration-500">
                  <FiHeart className="text-4xl text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">100% Natural</h3>
                <p className="text-gray-600">Pure ingredients sourced from nature, no harsh chemicals</p>
              </div>
            </div>
            
            <div className="group relative bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 text-center">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 transform -rotate-12 group-hover:rotate-0 transition-all duration-500">
                  <FiDroplet className="text-4xl text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">Hydrating Formula</h3>
                <p className="text-gray-600">Deep moisture for all skin types, 24-hour hydration</p>
              </div>
            </div>
            
            <div className="group relative bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 text-center">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-100 to-yellow-100 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative">
                <div className="bg-gradient-to-r from-pink-500 to-yellow-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 transform rotate-12 group-hover:rotate-0 transition-all duration-500">
                  <FiStar className="text-4xl text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">Dermatologist Tested</h3>
                <p className="text-gray-600">Safe and gentle on your skin, even sensitive skin</p>
              </div>
            </div>
            
            <div className="group relative bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 text-center">
              <div className="absolute inset-0 bg-gradient-to-r from-green-100 to-pink-100 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative">
                <div className="bg-gradient-to-r from-green-500 to-pink-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 transform -rotate-12 group-hover:rotate-0 transition-all duration-500">
                  <FiFeather className="text-4xl text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">Cruelty Free</h3>
                <p className="text-gray-600">Never tested on animals, PETA certified</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600"></div>
        <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'}}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="p-6 transform hover:scale-105 transition-transform duration-300">
              <div className="text-5xl font-bold text-white mb-2">10K+</div>
              <div className="text-xl text-pink-100 flex items-center justify-center space-x-2">
                <FiUser />
                <span>Happy Customers</span>
              </div>
            </div>
            <div className="p-6 transform hover:scale-105 transition-transform duration-300">
              <div className="text-5xl font-bold text-white mb-2">50+</div>
              <div className="text-xl text-pink-100 flex items-center justify-center space-x-2">
                <FiShoppingBag />
                <span>Products</span>
              </div>
            </div>
            <div className="p-6 transform hover:scale-105 transition-transform duration-300">
              <div className="text-5xl font-bold text-white mb-2">100%</div>
              <div className="text-xl text-pink-100 flex items-center justify-center space-x-2">
                <FiCheckCircle />
                <span>Natural</span>
              </div>
            </div>
            <div className="p-6 transform hover:scale-105 transition-transform duration-300">
              <div className="text-5xl font-bold text-white mb-2">5+</div>
              <div className="text-xl text-pink-100 flex items-center justify-center space-x-2">
                <FiClock />
                <span>Years of Trust</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-pink-600 font-semibold text-sm tracking-wider uppercase">Shop Now</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">Our Bestsellers</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our most loved products, trusted by thousands of happy customers
            </p>
          </div>
          
          {loading ? (
            <div className="flex justify-center">
              <LoadingSpinner size="lg" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link
              to="/products"
              className="group inline-flex items-center space-x-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:from-pink-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              <span>View All Products</span>
              <FiShoppingBag className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-pink-600 font-semibold text-sm tracking-wider uppercase">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">Love from Our Community</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Real stories from real customers who love Arooj Brand
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id} 
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="relative">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-4 border-pink-200"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{testimonial.name}</h3>
                    <div className="flex text-yellow-400">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <FiStar key={i} className="fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic leading-relaxed">"{testimonial.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600"></div>
        <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\' fill-rule=\'evenodd\'%3E%3Cpath d=\'M0 40L40 0H20L0 20M40 40V20L20 40\'/%3E%3C/g%3E%3C/svg%3E")'}}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Join the Arooj Family</h2>
            <p className="text-pink-100 mb-8 text-lg">
              Subscribe to get exclusive offers, skincare tips, and new product alerts
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <div className="flex-1 relative">
                <FiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-pink-400" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-12 pr-4 py-4 rounded-full focus:outline-none focus:ring-2 focus:ring-white shadow-lg"
                />
              </div>
              <button
                type="submit"
                className="bg-white text-pink-600 px-8 py-4 rounded-full font-semibold hover:bg-pink-50 transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                Subscribe
              </button>
            </form>
            <p className="text-pink-200 text-sm mt-4">
              We'll never spam you. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;