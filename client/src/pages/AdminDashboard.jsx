import React, { useEffect, useMemo, useState } from 'react'
import api, { setAuthToken } from '../api'
import { useNavigate } from 'react-router-dom'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [tokenChecked, setTokenChecked] = useState(false)
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [form, setForm] = useState({ name: '', category: '', price: '', image: '', stock: '' })
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    if (!token) return navigate('/admin')
    setAuthToken(token)
    setTokenChecked(true)
  }, [navigate])

  useEffect(() => {
    if (!tokenChecked) return
    refresh()
  }, [tokenChecked])

  const refresh = async () => {
    try {
      const [pRes, oRes] = await Promise.all([
        api.get('/admin/products'),
        api.get('/admin/orders'),
      ])
      setProducts(pRes.data)
      setOrders(oRes.data)
    } catch (e) {
      console.error(e)
      if (e.response?.status === 401) navigate('/admin')
    }
  }

  const submitProduct = async (e) => {
    e.preventDefault()
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock) }
    try {
      if (editingId) {
        await api.put(`/admin/products/${editingId}`, payload)
      } else {
        await api.post('/admin/products', payload)
      }
      setForm({ name: '', category: '', price: '', image: '', stock: '' })
      setEditingId(null)
      refresh()
    } catch (e) { console.error(e) }
  }

  const edit = (p) => {
    setEditingId(p._id)
    setForm({ name: p.name, category: p.category, price: String(p.price), image: p.image, stock: String(p.stock) })
  }

  const del = async (id) => { await api.delete(`/admin/products/${id}`); refresh() }

  const orderRows = useMemo(() => orders.map(o => ({
    id: o._id,
    name: o.name,
    phone: o.phone,
    total: o.totalPrice,
    items: o.cartItems.reduce((s, i) => s + i.quantity, 0),
    date: new Date(o.createdAt || o.date).toLocaleString(),
  })), [orders])

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button onClick={() => { localStorage.removeItem('adminToken'); navigate('/admin') }} className="text-red-600">Logout</button>
      </div>

      <section className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-2">Products</h2>
        <form onSubmit={submitProduct} className="grid grid-cols-2 md:grid-cols-6 gap-2 mb-4">
          <input className="border rounded p-2" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input className="border rounded p-2" placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} required />
          <input className="border rounded p-2" placeholder="Price" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
          <input className="border rounded p-2" placeholder="Image URL" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} required />
          <input className="border rounded p-2" placeholder="Stock" type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
          <button className="bg-green-600 text-white px-4 py-2 rounded">{editingId ? 'Update' : 'Add'}</button>
        </form>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {products.map(p => (
            <div key={p._id} className="border rounded p-3 flex gap-3 items-center">
              <img src={p.image} alt={p.name} className="w-16 h-16 object-cover rounded" />
              <div className="flex-1">
                <div className="font-semibold">{p.name}</div>
                <div className="text-sm text-gray-500">₹{p.price} • {p.category} • Stock: {p.stock}</div>
              </div>
              <button onClick={() => edit(p)} className="text-blue-600">Edit</button>
              <button onClick={() => del(p._id)} className="text-red-600">Delete</button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white p-4 rounded shadow overflow-x-auto">
        <h2 className="font-semibold mb-2">Orders</h2>
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b">
              <th className="p-2">Name</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Items</th>
              <th className="p-2">Total</th>
              <th className="p-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {orderRows.map(r => (
              <tr key={r.id} className="border-b">
                <td className="p-2">{r.name}</td>
                <td className="p-2">{r.phone}</td>
                <td className="p-2">{r.items}</td>
                <td className="p-2">₹{r.total}</td>
                <td className="p-2">{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}
