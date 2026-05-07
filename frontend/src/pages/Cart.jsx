import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, AlertCircle } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { orderApi } from '../api/client'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'

function Cart() {
  const navigate = useNavigate()
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart()
  const [isPlacingOrder, setIsPlacingOrder] = useState(false)
  const [error, setError] = useState(null)

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)
  }

  const handlePlaceOrder = async () => {
    if (items.length === 0) return

    setIsPlacingOrder(true)
    setError(null)

    try {
      const orderData = {
        items: items.map(item => ({
          product_id: item.id,
          quantity: item.quantity,
        })),
      }

      const response = await orderApi.createOrder(orderData)
      clearCart()
      navigate(`/order-success/${response.data.id}`)
    } catch (err) {
      const errorMessage = err.response?.data?.items?.[0] || 
                          err.response?.data?.detail || 
                          'Failed to place order. Please try again.'
      setError(errorMessage)
      setIsPlacingOrder(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-600 mb-6">Looks like you haven't added any products yet.</p>
        <Link to="/" className="btn-primary">
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <ErrorMessage message={error} onDismiss={() => setError(null)} />

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div 
              key={item.id} 
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex gap-4"
            >
              <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-3xl">📦</span>
              </div>
              
              <div className="flex-1">
                <Link 
                  to={`/products/${item.id}`}
                  className="font-semibold text-gray-900 hover:text-primary-600 transition-colors"
                >
                  {item.name}
                </Link>
                <p className="text-sm text-gray-500 mt-1 line-clamp-1">
                  {item.description}
                </p>
                <p className="text-primary-600 font-medium mt-2">
                  {formatPrice(item.price)}
                </p>
              </div>

              <div className="flex flex-col items-end justify-between">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-1"
                  title="Remove item"
                >
                  <Trash2 className="h-5 w-5" />
                </button>

                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-2 hover:bg-gray-100"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-3 py-2 font-medium min-w-[3rem] text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-2 hover:bg-gray-100"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="flex justify-between pt-4">
            <button
              onClick={clearCart}
              className="text-red-600 hover:text-red-700 font-medium"
            >
              Clear Cart
            </button>
            <Link to="/" className="text-primary-600 hover:text-primary-700 font-medium">
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Items ({items.reduce((sum, item) => sum + item.quantity, 0)})</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 mb-6">
              <div className="flex justify-between text-xl font-bold text-gray-900">
                <span>Total</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={isPlacingOrder}
              className="w-full btn-primary py-3 text-lg"
            >
              {isPlacingOrder ? (
                <Loading message="Placing Order..." />
              ) : (
                <>
                  Place Order
                  <ArrowRight className="h-5 w-5 ml-2" />
                </>
              )}
            </button>

            <div className="mt-4 flex items-start gap-2 text-sm text-gray-500">
              <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
              <p>
                By placing this order, you agree to our terms. 
                Stock will be reserved upon order completion.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
