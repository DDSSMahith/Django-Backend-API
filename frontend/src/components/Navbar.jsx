import { Link } from 'react-router-dom'
import { ShoppingCart, Package, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { totalItems } = useCart()

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <ShoppingBag className="h-8 w-8 text-primary-600" />
              <span className="text-xl font-bold text-gray-900">TechStore</span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-6">
            <Link 
              to="/orders" 
              className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <Package className="h-5 w-5" />
              <span className="hidden sm:inline">Orders</span>
            </Link>
            
            <Link 
              to="/cart" 
              className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors relative"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
