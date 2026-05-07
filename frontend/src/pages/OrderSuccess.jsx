import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CheckCircle, Package, ShoppingBag, ArrowLeft } from 'lucide-react'
import { orderApi } from '../api/client'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'

function OrderSuccess() {
  const { orderId } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchOrder()
  }, [orderId])

  const fetchOrder = async () => {
    try {
      const response = await orderApi.getOrder(orderId)
      setOrder(response.data)
    } catch (err) {
      setError('Failed to load order details.')
    } finally {
      setLoading(false)
    }
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)
  }

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    }
    return styles[status] || styles.pending
  }

  if (loading) return <Loading message="Loading order details..." />
  if (error) return <ErrorMessage message={error} />
  if (!order) return <ErrorMessage message="Order not found" />

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Order Placed Successfully!
        </h1>
        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your order has been confirmed.
        </p>
        
        <div className="bg-gray-50 rounded-lg p-4 mb-6 inline-block">
          <p className="text-sm text-gray-600">Order Number</p>
          <p className="text-2xl font-bold text-gray-900">#{order.id}</p>
        </div>

        <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${getStatusBadge(order.status)}`}>
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mt-6 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-lg font-semibold text-gray-900">Order Details</h2>
        </div>
        
        <div className="divide-y divide-gray-200">
          {order.items.map(item => (
            <div key={item.id} className="px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <span className="text-xl">📦</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{item.product_name}</p>
                  <p className="text-sm text-gray-500">
                    {item.quantity} x {formatPrice(item.price_at_time)}
                  </p>
                </div>
              </div>
              <p className="font-semibold text-gray-900">
                {formatPrice(item.subtotal)}
              </p>
            </div>
          ))}
        </div>
        
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Order Date</span>
            <span className="text-gray-900">
              {new Date(order.created_at).toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-200">
            <span className="text-lg font-bold text-gray-900">Total</span>
            <span className="text-xl font-bold text-primary-600">
              {formatPrice(order.total_price)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4 mt-8">
        <Link to="/" className="btn-secondary">
          <ShoppingBag className="h-5 w-5 mr-2" />
          Continue Shopping
        </Link>
        <Link to="/orders" className="btn-primary">
          <Package className="h-5 w-5 mr-2" />
          View All Orders
        </Link>
      </div>
    </div>
  )
}

export default OrderSuccess
