import api from './api'

const getCartItems = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
  const response = await api.get('/cart', config)
  return response.data
}

const addToCart = async (itemData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
  const response = await api.post('/cart', itemData, config)
  return response.data
}

const updateCartItem = async (cartItemId, quantity, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
  const response = await api.put(`/cart/${cartItemId}?quantity=${quantity}`, {}, config)
  return response.data
}

const removeFromCart = async (cartItemId, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
  await api.delete(`/cart/${cartItemId}`, config)
}

const clearCart = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
  await api.delete('/cart', config)
}

const cartService = {
  getCartItems,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
}

export default cartService