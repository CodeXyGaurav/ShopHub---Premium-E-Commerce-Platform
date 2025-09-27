import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { getProduct } from '../redux/productSlice'
import { addToCart } from '../redux/cartSlice'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { product, isLoading } = useSelector((state) => state.products)
  const { user } = useSelector((state) => state.auth)
  
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    if (id) {
      dispatch(getProduct(id))
    }
  }, [dispatch, id])

  const handleAddToCart = async () => {
    if (!user) {
      alert('Please login to add items to cart')
      navigate('/login')
      return
    }
    
    try {
      await dispatch(addToCart({
        productId: product.id,
        quantity: quantity
      }))
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 3000)
    } catch (error) {
      console.error('Failed to add to cart:', error)
    }
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="text-yellow-400 text-2xl">★</span>)
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400 text-2xl">☆</span>)
    }

    const remainingStars = 5 - Math.ceil(rating)
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<span key={`empty-${i}`} className="text-gray-300 text-2xl">★</span>)
    }

    return stars
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="text-center bg-gradient-to-br from-amber-50 to-orange-50 p-12 rounded-3xl shadow-2xl border-2 border-amber-200">
          <div className="text-6xl mb-6 animate-bounce">📦</div>
          <div className="spinner mx-auto mb-6"></div>
          <div className="text-2xl font-bold text-amber-900 mb-2">Loading Product...</div>
          <div className="text-lg text-amber-700">Getting all the details for you</div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="text-center bg-gradient-to-br from-amber-50 to-orange-50 p-12 rounded-3xl shadow-2xl border-2 border-amber-200">
          <div className="text-6xl mb-6">❌</div>
          <div className="text-2xl font-bold text-amber-900 mb-4">Product Not Found</div>
          <div className="text-lg text-amber-700 mb-8">The product you're looking for doesn't exist</div>
          <button 
            onClick={() => navigate('/')}
            className="btn-primary px-8 py-3"
          >
            🏠 Back to Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <div className="mb-8">
          <nav className="flex items-center space-x-2 text-amber-600">
            <button onClick={() => navigate('/')} className="hover:text-amber-800">🏠 Home</button>
            <span>/</span>
            <span className="text-amber-800 font-semibold">{product.name}</span>
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 border-2 border-amber-200">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-96 object-cover rounded-2xl"
              />
              {product.stockQuantity === 0 && (
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-3xl">
                  <span className="text-white text-2xl font-bold">❌ Out of Stock</span>
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-bold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                  {product.category}
                </span>
                <span className="text-sm font-bold text-pink-600 bg-pink-100 px-3 py-1 rounded-full">
                  {product.brand}
                </span>
              </div>
              <h1 className="text-4xl font-bold text-amber-900 mb-4">{product.name}</h1>
              <p className="text-lg text-amber-700 leading-relaxed">{product.description}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="flex items-center">
                {renderStars(product.averageRating || 0)}
              </div>
              <span className="text-lg text-amber-600 font-semibold">
                {product.averageRating ? product.averageRating.toFixed(1) : '0.0'} ({product.reviewCount || 0} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-200">
              <div className="flex items-center gap-4">
                <span className="text-5xl font-bold gradient-text">${product.price}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <div className="text-right">
                    <span className="text-2xl text-gray-500 line-through">${product.originalPrice}</span>
                    <div className="text-sm text-red-600 font-bold">
                      Save ${(product.originalPrice - product.price).toFixed(2)}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-4">
              <span className="text-lg font-semibold text-amber-800">Stock:</span>
              <span className={`font-bold px-4 py-2 rounded-full ${
                product.stockQuantity === 0 
                  ? 'bg-red-100 text-red-600' 
                  : product.stockQuantity < 10 
                  ? 'bg-yellow-100 text-yellow-600' 
                  : 'bg-green-100 text-green-600'
              }`}>
                {product.stockQuantity === 0 
                  ? '❌ Out of Stock' 
                  : product.stockQuantity < 10 
                  ? `⚠️ Only ${product.stockQuantity} left` 
                  : `✅ ${product.stockQuantity} available`
                }
              </span>
            </div>

            {/* Quantity Selector */}
            {product.stockQuantity > 0 && (
              <div className="flex items-center gap-4">
                <span className="text-lg font-semibold text-amber-800">Quantity:</span>
                <div className="flex items-center border-2 border-amber-200 rounded-xl">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-xl font-bold text-amber-600 hover:bg-amber-100 rounded-l-xl"
                  >
                    −
                  </button>
                  <span className="px-6 py-2 text-xl font-bold text-amber-800">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                    className="px-4 py-2 text-xl font-bold text-amber-600 hover:bg-amber-100 rounded-r-xl"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Add to Cart Button */}
            <div className="space-y-4">
              {showSuccess && (
                <div className="bg-green-100 border-2 border-green-300 rounded-2xl p-4">
                  <p className="text-green-700 font-bold text-center">✅ Added to cart successfully!</p>
                </div>
              )}
              
              <button
                onClick={handleAddToCart}
                disabled={product.stockQuantity === 0}
                className={`w-full py-4 px-6 rounded-2xl font-bold text-xl transition-all duration-300 transform ${
                  product.stockQuantity === 0
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'btn-primary hover:scale-105 shadow-lg hover:shadow-xl'
                }`}
              >
                {product.stockQuantity === 0 ? '❌ Out of Stock' : '🛒 Add to Cart'}
              </button>
              
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => navigate('/')}
                  className="btn-secondary py-3 px-6 rounded-2xl font-semibold"
                >
                  ← Continue Shopping
                </button>
                <button 
                  onClick={() => navigate('/cart')}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-6 rounded-2xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300"
                >
                  🛒 View Cart
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Product Features */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-amber-900 mb-8 text-center">✨ Product Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200 text-center">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="text-xl font-bold text-purple-800 mb-2">Free Shipping</h3>
              <p className="text-purple-600">Free delivery on orders over $50</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200 text-center">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold text-green-800 mb-2">Secure Payment</h3>
              <p className="text-green-600">Your payment is safe and secure</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-200 text-center">
              <div className="text-4xl mb-4">↩️</div>
              <h3 className="text-xl font-bold text-blue-800 mb-2">Easy Returns</h3>
              <p className="text-blue-600">30-day return policy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail