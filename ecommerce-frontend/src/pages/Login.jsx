import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../redux/authSlice'

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isLoading, isError, message } = useSelector((state) => state.auth)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    try {
      const result = await dispatch(login(formData))
      if (login.fulfilled.match(result)) {
        navigate('/')
      } else {
        setError(result.payload || 'Login failed')
      }
    } catch (err) {
      setError('Login failed. Please try again.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-2xl p-10 border-2 border-amber-200">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🔐</div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-transparent mb-2">Welcome Back</h2>
          <p className="text-amber-700">Sign in to your ShopHub account</p>
        </div>
        
        {/* Demo Credentials */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-300 rounded-2xl p-4 mb-6">
          <h3 className="font-bold text-purple-800 mb-2">🎯 Demo Credentials:</h3>
          <div className="text-sm text-purple-700 space-y-1">
            <div><strong>Admin:</strong> admin@ecommerce.com / admin123</div>
            <div><strong>User:</strong> user@test.com / password123</div>
          </div>
        </div>
        
        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border-2 border-red-300 rounded-2xl p-4 mb-6">
            <p className="text-red-700 font-semibold">❌ {error}</p>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-amber-800 font-semibold mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          <div>
            <label className="block text-amber-800 font-semibold mb-2">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          <button 
            type="submit" 
            disabled={isLoading}
            className="btn-primary w-full py-4 text-lg font-bold rounded-2xl disabled:opacity-50"
          >
            {isLoading ? '⏳ Signing In...' : '🚀 Sign In'}
          </button>
        </form>
        
        <div className="text-center mt-8">
          <p className="text-amber-800">
            Don't have an account? 
            <Link to="/register" className="text-amber-600 hover:text-amber-500 font-bold ml-1 hover:underline">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login