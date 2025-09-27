import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../redux/cartSlice'
import { useState } from 'react'

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const [isLoading, setIsLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleAddToCart = async () => {
    if (!user) {
      alert('Please login to add items to cart')
      return
    }
    
    setIsLoading(true)
    try {
      await dispatch(addToCart({
        productId: product.id,
        quantity: 1
      }))
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 2000)
    } catch (error) {
      console.error('Failed to add to cart:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star text-yellow-400">★</span>)
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="star text-yellow-400">☆</span>)
    }

    const remainingStars = 5 - Math.ceil(rating)
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star text-gray-300">★</span>)
    }

    return stars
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

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-xl border-2 border-amber-200 overflow-hidden card-hover animate-fadeIn group hover:shadow-2xl transition-all duration-300">
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.imageUrl || 'https://via.placeholder.com/400x400/f7f3e9/8b7355?text=No+Image'}
            alt={product.name}
            className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </Link>
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="badge badge-info text-xs font-bold px-3 py-1 rounded-full">
            {getCategoryIcon(product.category)} {product.category}
          </span>
        </div>

        {/* Stock Badge */}
        <div className="absolute top-4 right-4">
          {product.stockQuantity === 0 ? (
            <span className="badge badge-error text-xs font-bold px-3 py-1 rounded-full">❌ Out of Stock</span>
          ) : product.stockQuantity < 10 ? (
            <span className="badge badge-warning text-xs font-bold px-3 py-1 rounded-full">⚠️ Low Stock</span>
          ) : (
            <span className="badge badge-success text-xs font-bold px-3 py-1 rounded-full">✅ In Stock</span>
          )}
        </div>

        {/* Discount Badge (if applicable) */}
        {product.originalPrice && product.originalPrice > product.price && (
          <div className="absolute bottom-4 left-4">
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              🔥 SALE
            </span>
          </div>
        )}

        {/* Success Animation */}
        {showSuccess && (
          <div className="absolute inset-0 bg-green-500 bg-opacity-95 flex items-center justify-center animate-fadeIn rounded-t-3xl">
            <div className="text-white text-center">
              <div className="text-4xl mb-2 animate-bounce">✅</div>
              <div className="font-bold text-lg">Added to Cart!</div>
              <div className="text-sm opacity-90">Continue shopping</div>
            </div>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <Link to={`/product/${product.id}`}>
          <h3 className="text-xl font-bold text-amber-900 hover:text-amber-700 mb-3 line-clamp-2 transition-colors duration-300 leading-tight">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-amber-700 text-sm mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        
        {/* Brand */}
        {product.brand && (
          <div className="mb-3">
            <span className="text-xs text-amber-600 font-semibold bg-amber-100 px-2 py-1 rounded-full">
              {product.brand}
            </span>
          </div>
        )}
        
        {/* Rating */}
        <div className="flex items-center mb-4">
          <div className="flex items-center">
            {renderStars(product.averageRating || 0)}
          </div>
          <span className="text-sm text-amber-600 ml-2 font-medium">
            {product.averageRating ? product.averageRating.toFixed(1) : '0.0'} ({product.reviewCount || 0})
          </span>
        </div>
        
        {/* Price */}
        <div className="mb-4">
          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold gradient-text">
              ${product.price}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-lg text-gray-500 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          <div className="text-sm text-amber-600 mt-1">
            Stock: <span className="font-semibold">{product.stockQuantity} available</span>
          </div>
        </div>
        
        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={product.stockQuantity === 0 || isLoading}
          className={`w-full py-4 px-4 rounded-2xl font-bold text-lg transition-all duration-300 transform ${
            product.stockQuantity === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : isLoading
              ? 'bg-amber-400 text-amber-800 cursor-wait scale-95'
              : 'btn-primary hover:scale-105 shadow-lg hover:shadow-xl'
          }`}
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="spinner w-5 h-5 mr-2"></div>
              Adding to Cart...
            </div>
          ) : product.stockQuantity === 0 ? (
            '❌ Out of Stock'
          ) : (
            '🛒 Add to Cart'
          )}
        </button>
      </div>
    </div>
  )
}

export default ProductCard