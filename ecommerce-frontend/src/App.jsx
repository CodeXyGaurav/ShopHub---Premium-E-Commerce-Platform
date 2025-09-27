import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminDashboard from './pages/AdminDashboard'
import PrivateRoute from './components/PrivateRoute'
import { loadUser } from './redux/authSlice'

function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(loadUser())
  }, [dispatch])

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<PrivateRoute><Cart /></PrivateRoute>} />
          <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
          <Route path="/orders" element={<PrivateRoute><Orders /></PrivateRoute>} />
          <Route path="/admin" element={<PrivateRoute adminOnly><AdminDashboard /></PrivateRoute>} />
        </Routes>
      </main>
      
      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-900 via-orange-900 to-yellow-900 text-amber-100 py-12 mt-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-300 via-pink-300 to-red-300 bg-clip-text text-transparent">🛒 ShopHub</h3>
              <p className="text-amber-300">Your premium destination for quality products at amazing prices.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-amber-300">
                <li><a href="/" className="hover:text-amber-100 transition-colors">Home</a></li>
                <li><a href="/products" className="hover:text-amber-100 transition-colors">Products</a></li>
                <li><a href="/about" className="hover:text-amber-100 transition-colors">About Us</a></li>
                <li><a href="/contact" className="hover:text-amber-100 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-amber-300">
                <li><a href="/help" className="hover:text-amber-100 transition-colors">Help Center</a></li>
                <li><a href="/returns" className="hover:text-amber-100 transition-colors">Returns</a></li>
                <li><a href="/shipping" className="hover:text-amber-100 transition-colors">Shipping Info</a></li>
                <li><a href="/faq" className="hover:text-amber-100 transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect With Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-2xl hover:text-amber-200 transition-colors">📘</a>
                <a href="#" className="text-2xl hover:text-amber-200 transition-colors">🐦</a>
                <a href="#" className="text-2xl hover:text-amber-200 transition-colors">📷</a>
                <a href="#" className="text-2xl hover:text-amber-200 transition-colors">💼</a>
              </div>
            </div>
          </div>
          <div className="border-t border-amber-700 mt-8 pt-8 text-center text-amber-300">
            <p>&copy; 2024 ShopHub E-Commerce. All rights reserved. Made with ❤️</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App