import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { removeFromCart, updateQuantity, clearCart } from '../redux/cartSlice'

const Cart = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { items } = useSelector((state) => state.cart)
  const { user } = useSelector((state) => state.auth)

  const handleRemoveItem = (productId) => {
    dispatch(removeFromCart(productId))
  }

  const handleUpdateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      dispatch(removeFromCart(productId))
    } else {
      dispatch(updateQuantity({ productId, quantity }))
    }
  }

  const handleClearCart = () => {
    dispatch(clearCart())
  }

  const calculateTotal = () => {
    return items.reduce((total, item) => total + (item.price || 99.99) * item.quantity, 0).toFixed(2)
  }

  if (!user) {
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="container mx-auto max-w-2xl">
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-2xl p-12 text-center border-2 border-amber-200">
            <div className="text-6xl mb-6">🔐</div>
            <h1 className="text-3xl font-bold text-amber-900 mb-4">Please Login</h1>
            <p className="text-amber-700 mb-8">You need to be logged in to view your cart</p>
            <button 
              onClick={() => navigate('/login')}
              className="btn-primary px-8 py-3 text-lg"
            >
              🚀 Login Now
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="container mx-auto max-w-2xl">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-transparent text-center mb-8">
            🛒 Shopping Cart
          </h1>
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-2xl p-12 text-center border-2 border-amber-200">
            <div className="text-8xl mb-6">🛒</div>
            <h2 className="text-3xl font-bold text-amber-900 mb-4">Your cart is empty</h2>
            <p className="text-amber-700 text-lg mb-8">Discover amazing products and start shopping!</p>
            <button 
              onClick={() => navigate('/')}
              className="btn-primary px-8 py-4 text-lg"
            >
              🛍️ Start Shopping
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-transparent text-center mb-8">
          🛒 Shopping Cart ({items.length} items)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.productId} className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border-2 border-amber-200 shadow-lg">
                <div className="flex items-center gap-6">
                  <img
                    src={`https://via.placeholder.com/120x120/f7f3e9/8b7355?text=Product`}
                    alt="Product"
                    className="w-20 h-20 object-cover rounded-xl"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-amber-900 mb-2">Product #{item.productId}</h3>
                    <p className="text-amber-700 mb-2">Premium quality product</p>
                    <div className="flex items-center gap-4">
                      <span className="text-2xl font-bold gradient-text">${(item.price || 99.99).toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border-2 border-amber-200 rounded-xl">
                      <button
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                        className="px-3 py-1 text-lg font-bold text-amber-600 hover:bg-amber-100 rounded-l-xl"
                      >
                        −
                      </button>
                      <span className="px-4 py-1 text-lg font-bold text-amber-800">{item.quantity}</span>
                      <button
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                        className="px-3 py-1 text-lg font-bold text-amber-600 hover:bg-amber-100 rounded-r-xl"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => handleRemoveItem(item.productId)}
                      className="text-red-500 hover:text-red-700 text-xl font-bold p-2"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 border-2 border-purple-200 shadow-xl sticky top-8">
              <h2 className="text-2xl font-bold text-purple-800 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-lg">
                  <span className="text-purple-700">Subtotal:</span>
                  <span className="font-bold text-purple-800">${calculateTotal()}</span>
                </div>
                <div className="flex justify-between text-lg">
                  <span className="text-purple-700">Shipping:</span>
                  <span className="font-bold text-green-600">FREE</span>
                </div>
                <div className="border-t-2 border-purple-200 pt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span className="text-purple-800">Total:</span>
                    <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-transparent">
                      ${calculateTotal()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 px-6 rounded-2xl font-bold text-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
                >
                  🚀 Proceed to Checkout
                </button>
                <button 
                  onClick={() => navigate('/')}
                  className="w-full btn-secondary py-3 px-6 rounded-2xl font-semibold"
                >
                  ← Continue Shopping
                </button>
                <button 
                  onClick={handleClearCart}
                  className="w-full text-red-500 hover:text-red-700 py-2 font-semibold"
                >
                  🗑️ Clear Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart