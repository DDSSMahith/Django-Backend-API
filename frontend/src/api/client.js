import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const productApi = {
  getProducts: (params = {}) => apiClient.get('/api/products/', { params }),
  getProduct: (id) => apiClient.get(`/api/products/${id}/`),
  createProduct: (data) => apiClient.post('/api/products/', data),
}

export const orderApi = {
  getOrders: (params = {}) => apiClient.get('/api/orders/', { params }),
  getOrder: (id) => apiClient.get(`/api/orders/${id}/`),
  createOrder: (data) => apiClient.post('/api/orders/', data),
}

export default apiClient
