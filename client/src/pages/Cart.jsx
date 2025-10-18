import React from 'react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'

export default function Cart() {
  const { cart, removeFromCart, updateQty, total } = useCart()

  if (!cart.length) return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      <p>Your cart is empty. <Link className="text-green-600" to="/">Shop now</Link></p>
    </div>
  )

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      <div className="space-y-4">
        {cart.map(item => (
          <div key={item._id} className="bg-white p-4 rounded shadow flex items-center gap-4">
            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-sm text-gray-500">₹{item.price}</p>
            </div>
            <input type="number" min="1" value={item.quantity} onChange={e => updateQty(item._id, Number(e.target.value))} className="w-16 border rounded p-1" />
            <button onClick={() => removeFromCart(item._id)} className="text-red-600">Remove</button>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between">
        <span className="text-xl font-bold">Total: ₹{total}</span>
        <Link to="/checkout" className="bg-green-600 text-white px-4 py-2 rounded">Checkout</Link>
      </div>
    </div>
  )
}
