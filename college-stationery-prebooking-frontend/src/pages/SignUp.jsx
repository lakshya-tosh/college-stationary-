import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import api from '../api/client'

export default function SignUp(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    // Basic client-side validation before triggering loading
    if(!name || !email || !password){
      setError('Please provide name, email, and password')
      return
    }
    setLoading(true)
    try{
      // Primary assumed endpoint: /auth/signup
      const res = await api.post('/auth/register', { name, email, password })
      const data = res.data || {}
      const token = data.token || data.accessToken || data.authToken
      const user = data.user || data
      if(token){
        localStorage.setItem('token', token)
        if(user) {
          localStorage.setItem('user', JSON.stringify(user))
          window.dispatchEvent(new Event('auth'))
        }
        navigate('/')
      }else{
        // If signup doesn't return token, go to signin page
        navigate('/signin')
      }
    }catch(err){
      console.error('Signup error', err)
      setError(err?.response?.data?.message || err.message || 'Signup failed')
    }finally{
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <form onSubmit={handleSubmit} className="card p-6 space-y-4">
        <h2 className="text-2xl font-bold">Create account</h2>
        {error && <div className="text-sm text-red-600">{error}</div>}
        <input className="input" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
        <input className="input" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button className="btn btn-primary w-full" type="submit" disabled={loading || !name || !email || !password}>{loading? 'Signing up...' : 'Sign up'}</button>
        <p className="text-sm text-gray-600">Already have an account? <Link to="/signin" className="link">Sign in</Link></p>
      </form>
    </section>
  )
}
