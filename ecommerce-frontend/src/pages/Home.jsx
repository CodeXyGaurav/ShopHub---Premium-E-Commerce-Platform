import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getProducts, getCategories } from '../redux/productSlice'
import ProductCard from '../components/ProductCard'

const Home = () => {
  const dispatch = useDispatch()
  const { products, categories, isLoading, pagination } = useSelector((state) => state.products)
  
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [currentPage, setCurrentPage] = useState(0)

  useEffect(() => {
    dispatch(getCategories())
  }, [dispatch])

  useEffect(() => {
    dispatch(getProducts({
      page: currentPage,
      size: 12,
      search: searchTerm,
      category: selectedCategory
    }))
  }, [dispatch, currentPage, searchTerm, selectedCategory])

  const handleSearch = (e) => {
    e.preventDefault()
    setCurrentPage(0)
    dispatch(getProducts({
      page: 0,
      size: 12,
      search: searchTerm,
      category: selectedCategory
    }))
  }

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    setCurrentPage(0)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const getCategoryIcon = (category) => {
    const icons = {
      'Electronics': '📱',
      'Fashion': '👕',
      'Books': '📚',
      'Home & Kitchen': '🏠',
      'Sports': '⚽',
      'Beauty': '💄',
      'Toys': '🧸',
      'Automotive': '🚗'
    }
    return icons[category] || '🛍️'
  }

  if (isLoading && products.length === 0) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="text-center bg-gradient-to-br from-amber-50 to-orange-50 p-12 rounded-3xl shadow-2xl border-2 border-amber-200">
          <div className="text-6xl mb-6 animate-bounce">🛒</div>
          <div className="spinner mx-auto mb-6"></div>
          <div className="text-2xl font-bold text-amber-900 mb-2">Loading ShopHub...</div>
          <div className="text-lg text-amber-700">Preparing amazing products for you</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 text-amber-900 py-24 mb-12 rounded-3xl shadow-2xl border-2 border-amber-200">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-100/20 to-orange-100/20"></div>
          
          {/* Decorative Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-20 w-32 h-32 bg-amber-400 rounded-full"></div>
            <div className="absolute bottom-20 right-20 w-24 h-24 bg-orange-400 rounded-full"></div>
            <div className="absolute top-40 right-40 w-16 h-16 bg-yellow-400 rounded-full"></div>
          </div>
          
          <div className="relative text-center animate-fadeIn">
            <div className="mb-6">
              <span className="text-8xl">🛒</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              Welcome to <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-transparent">ShopHub</span>
            </h1>
            <p className="text-2xl md:text-3xl mb-8 text-amber-700 font-medium">
              Your Premium Shopping Destination ✨
            </p>
            <p className="text-lg text-amber-600 mb-10 max-w-2xl mx-auto">
              Discover thousands of quality products from trusted brands, all at unbeatable prices with fast, free shipping.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl px-8 py-4 border-2 border-amber-200 shadow-lg">
                <span className="text-xl font-bold text-amber-800">🚚 Free Shipping Over $50</span>
              </div>
              <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl px-8 py-4 border-2 border-amber-200 shadow-lg">
                <span className="text-xl font-bold text-amber-800">⭐ 5-Star Customer Service</span>
              </div>
              <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl px-8 py-4 border-2 border-amber-200 shadow-lg">
                <span className="text-xl font-bold text-amber-800">💯 Best Price Guarantee</span>
              </div>
            </div>
            
            <div className="flex justify-center gap-4">
              <button 
                onClick={() => document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary text-xl px-8 py-4"
              >
                🛍️ Start Shopping
              </button>
              <button 
                onClick={() => document.getElementById('categories-section').scrollIntoView({ behavior: 'smooth' })}
                className="btn-secondary text-xl px-8 py-4"
              >
                📂 Browse Categories
              </button>
            </div>
          </div>
          
          {/* Floating Elements */}
          <div className="absolute top-10 left-10 text-4xl opacity-30 animate-bounce">💎</div>
          <div className="absolute bottom-10 right-10 text-4xl opacity-30 animate-bounce" style={{animationDelay: '1s'}}>🎁</div>
          <div className="absolute top-1/2 left-10 text-3xl opacity-30 animate-bounce" style={{animationDelay: '2s'}}>⭐</div>
          <div className="absolute top-20 right-20 text-3xl opacity-30 animate-bounce" style={{animationDelay: '0.5s'}}>🏆</div>
        </div>

        {/* Search and Filter Section */}
        <div className="mb-12" id="categories-section">
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-2xl p-10 border-2 border-amber-200">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-amber-900 mb-4">
                🔍 Find Your Perfect Product
              </h2>
              <p className="text-lg text-amber-700">Search through our extensive collection of premium products</p>
            </div>
            
            {/* Search Form */}
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Search for products, brands, categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-input pl-14 pr-4 py-4 text-lg rounded-2xl border-2 border-amber-200 focus:border-amber-400"
                />
                <div className="absolute left-5 top-1/2 transform -translate-y-1/2 text-amber-500 text-2xl">
                  🔍
                </div>
              </div>
              <button
                type="submit"
                className="btn-primary px-10 py-4 text-lg rounded-2xl"
              >
                Search Products
              </button>
            </form>

            {/* Category Filter */}
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-amber-800 mb-2">Shop by Category</h3>
                <p className="text-amber-600">Choose from our carefully curated categories</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                <button
                  onClick={() => handleCategoryChange('')}
                  className={`p-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 text-center ${
                    selectedCategory === '' 
                      ? 'btn-primary shadow-lg' 
                      : 'btn-secondary hover:shadow-md'
                  }`}
                >
                  <div className="text-3xl mb-2">🌟</div>
                  <div className="text-sm">All Categories</div>
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryChange(category)}
                    className={`p-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 text-center ${
                      selectedCategory === category 
                        ? 'btn-primary shadow-lg' 
                        : 'btn-secondary hover:shadow-md'
                    }`}
                  >
                    <div className="text-3xl mb-2">{getCategoryIcon(category)}</div>
                    <div className="text-sm">{category}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div className="mb-12" id="products-section">
          {/* Section Header */}
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-amber-900 mb-4">
              {selectedCategory ? `${getCategoryIcon(selectedCategory)} ${selectedCategory} Collection` : '🛍️ Featured Products'}
            </h2>
            <p className="text-amber-700 text-xl mb-2">
              {searchTerm ? `Search results for "${searchTerm}"` : 'Handpicked products just for you'}
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-orange-400 mx-auto rounded-full"></div>
          </div>

          {/* Products Grid */}
          {products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {products.map((product, index) => (
                <div 
                  key={product.id} 
                  className="animate-fadeIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-8xl mb-6">🔍</div>
              <h3 className="text-3xl font-bold text-amber-900 mb-4">No products found</h3>
              <p className="text-amber-700 text-lg mb-8">
                Try adjusting your search terms or browse different categories
              </p>
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('')
                  setCurrentPage(0)
                }}
                className="btn-primary text-lg px-8 py-3"
              >
                🔄 Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="flex justify-center items-center space-x-2 mb-8">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 0}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ← Previous
            </button>
            
            <div className="flex space-x-2">
              {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                let pageNum;
                if (pagination.totalPages <= 5) {
                  pageNum = i;
                } else if (currentPage < 3) {
                  pageNum = i;
                } else if (currentPage > pagination.totalPages - 4) {
                  pageNum = pagination.totalPages - 5 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`w-12 h-12 rounded-xl font-semibold transition-all duration-300 ${
                      currentPage === pageNum
                        ? 'btn-primary transform scale-110'
                        : 'btn-secondary hover:scale-105'
                    }`}
                  >
                    {pageNum + 1}
                  </button>
                );
              })}
            </div>
            
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === pagination.totalPages - 1}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next →
            </button>
          </div>
        )}

        {/* No Products Found */}
        {products.length === 0 && !isLoading && (
          <div className="text-center py-20">
            <div className="text-8xl mb-6">😔</div>
            <h2 className="text-3xl font-bold text-amber-900 mb-4">No products found</h2>
            <p className="text-amber-700 text-lg mb-8">
              Try adjusting your search or filter criteria
            </p>
            <button
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('')
                setCurrentPage(0)
              }}
              className="btn-primary"
            >
              🔄 Reset Filters
            </button>
          </div>
        )}

        {/* Features Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg card-hover border border-amber-200">
            <div className="text-5xl mb-4">🚚</div>
            <h3 className="text-xl font-bold text-amber-900 mb-2">Free Shipping</h3>
            <p className="text-amber-700">Free shipping on all orders over $50</p>
          </div>
          
          <div className="text-center p-8 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg card-hover border border-amber-200">
            <div className="text-5xl mb-4">🔒</div>
            <h3 className="text-xl font-bold text-amber-900 mb-2">Secure Payment</h3>
            <p className="text-amber-700">Your payment information is safe with us</p>
          </div>
          
          <div className="text-center p-8 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg card-hover border border-amber-200">
            <div className="text-5xl mb-4">⭐</div>
            <h3 className="text-xl font-bold text-amber-900 mb-2">Quality Products</h3>
            <p className="text-amber-700">Only the best products make it to our store</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home