import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Minus, Plus, ShoppingCart, CheckCircle } from 'lucide-react'
import { productApi } from '../api/client'
import { useCart } from '../context/CartContext'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await productApi.getProduct(id)
      setProduct(response.data)
    } catch (err) {
      setError('Failed to load product details. Please try again.')
      console.error('Error fetching product:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleQuantityChange = (delta) => {
    setQuantity(prev => {
      const newQuantity = prev + delta
      if (newQuantity < 1) return 1
      if (product && newQuantity > product.stock) return product.stock
      return newQuantity
    })
  }

  const handleAddToCart = () => {
    if (!product || product.stock < quantity) return
    
    addToCart(product, quantity)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)
  }

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />
  if (!product) return <ErrorMessage message="Product not found" />

  return (
    <div>
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to Products
      </button>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">
          {/* Product Image */}
          <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-9xl">📦</div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {product.description}
              </p>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl font-bold text-primary-600">
                  {formatPrice(product.price)}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  product.stock > 0 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </span>
              </div>

              <div className="text-sm text-gray-500 mb-8">
                <p>Added: {new Date(product.created_at).toLocaleDateString()}</p>
                <p>Last updated: {new Date(product.updated_at).toLocaleDateString()}</p>
              </div>
            </div>

            {/* Add to Cart Section */}
            {product.stock > 0 && (
              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-gray-700 font-medium">Quantity:</span>
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-4 py-2 font-medium min-w-[3rem] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= product.stock}
                      className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handleAddToCart}
                    disabled={addedToCart}
                    className={`flex-1 btn-primary py-3 ${
                      addedToCart ? 'bg-green-600 hover:bg-green-600' : ''
                    }`}
                  >
                    {addedToCart ? (
                      <>
                        <CheckCircle className="h-5 w-5 mr-2" />
                        Added to Cart!
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="h-5 w-5 mr-2" />
                        Add to Cart - {formatPrice(product.price * quantity)}
                      </>
                    )}
                  </button>
                  
                  <Link 
                    to="/cart"
                    className="btn-secondary py-3 px-6"
                  >
                    View Cart
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
