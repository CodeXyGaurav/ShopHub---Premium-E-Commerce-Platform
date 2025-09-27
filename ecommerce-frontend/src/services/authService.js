import api from './api'

const login = async (userData) => {
  const response = await api.post('/auth/login', userData)
  if (response.data.token) {
    localStorage.setItem('token', response.data.token)
    localStorage.setItem('user', JSON.stringify(response.data.user))
  }
  return response.data
}

const register = async (userData) => {
  const response = await api.post('/auth/register', userData)
  return response.data
}

const authService = {
  login,
  register,
}

export default authService