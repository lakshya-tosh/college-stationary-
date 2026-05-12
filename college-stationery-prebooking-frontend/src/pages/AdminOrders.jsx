import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/client.js'

export default function AdminOrders(){
  const [orders,setOrders] = useState([])
  const [loading,setLoading] = useState(false)
  const [error,setError] = useState('')
  const navigate = useNavigate()
  const apiBase = (api.defaults.baseURL || '').replace(/\/api$/, '')

  const isAuthorized = useMemo(()=>{
    try{
      const user = JSON.parse(localStorage.getItem('user')||'null')
      return user && (user.role==='admin' || user.role==='staff')
    }catch(_e){ return false }
  },[])

  useEffect(()=>{
    if(!isAuthorized){
      navigate('/signin')
      return
    }
    setLoading(true)
    api.get('/admin/bookings')
      .then(res=>{
        setOrders(res?.data?.data || [])
      })
      .catch(err=>{
        console.error(err)
        setError(err?.response?.data?.message || err.message || 'Failed to load orders')
      })
      .finally(()=>setLoading(false))
  },[isAuthorized, navigate])

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">All Orders</h2>
        {loading && <span className="badge">Loading...</span>}
      </div>
      {error && <div className="mt-3 text-sm text-red-600">{error}</div>}

      <div className="mt-6 space-y-4">
        {orders.map(o=>(
          <div key={o._id} className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Booking #{o._id.slice(-6)}</p>
                <p className="text-sm text-gray-600">By: {o.user?.name} ({o.user?.email})</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="badge">{o.status}</span>
                <span className="badge">{o.paymentStatus}</span>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-1">Pickup: {new Date(o.pickupDate).toLocaleString()}</p>
            <ul className="mt-2 text-sm text-gray-800 space-y-1">
              {o.orderItems?.map(i=>(<li key={`${i.service?._id||''}-${i._id}`} className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <p>{i.service?.name || i.customName || 'Item'} × {i.quantity}</p>
                  {i.files?.length>0 && (
                    <div className="flex flex-wrap gap-2 text-xs text-blue-600 mt-1">
                      {i.files.map((file, idx)=>(
                        <a key={idx} className="link" href={`${apiBase}${file.path}`} target="_blank" rel="noopener noreferrer">
                          {file.originalName || file.filename}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
                <span>₹{(i.price||0)*i.quantity}</span>
              </li>))}
            </ul>
          </div>
        ))}
        {(!loading && !error && orders.length===0) && <p className="text-gray-600">No orders found.</p>}
      </div>
    </section>
  )
}


