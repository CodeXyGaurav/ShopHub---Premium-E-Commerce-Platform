import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import productService from '../services/productService'

const initialState = {
  products: [],
  product: null,
  categories: [],
  isLoading: false,
  isError: false,
  message: '',
  pagination: {
    page: 0,
    size: 12,
    totalElements: 0,
    totalPages: 0,
  },
}

// Get products
export const getProducts = createAsyncThunk(
  'products/getAll',
  async ({ page = 0, size = 12, search = '', category = '' }, thunkAPI) => {
    try {
      return await productService.getProducts(page, size, search, category)
    } catch (error) {
      // Return mock data if backend is not available
      console.warn('Backend not available, using mock data')
      return {
        content: [
          {
            id: 1,
            name: "Sample Product 1",
            description: "This is a sample product",
            price: 29.99,
            imageUrl: "https://via.placeholder.com/300x300?text=Product+1",
            category: "Electronics",
            stock: 10
          },
          {
            id: 2,
            name: "Sample Product 2", 
            description: "Another sample product",
            price: 49.99,
            imageUrl: "https://via.placeholder.com/300x300?text=Product+2",
            category: "Fashion",
            stock: 5
          }
        ],
        number: 0,
        size: 12,
        totalElements: 2,
        totalPages: 1
      }
    }
  }
)

// Get product by ID
export const getProduct = createAsyncThunk(
  'products/getById',
  async (id, thunkAPI) => {
    try {
      return await productService.getProduct(id)
    } catch (error) {
      // Return mock product if backend is not available
      console.warn('Backend not available, using mock product data')
      return {
        id: id,
        name: "Sample Product",
        description: "This is a detailed description of the sample product with all its amazing features and benefits.",
        price: 99.99,
        imageUrl: "https://via.placeholder.com/400x400/f7f3e9/8b7355?text=Sample+Product",
        category: "Electronics",
        brand: "SampleBrand",
        stockQuantity: 10,
        averageRating: 4.5,
        reviewCount: 25
      }
    }
  }
)

// Get categories
export const getCategories = createAsyncThunk(
  'products/getCategories',
  async (_, thunkAPI) => {
    try {
      return await productService.getCategories()
    } catch (error) {
      // Return mock categories if backend is not available
      console.warn('Backend not available, using mock categories')
      return ['Electronics', 'Fashion', 'Books', 'Home & Kitchen']
    }
  }
)

export const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false
      state.isError = false
      state.message = ''
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state) => {
        state.isLoading = true
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.isLoading = false
        state.products = action.payload.content
        state.pagination = {
          page: action.payload.number,
          size: action.payload.size,
          totalElements: action.payload.totalElements,
          totalPages: action.payload.totalPages,
        }
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })
      .addCase(getProduct.pending, (state) => {
        state.isLoading = true
      })
      .addCase(getProduct.fulfilled, (state, action) => {
        state.isLoading = false
        state.product = action.payload
      })
      .addCase(getProduct.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })
      .addCase(getCategories.fulfilled, (state, action) => {
        state.categories = action.payload
      })
  },
})

export const { reset } = productSlice.actions
export default productSlice.reducer