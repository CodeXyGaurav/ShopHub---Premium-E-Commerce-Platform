import api from './api'

const createOrder = async (orderData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
  const response = await api.post('/orders', orderData, config)
  return response.data
}

const getUserOrders = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
  const response = await api.get('/orders', config)
  return response.data
}

const getOrderById = async (orderId, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
  const response = await api.get(`/orders/${orderId}`, config)
  return response.data
}

const getAllOrders = async (page = 0, size = 10, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
  const response = await api.get(`/admin/orders?page=${page}&size=${size}`, config)
  return response.data
}

const updateOrderStatus = async (orderId, status, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
  const response = await api.put(`/admin/orders/${orderId}/status?status=${status}`, {}, config)
  return response.data
}

const orderService = {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
}

export default orderService