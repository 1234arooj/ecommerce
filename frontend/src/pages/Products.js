

import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { productService } from '../services/productService';
import ProductCard from '../components/UI/ProductCard';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import { 
  FiSearch, 
  FiFilter, 
  FiX, 
  FiChevronDown,
  FiStar,
  FiDollarSign
} from 'react-icons/fi';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    keyword: '',
    category: '',
    subCategory: '',
    brand: '',
    skinType: '',
    minPrice: '',
    maxPrice: '',
    minRating: '',
    sort: 'newest',
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false
  });
  const [availableFilters, setAvailableFilters] = useState({
    brands: [],
    priceRange: { min: 0, max: 1000 },
    categories: []
  });
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  
  const navigate = useNavigate();
  const location = useLocation();

  // Parse URL params on mount
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const newFilters = { ...filters };
    
    for (let [key, value] of params.entries()) {
      if (key === 'category' || key === 'subCategory' || key === 'brand' || 
          key === 'skinType' || key === 'sort' || key === 'keyword') {
        newFilters[key] = value;
      }
      if (key === 'minPrice' || key === 'maxPrice' || key === 'minRating') {
        newFilters[key] = value;
      }
    }
    
    setFilters(newFilters);
    fetchCategories();
  }, []);

  // Fetch products when filters or page change
  useEffect(() => {
    fetchProducts();
    updateURL();
  }, [filters, page]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      
      // Build params object
      const params = {
        pageNumber: page,
        ...filters
      };
      
      // Remove empty filters
      Object.keys(params).forEach(key => {
        if (params[key] === '' || params[key] === false) {
          delete params[key];
        }
      });
      
      const response = await productService.getProducts(params);
      setProducts(response.data);
      setTotalPages(response.pages);
      setTotalProducts(response.total);
      
      if (response.filters) {
        setAvailableFilters({
          brands: response.filters.brands || [],
          priceRange: response.filters.priceRange || { min: 0, max: 1000 },
          categories: response.filters.categories || []
        });
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await productService.getCategories();
      setAvailableFilters(prev => ({
        ...prev,
        categories: response.data || []
      }));
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const updateURL = () => {
    const params = new URLSearchParams();
    
    Object.keys(filters).forEach(key => {
      if (filters[key] && filters[key] !== '' && filters[key] !== false) {
        params.append(key, filters[key]);
      }
    });
    
    navigate({ search: params.toString() }, { replace: true });
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1); // Reset to first page on filter change
  };

  const clearFilters = () => {
    setFilters({
      keyword: '',
      category: '',
      subCategory: '',
      brand: '',
      skinType: '',
      minPrice: '',
      maxPrice: '',
      minRating: '',
      sort: 'newest',
      isFeatured: false,
      isBestSeller: false,
      isNewArrival: false
    });
    setPage(1);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    handleFilterChange('keyword', e.target.search.value);
  };

  const skinTypes = ['All', 'Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'];
  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating-desc', label: 'Top Rated' },
    { value: 'popular', label: 'Most Popular' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Skincare Products</h1>
          <p className="text-gray-600">
            Discover our collection of premium skincare products
            {totalProducts > 0 && ` (${totalProducts} products)`}
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-6">
          <div className="relative max-w-2xl">
            <input
              type="text"
              name="search"
              defaultValue={filters.keyword}
              placeholder="Search products by name, brand, or ingredients..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <FiSearch className="absolute left-4 top-3.5 text-gray-400 text-xl" />
            <button
              type="submit"
              className="absolute right-2 top-2 bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700"
            >
              Search
            </button>
          </div>
        </form>

        {/* Mobile Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="lg:hidden w-full mb-4 bg-white p-3 rounded-lg shadow flex items-center justify-center space-x-2"
        >
          <FiFilter />
          <span>{showFilters ? 'Hide Filters' : 'Show Filters'}</span>
        </button>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:w-1/4 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Filters</h2>
                <button
                  onClick={clearFilters}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  Clear All
                </button>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h3 className="font-medium mb-2">Category</h3>
                <select
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Categories</option>
                  {availableFilters.categories.map(cat => (
                    <option key={cat._id} value={cat._id}>
                      {cat._id} ({cat.count})
                    </option>
                  ))}
                </select>
              </div>

              {/* Sub Category */}
              <div className="mb-6">
                <h3 className="font-medium mb-2">Product Type</h3>
                <select
                  value={filters.subCategory}
                  onChange={(e) => handleFilterChange('subCategory', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Types</option>
                  <option value="Moisturizers">Moisturizers</option>
                  <option value="Cleansers">Cleansers</option>
                  <option value="Serums">Serums</option>
                  <option value="Toners">Toners</option>
                  <option value="Face Masks">Face Masks</option>
                  <option value="Sunscreen">Sunscreen</option>
                  <option value="Anti-Aging">Anti-Aging</option>
                </select>
              </div>

              {/* Brand */}
              <div className="mb-6">
                <h3 className="font-medium mb-2">Brand</h3>
                <select
                  value={filters.brand}
                  onChange={(e) => handleFilterChange('brand', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Brands</option>
                  {availableFilters.brands.map(brand => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>

              {/* Skin Type */}
              <div className="mb-6">
                <h3 className="font-medium mb-2">Skin Type</h3>
                <select
                  value={filters.skinType}
                  onChange={(e) => handleFilterChange('skinType', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Skin Types</option>
                  {skinTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-medium mb-2 flex items-center">
                  <FiDollarSign className="mr-1" /> Price Range
                </h3>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                    className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min={availableFilters.priceRange.min}
                  />
                  <span>-</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                    className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    max={availableFilters.priceRange.max}
                  />
                </div>
              </div>

              {/* Minimum Rating */}
              <div className="mb-6">
                <h3 className="font-medium mb-2 flex items-center">
                  <FiStar className="mr-1" /> Minimum Rating
                </h3>
                <select
                  value={filters.minRating}
                  onChange={(e) => handleFilterChange('minRating', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Any Rating</option>
                  <option value="4">4+ Stars</option>
                  <option value="3">3+ Stars</option>
                  <option value="2">2+ Stars</option>
                </select>
              </div>

              {/* Special Filters */}
              <div className="mb-6">
                <h3 className="font-medium mb-2">Collections</h3>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={filters.isFeatured}
                      onChange={(e) => handleFilterChange('isFeatured', e.target.checked)}
                      className="rounded text-blue-600 focus:ring-blue-500"
                    />
                    <span>Featured Products</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={filters.isBestSeller}
                      onChange={(e) => handleFilterChange('isBestSeller', e.target.checked)}
                      className="rounded text-blue-600 focus:ring-blue-500"
                    />
                    <span>Best Sellers</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={filters.isNewArrival}
                      onChange={(e) => handleFilterChange('isNewArrival', e.target.checked)}
                      className="rounded text-blue-600 focus:ring-blue-500"
                    />
                    <span>New Arrivals</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:w-3/4">
            {/* Sort and Results Count */}
            <div className="bg-white rounded-lg shadow p-4 mb-6 flex flex-col sm:flex-row justify-between items-center">
              <p className="text-gray-600 mb-2 sm:mb-0">
                Showing {products.length} of {totalProducts} products
              </p>
              <div className="flex items-center space-x-2">
                <span className="text-gray-600">Sort by:</span>
                <select
                  value={filters.sort}
                  onChange={(e) => handleFilterChange('sort', e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Products */}
            {loading ? (
              <div className="flex justify-center py-12">
                <LoadingSpinner size="lg" />
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-12 text-center">
                <p className="text-gray-500 text-lg mb-4">No products found.</p>
                <button
                  onClick={clearFilters}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center mt-8 space-x-2">
                    <button
                      onClick={() => setPage(page - 1)}
                      disabled={page === 1}
                      className={`px-4 py-2 rounded-lg ${
                        page === 1
                          ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      Previous
                    </button>
                    
                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i + 1}
                        onClick={() => setPage(i + 1)}
                        className={`px-4 py-2 rounded-lg ${
                          page === i + 1
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                    
                    <button
                      onClick={() => setPage(page + 1)}
                      disabled={page === totalPages}
                      className={`px-4 py-2 rounded-lg ${
                        page === totalPages
                          ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;