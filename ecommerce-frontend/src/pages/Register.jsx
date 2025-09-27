import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { register } from '../redux/authSlice'

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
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
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    
    try {
      const result = await dispatch(register(formData))
      if (register.fulfilled.match(result)) {
        setSuccess('Account created successfully! Please login.')
        setTimeout(() => navigate('/login'), 2000)
      } else {
        setError(result.payload || 'Registration failed')
      }
    } catch (err) {
      setError('Registration failed. Please try again.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-2xl p-10 border-2 border-amber-200">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">📝</div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-transparent mb-2">Join ShopHub</h2>
          <p className="text-amber-700">Create your account and start shopping</p>
        </div>
        
        {/* Success Message */}
        {success && (
          <div className="bg-green-100 border-2 border-green-300 rounded-2xl p-4 mb-6">
            <p className="text-green-700 font-semibold">✅ {success}</p>
          </div>
        )}
        
        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border-2 border-red-300 rounded-2xl p-4 mb-6">
            <p className="text-red-700 font-semibold">❌ {error}</p>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-amber-800 font-semibold mb-2">First Name</label>
              <input
                type="text"
                name="firstName"
                placeholder="John"
                value={formData.firstName}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>
            <div>
              <label className="block text-amber-800 font-semibold mb-2">Last Name</label>
              <input
                type="text"
                name="lastName"
                placeholder="Doe"
                value={formData.lastName}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-amber-800 font-semibold mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="john.doe@example.com"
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
              placeholder="Create a strong password"
              value={formData.password}
              onChange={handleChange}
              className="form-input"
              required
              minLength="6"
            />
            <p className="text-xs text-amber-600 mt-1">Password must be at least 6 characters long</p>
          </div>
          <button 
            type="submit" 
            disabled={isLoading}
            className="btn-primary w-full py-4 text-lg font-bold rounded-2xl disabled:opacity-50"
          >
            {isLoading ? '⏳ Creating Account...' : '🎉 Create Account'}
          </button>
        </form>
        
        <div className="text-center mt-8">
          <p className="text-amber-800">
            Already have an account? 
            <Link to="/login" className="text-amber-600 hover:text-amber-500 font-bold ml-1 hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register