import React from 'react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col">
      <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded" />
      <h3 className="mt-2 font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-500">{product.category}</p>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-lg font-bold">₹{product.price}</span>
        <button
          onClick={() => addToCart(product)}
          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
        >
          Add
        </button>
      </div>
    </div>
  )
}
