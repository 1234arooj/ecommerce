 import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { FiShoppingCart, FiHeart, FiStar, FiEye } from 'react-icons/fi';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    if (isInWishlist(product._id)) {
      removeFromWishlist(product._id);
    } else {
      addToWishlist(product);
    }
  };

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 relative">
      {/* Wishlist Button */}
      <button
        onClick={handleWishlistToggle}
        className="absolute top-3 right-3 z-10 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
      >
        <FiHeart 
          className={`text-xl ${
            isInWishlist(product._id) ? 'fill-red-500 text-red-500' : 'text-gray-600'
          }`} 
        />
      </button>

      {/* Discount Badge */}
      {discountPercentage > 0 && (
        <div className="absolute top-3 left-3 z-10 bg-red-500 text-white px-2 py-1 rounded-lg text-sm font-semibold">
          {discountPercentage}% OFF
        </div>
      )}

      {/* Product Image */}
      <Link to={`/product/${product._id}`} className="block relative overflow-hidden">
        <div className="relative h-64 overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex space-x-2">
              <Link
                to={`/product/${product._id}`}
                className="bg-white p-3 rounded-full hover:bg-gray-100 transition-colors"
              >
                <FiEye className="text-gray-700" />
              </Link>
              <button
                onClick={handleAddToCart}
                className="bg-white p-3 rounded-full hover:bg-gray-100 transition-colors"
                disabled={product.countInStock === 0}
              >
                <FiShoppingCart className="text-gray-700" />
              </button>
            </div>
          </div>

          {/* Out of Stock Overlay */}
          {product.countInStock === 0 && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                Out of Stock
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-4">
        {/* Brand */}
        <p className="text-sm text-gray-500 mb-1">{product.brand}</p>

        {/* Title */}
        <Link to={`/product/${product._id}`}>
          <h3 className="text-lg font-semibold mb-2 line-clamp-2 hover:text-blue-600 transition-colors">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center mb-2">
          <div className="flex items-center text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <FiStar
                key={i}
                className={`${
                  i < Math.floor(product.rating) ? 'fill-current' : ''
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-500 ml-2">
            ({product.numReviews} reviews)
          </span>
        </div>

        {/* Skin Type Tags */}
        {product.skinType && product.skinType.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {product.skinType.map(type => (
              <span key={type} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                {type}
              </span>
            ))}
          </div>
        )}

        {/* Price */}
        <div className="flex items-center justify-between mt-3">
          <div>
            {product.originalPrice ? (
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-blue-600">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-sm text-gray-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              </div>
            ) : (
              <span className="text-2xl font-bold text-blue-600">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>

          {product.countInStock > 0 && (
            <button
              onClick={handleAddToCart}
              className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors"
              title="Add to Cart"
            >
              <FiShoppingCart />
            </button>
          )}
        </div>

        {/* Free Shipping Badge */}
        {product.price > 25 && (
          <p className="text-xs text-green-600 mt-2">✓ Free Shipping</p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;