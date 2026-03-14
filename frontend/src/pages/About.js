import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FiHeart, 
  FiStar, 
  FiUsers, 
  FiAward,
  FiDroplet,
  FiSun,
  FiFeather,
  FiCheckCircle
} from 'react-icons/fi'; // ✅ FiLeaf hata diya, working icons use kiye

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-pink-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">About Arooj Brand</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Where beauty meets nature. We're on a mission to bring you the finest skincare products 
            that are good for you and good for the planet.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">Our Story</h2>
            <div className="prose prose-lg mx-auto">
              <p className="text-gray-600 mb-4">
                Arooj Brand was founded in 2024 with a simple yet powerful vision: to create 
                skincare products that are pure, effective, and accessible to everyone. What started 
                as a small home-based business has grown into a trusted brand loved by thousands.
              </p>
              <p className="text-gray-600 mb-4">
                We believe that beautiful skin doesn't require harsh chemicals or complicated routines. 
                Our products are formulated with natural ingredients, backed by science, and designed 
                to work in harmony with your skin's natural processes.
              </p>
              <p className="text-gray-600">
                Today, we're proud to offer a complete range of skincare solutions for every skin type 
                and concern. From our best-selling cleansers to our innovative serums, every product 
                is crafted with care and attention to detail.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">What We Stand For</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Value 1 */}
            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiHeart className="text-3xl text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Cruelty Free</h3>
              <p className="text-gray-600">
                Never tested on animals. We believe in beauty without cruelty.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiFeather className="text-3xl text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Natural Ingredients</h3>
              <p className="text-gray-600">
                Plant-based formulas that are gentle yet effective.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiDroplet className="text-3xl text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Sustainable</h3>
              <p className="text-gray-600">
                Eco-friendly packaging and responsible sourcing.
              </p>
            </div>

            {/* Value 4 */}
            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiCheckCircle className="text-3xl text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Dermatologist Tested</h3>
              <p className="text-gray-600">
                Safe for all skin types, even sensitive skin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-pink-600 to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">10K+</div>
              <div className="text-xl opacity-90">Happy Customers</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="text-xl opacity-90">Products</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">100%</div>
              <div className="text-xl opacity-90">Natural</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Meet Our Team</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            The passionate people behind Arooj Brand who work tirelessly to bring you the best skincare products.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {/* Team Member 1 */}
            <div className="text-center">
              <div className="w-32 h-32 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiUsers className="text-4xl text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold">Arooj Fatima</h3>
              <p className="text-gray-600">Founder & CEO</p>
            </div>

            {/* Team Member 2 */}
            <div className="text-center">
              <div className="w-32 h-32 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiStar className="text-4xl text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold">Sarah Ahmed</h3>
              <p className="text-gray-600">Head of Product Development</p>
            </div>

            {/* Team Member 3 */}
            <div className="text-center">
              <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiAward className="text-4xl text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold">Dr. Zara Khan</h3>
              <p className="text-gray-600">Lead Dermatologist</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Skincare?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of happy customers who have discovered the power of natural skincare.
          </p>
          <Link
            to="/products"
            className="inline-block bg-pink-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-pink-700 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;