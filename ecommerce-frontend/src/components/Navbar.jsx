import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../redux/authSlice'
import { useState } from 'react'

const Navbar = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const { items } = useSelector((state) => state.cart)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
    setIsMenuOpen(false)
  }

  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0)

  return (
    <nav className="bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 text-amber-900 shadow-2xl sticky top-0 z-50 backdrop-blur-sm border-b-2 border-amber-200">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-transparent hover:scale-105 transform transition-all duration-300 hover:from-purple-700 hover:via-pink-600 hover:to-red-600">
            🛒 ShopHub
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-amber-700 transition-colors duration-300 font-medium flex items-center space-x-1">
              <span>🏠</span>
              <span>Home</span>
            </Link>

            {user ? (
              <>
                <Link to="/cart" className="hover:text-amber-700 relative transition-colors duration-300 font-medium flex items-center space-x-1">
                  <span>🛒</span>
                  <span>Cart</span>
                  {cartItemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-400 to-amber-500 text-white rounded-full text-xs w-6 h-6 flex items-center justify-center animate-pulse shadow-lg">
                      {cartItemCount}
                    </span>
                  )}
                </Link>
                <Link to="/orders" className="hover:text-amber-700 transition-colors duration-300 font-medium flex items-center space-x-1">
                  <span>📦</span>
                  <span>Orders</span>
                </Link>
                {user.role === 'ADMIN' && (
                  <Link to="/admin" className="hover:text-amber-700 transition-colors duration-300 font-medium flex items-center space-x-1">
                    <span>⚙️</span>
                    <span>Admin</span>
                  </Link>
                )}
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 bg-amber-100 bg-opacity-80 rounded-full px-4 py-2 backdrop-blur-sm border border-amber-200">
                    <div className="w-8 h-8 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {user.firstName?.charAt(0)?.toUpperCase()}
                    </div>
                    <span className="text-sm font-medium text-amber-800">
                      {user.firstName}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="bg-gradient-to-r from-orange-400 to-red-400 hover:from-orange-500 hover:to-red-500 px-4 py-2 rounded-full font-medium transform transition-all duration-300 hover:scale-105 shadow-lg text-white"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="hover:text-amber-700 transition-colors duration-300 font-medium flex items-center space-x-1">
                  <span>🔐</span>
                  <span>Login</span>
                </Link>
                <Link
                  to="/register"
                  className="bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 px-4 py-2 rounded-full font-medium transform transition-all duration-300 hover:scale-105 shadow-lg text-white"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden focus:outline-none"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
              <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 animate-fadeIn">
            <div className="flex flex-col space-y-4 bg-amber-50 bg-opacity-95 rounded-xl p-4 backdrop-blur-sm border border-amber-200">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-amber-700 transition-colors duration-300 font-medium">
                🏠 Home
              </Link>
              {user ? (
                <>
                  <Link to="/cart" onClick={() => setIsMenuOpen(false)} className="hover:text-purple-200 relative transition-colors duration-300 font-medium">
                    🛒 Cart {cartItemCount > 0 && `(${cartItemCount})`}
                  </Link>
                  <Link to="/orders" onClick={() => setIsMenuOpen(false)} className="hover:text-purple-200 transition-colors duration-300 font-medium">
                    📦 Orders
                  </Link>
                  {user.role === 'ADMIN' && (
                    <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="hover:text-purple-200 transition-colors duration-300 font-medium">
                      ⚙️ Admin
                    </Link>
                  )}
                  <div className="flex items-center justify-between pt-2 border-t border-white border-opacity-20">
                    <span className="text-sm font-medium">Hello, {user.firstName}</span>
                    <button
                      onClick={handleLogout}
                      className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="hover:text-purple-200 transition-colors duration-300 font-medium">
                    🔐 Login
                  </Link>
                  <Link to="/register" onClick={() => setIsMenuOpen(false)} className="hover:text-purple-200 transition-colors duration-300 font-medium">
                    📝 Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar