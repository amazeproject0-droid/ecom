import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { cart } = useCart()
  const navigate = useNavigate()
  const count = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <nav className="bg-white border-b">
      <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
        <button onClick={() => navigate('/')} className="text-2xl font-bold text-green-600">Grocer</button>
        <div className="flex items-center gap-4">
          <Link to="/" className="hover:text-green-600">Home</Link>
          <Link to="/admin" className="hover:text-green-600">Admin</Link>
          <Link to="/cart" className="relative">
            <span>Cart</span>
            {count > 0 && (
              <span className="absolute -top-2 -right-3 bg-green-600 text-white text-xs rounded-full px-2 py-0.5">{count}</span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  )
}
