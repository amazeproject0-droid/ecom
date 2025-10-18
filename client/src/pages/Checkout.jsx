import React, { useState } from 'react'
import api from '../api'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

export default function Checkout() {
  const { cart, clearCart, total } = useCart()
  const [form, setForm] = useState({ name: '', phone: '', address: '' })
  const navigate = useNavigate()

  const placeOrder = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        ...form,
        cartItems: cart.map(i => ({
          productId: i._id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          image: i.image,
        })),
        totalPrice: total,
      }
      const res = await api.post('/orders', payload)
      if (res.status === 201) {
        toast.success('Order placed successfully!')
        clearCart()
        navigate('/')
      }
    } catch (e) {
      toast.error('Failed to place order')
    }
  }

  if (!cart.length) return <p>Add items to cart first.</p>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <form onSubmit={placeOrder} className="space-y-4 max-w-md">
        <input className="w-full border rounded p-2" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input className="w-full border rounded p-2" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
        <textarea className="w-full border rounded p-2" placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} required />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Place Order (₹{total})</button>
      </form>
    </div>
  )
}
