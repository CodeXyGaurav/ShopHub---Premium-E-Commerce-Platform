import api from './api'

const getProducts = async (page = 0, size = 12, search = '', category = '') => {
  const params = new URLSearchParams({
    page: page.toString(),
    size: size.toString(),
  })
  
  if (search) params.append('search', search)
  if (category) params.append('category', category)
  
  const response = await api.get(`/products?${params}`)
  return response.data
}

const getProduct = async (id) => {
  const response = await api.get(`/products/${id}`)
  return response.data
}

const getCategories = async () => {
  const response = await api.get('/products/categories')
  return response.data
}

const createProduct = async (productData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
  const response = await api.post('/admin/products', productData, config)
  return response.data
}

const updateProduct = async (id, productData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
  const response = await api.put(`/admin/products/${id}`, productData, config)
  return response.data
}

const deleteProduct = async (id, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
  await api.delete(`/admin/products/${id}`, config)
}

const productService = {
  getProducts,
  getProduct,
  getCategories,
  createProduct,
  updateProduct,
  deleteProduct,
}

export default productService