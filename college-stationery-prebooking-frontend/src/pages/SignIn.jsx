import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import api from '../api/client'

export default function SignIn(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try{
      // Primary assumed endpoint: /auth/signin
      const res = await api.post('/auth/login', { email, password })
      const data = res.data || {}
      // Accept common token shapes
      const token = data.token || data.accessToken || data.authToken
      const user = data.user || data
      if(token){
        localStorage.setItem('token', token)
      }
      if(user){
        localStorage.setItem('user', JSON.stringify(user))
        // notify app about auth change
        window.dispatchEvent(new Event('auth'))
      }
      // Navigate to home or previous page
      navigate('/')
    }catch(err){
      console.error('Signin error', err)
      setError(err?.response?.data?.message || err.message || 'Signin failed')
    }finally{
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <form onSubmit={handleSubmit} className="card p-6 space-y-4">
        <h2 className="text-2xl font-bold">Sign in</h2>
        {error && <div className="text-sm text-red-600">{error}</div>}
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn btn-primary w-full" type="submit" disabled={loading}>{loading? 'Signing in...' : 'Sign in'}</button>
        <p className="text-sm text-gray-600">No account? <Link to="/signup" className="link">Sign up</Link></p>
      </form>
    </section>
  )
}
