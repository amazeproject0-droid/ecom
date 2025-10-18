import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api, { setAuthToken } from '../api'

export default function AdminLogin() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    if (token) {
      setAuthToken(token)
      navigate('/admin/dashboard')
    }
  }, [navigate])

  const submit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await api.post('/admin/login', { username, password })
      localStorage.setItem('adminToken', data.token)
      setAuthToken(data.token)
      navigate('/admin/dashboard')
    } catch (e) {
      alert('Invalid credentials')
    }
  }

  return (
    <div className="max-w-sm mx-auto">
      <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
      <form onSubmit={submit} className="space-y-4">
        <input className="w-full border rounded p-2" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required />
        <input className="w-full border rounded p-2" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button className="bg-green-600 text-white px-4 py-2 rounded">Login</button>
      </form>
    </div>
  )
}
