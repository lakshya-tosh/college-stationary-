import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useCart from '../store/cart.js'
import api from '../api/client.js'

export default function Checkout(){
  const navigate = useNavigate()
  const {items, pickupAt, clear} = useCart()
  const [payMethod,setPayMethod] = useState('counter')
  const [loading,setLoading] = useState(false)
  const [error,setError] = useState('')

  const total = items.reduce((a,i)=>a + (i.price||0)*i.qty, 0)
  const hasUploads = useMemo(()=> items.every(i=>!i.files || i.files.length>0), [items])

  const placeOrder = async ()=>{
    setLoading(true)
    setError('')
    try{
      if(items.length===0){
        setError('Your cart is empty.')
        setLoading(false)
        return
      }
      if(!hasUploads){
        setError('One or more items are missing uploaded files. Please re-upload before checkout.')
        setLoading(false)
        return
      }

      const payload = {
        orderItems: items.map(item=>{
          const itemTotal = item.price || 0
          const quantity = item.qty || 1
          const unit = quantity ? itemTotal / quantity : itemTotal
          return {
            customName: item.name,
            customOptions: item.options,
            quantity,
            price: unit,
            files: item.files,
            specifications: {
              ...item.options,
              ...item.meta
            }
          }
        }),
        pickupDate: pickupAt || new Date().toISOString(),
        paymentMethod: payMethod === 'counter' ? 'pay_on_pickup' : 'online'
      }

      const res = await api.post('/bookings', payload)
      if(!res?.data?.success){
        throw new Error(res?.data?.message || 'Booking failed')
      }
      clear()
      const bookingId = res?.data?.data?._id
      navigate('/orders', { state: { justPlaced: true, orderId: bookingId }})
    }catch(err){
      console.error(err)
      setError(err?.response?.data?.message || err.message || 'Failed to place order. Please try again.')
    }finally{
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="text-2xl font-bold">Checkout</h2>

      <div className="grid md:grid-cols-3 gap-8 mt-6">
        <div className="md:col-span-2 card p-4 space-y-3">
          <p className="font-medium">Order summary</p>
          <ul className="text-sm text-gray-700 space-y-2">
            {items.map(i=>(<li key={i.id} className="flex items-center justify-between">
              <span>{i.name} × {i.qty}</span>
              <span>₹{(i.price||0)*i.qty}</span>
            </li>))}
          </ul>
          <div className="pt-4 border-t flex items-center justify-between">
            <span className="font-semibold">Total</span>
            <span className="text-xl font-bold text-blue-600">₹{total}</span>
          </div>
          {error && <div className="text-sm text-red-600">{error}</div>}
        </div>
        <div className="card p-4 space-y-3">
          <div>
            <label className="label">Pickup time</label>
            <p className="text-sm text-gray-600">
              {pickupAt ? new Date(pickupAt).toLocaleString() : 'Instant pickup (ready as soon as you arrive)'}
            </p>
          </div>
          <div>
            <label className="label">Payment method</label>
            <select className="input" value={payMethod} onChange={e=>setPayMethod(e.target.value)}>
              <option value="counter">Pay at counter</option>
              <option value="online">Online (placeholder)</option>
            </select>
          </div>
          <button className="btn btn-primary w-full" disabled={loading} onClick={placeOrder}>
            {loading? 'Placing order...' : 'Place order'}
          </button>
          <Link to="/cart" className="text-sm link block text-center">Back to cart</Link>
        </div>
      </div>
    </section>
  )
}
