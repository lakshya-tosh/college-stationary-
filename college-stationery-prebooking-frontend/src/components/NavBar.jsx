import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import useCart from '../store/cart.js'

export default function NavBar(){
  const navigate = useNavigate()
  const items = useCart(s=>s.items)
  const count = items.reduce((a,i)=>a+i.qty,0)
  const [user,setUser] = useState(()=>{
    try{ return JSON.parse(localStorage.getItem('user')||'null') }catch(_e){ return null }
  })
  const isAdmin = !!user && (user.role==='admin' || user.role==='staff')

  useEffect(()=>{
    const sync = ()=>{
      try{ setUser(JSON.parse(localStorage.getItem('user')||'null')) }catch(_e){ setUser(null) }
    }
    window.addEventListener('storage', sync)
    window.addEventListener('auth', sync)
    return ()=>{
      window.removeEventListener('storage', sync)
      window.removeEventListener('auth', sync)
    }
  },[])

  const logout = ()=>{
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.dispatchEvent(new Event('auth'))
    navigate('/signin')
  }
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="h-8 w-8 grid place-items-center rounded-xl bg-blue-600 text-white font-bold">
  SP
</span>

          <span className="font-semibold">Somaiya Pay</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/catalog" className="text-sm hover:text-blue-600">Catalog</NavLink>
          <NavLink to="/print" className="text-sm hover:text-blue-600">Print & Copy</NavLink>
          <NavLink to="/orders" className="text-sm hover:text-blue-600">My Orders</NavLink>
          {isAdmin && <NavLink to="/admin/orders" className="text-sm hover:text-blue-600">Admin</NavLink>}
        </nav>
        <div className="flex items-center gap-3">
          {!user ? (
            <Link to="/signin" className="hidden md:inline link">Sign in</Link>
          ) : (
            <div className="hidden md:flex items-center gap-3">
              <span className="text-sm text-gray-700">Hi, {user.name||'User'}</span>
              <button className="btn btn-secondary" onClick={logout}>Logout</button>
            </div>
          )}
          <Link to="/cart" className="relative btn btn-secondary">
            <span>Cart</span>
            {count>0 && <span className="absolute -top-2 -right-2 badge">{count}</span>}
          </Link>
        </div>
      </div>
    </header>
  )
}
