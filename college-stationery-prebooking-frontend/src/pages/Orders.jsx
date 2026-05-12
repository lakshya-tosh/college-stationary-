import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import api from '../api/client.js'

export default function Orders(){
  const [orders,setOrders] = useState([])
  const loc = useLocation()
  const just = loc.state?.justPlaced
  const apiBase = (api.defaults.baseURL || '').replace(/\/api$/, '')

  useEffect(()=>{
    api.get('/bookings/my-bookings')
      .then(res=>{
        const data = res?.data?.data || []
        setOrders(data)
      })
      .catch(console.error)
  },[])

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">My Orders</h2>
        {just && <span className="badge">Just placed</span>}
      </div>

      <div className="mt-6 space-y-4">
        {orders.map(o=>(
          <div key={o._id} className="card p-4">
            <div className="flex items-center justify-between">
              <p className="font-medium">Booking #{o._id.slice(-6)}</p>
              <span className="badge">{o.status}</span>
            </div>
            <p className="text-sm text-gray-600 mt-1">Pickup: {new Date(o.pickupDate).toLocaleString()}</p>
            <p className="text-sm text-gray-600">Total: ₹{o.totalAmount}</p>
            <ul className="mt-2 text-sm text-gray-800 space-y-1">
              {o.orderItems?.map(i=>(<li key={`${i.service?._id||''}-${i._id}`} className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span>{i.service?.name || i.customName || 'Item'} × {i.quantity}</span>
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
        {orders.length===0 && <p className="text-gray-600">No orders yet.</p>}
      </div>
    </section>
  )
}
