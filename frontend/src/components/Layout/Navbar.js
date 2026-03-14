import React, { Fragment } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { Menu, Transition } from '@headlessui/react';
import { 
  FiShoppingCart, 
  FiLogOut, 
  FiUser, 
  FiPackage,
  FiHome,
  FiShoppingBag,
  FiInfo,
  FiPhone,
  FiHeart
} from 'react-icons/fi';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { getItemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Home page navbar (without cart)
  if (location.pathname === '/') {
    return (
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <FiShoppingBag className="text-2xl text-pink-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Arooj Brand
              </span>
            </Link>
            
            <div className="flex items-center space-x-4">
              {!user ? (
                <>
                  <Link
                    to="/signup"
                    className="bg-pink-600 text-white px-6 py-2 rounded-lg hover:bg-pink-700 transition-all duration-200 transform hover:scale-105"
                  >
                    Sign Up
                  </Link>
                  <Link
                    to="/signin"
                    className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 transition-all duration-200 transform hover:scale-105"
                  >
                    Sign In
                  </Link>
                </>
              ) : (
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-all duration-200"
                >
                  <FiLogOut />
                  <span>Logout</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>
    );
  }

  // Other pages navbar
  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <FiShoppingBag className="text-2xl text-pink-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Arooj Brand
            </span>
          </Link>
          
          {/* 🔥 MAIN NAVIGATION LINKS - SPACE INCREASED */}
          <div className="hidden md:flex items-center space-x-8 lg:space-x-12">  {/* 👈 YAHAN SPACE BADHAI */}
            <Link 
              to="/" 
              className={`flex items-center space-x-1 text-gray-600 hover:text-pink-600 transition-colors ${
                location.pathname === '/' ? 'text-pink-600 font-semibold' : ''
              }`}
            >
              <FiHome className="text-lg" />
              <span>Home</span>
            </Link>
            
            <Link 
              to="/about" 
              className={`flex items-center space-x-1 text-gray-600 hover:text-pink-600 transition-colors ${
                location.pathname === '/about' ? 'text-pink-600 font-semibold' : ''
              }`}
            >
              <FiInfo className="text-lg" />
              <span>About</span>
            </Link>
            
            <Link 
              to="/contact" 
              className={`flex items-center space-x-1 text-gray-600 hover:text-pink-600 transition-colors ${
                location.pathname === '/contact' ? 'text-pink-600 font-semibold' : ''
              }`}
            >
              <FiPhone className="text-lg" />
              <span>Contact</span>
            </Link>
            
            <Link 
              to="/products" 
              className={`flex items-center space-x-1 text-gray-600 hover:text-pink-600 transition-colors ${
                location.pathname === '/products' ? 'text-pink-600 font-semibold' : ''
              }`}
            >
              <FiPackage className="text-lg" />
              <span>Products</span>
            </Link>

            {/* Wishlist Link - Optional */}
            <Link 
              to="/wishlist" 
              className={`flex items-center space-x-1 text-gray-600 hover:text-pink-600 transition-colors ${
                location.pathname === '/wishlist' ? 'text-pink-600 font-semibold' : ''
              }`}
            >
              <FiHeart className="text-lg" />
              <span>Wishlist</span>
            </Link>
          </div>
          
          {/* Right Side Icons */}
          <div className="flex items-center space-x-6">
            {/* Cart Icon with Badge */}
            <Link to="/cart" className="relative group">
              <FiShoppingCart className="text-2xl text-gray-600 group-hover:text-pink-600 transition-colors" />
              {getItemCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                  {getItemCount()}
                </span>
              )}
            </Link>
            
            {/* User Menu */}
            <Menu as="div" className="relative">
              <Menu.Button className="flex items-center space-x-2 focus:outline-none">
                <div className="w-8 h-8 rounded-full bg-pink-600 flex items-center justify-center text-white font-semibold">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
              </Menu.Button>
              
              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-1 z-50 border">
                  <Menu.Item>
                    {({ active }) => (
                      <Link
                        to="/profile"
                        className={`${
                          active ? 'bg-gray-100' : ''
                        } flex items-center space-x-2 px-4 py-2 text-sm text-gray-700`}
                      >
                        <FiUser />
                        <span>Profile</span>
                      </Link>
                    )}
                  </Menu.Item>
                  
                  <Menu.Item>
                    {({ active }) => (
                      <Link
                        to="/orders"
                        className={`${
                          active ? 'bg-gray-100' : ''
                        } flex items-center space-x-2 px-4 py-2 text-sm text-gray-700`}
                      >
                        <FiPackage />
                        <span>My Orders</span>
                      </Link>
                    )}
                  </Menu.Item>

                  <Menu.Item>
                    {({ active }) => (
                      <Link
                        to="/wishlist"
                        className={`${
                          active ? 'bg-gray-100' : ''
                        } flex items-center space-x-2 px-4 py-2 text-sm text-gray-700`}
                      >
                        <FiHeart />
                        <span>Wishlist</span>
                      </Link>
                    )}
                  </Menu.Item>
                  
                  {isAdmin && (
                    <Menu.Item>
                      {({ active }) => (
                        <Link
                          to="/admin"
                          className={`${
                            active ? 'bg-gray-100' : ''
                          } flex items-center space-x-2 px-4 py-2 text-sm text-purple-600 font-semibold`}
                        >
                          <FiShoppingBag />
                          <span>Admin Panel</span>
                        </Link>
                      )}
                    </Menu.Item>
                  )}
                  
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={handleLogout}
                        className={`${
                          active ? 'bg-gray-100' : ''
                        } flex items-center space-x-2 px-4 py-2 text-sm text-red-600 w-full text-left`}
                      >
                        <FiLogOut />
                        <span>Logout</span>
                      </button>
                    )}
                  </Menu.Item>
                </Menu.Items>
              </Transition>
            </Menu>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;