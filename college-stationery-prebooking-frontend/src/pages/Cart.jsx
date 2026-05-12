import { Link } from 'react-router-dom'
import useCart from '../store/cart.js'

export default function Cart(){
  const {items, remove, updateQty, setPickup} = useCart()
  const subtotal = items.reduce((a,i)=>a + (i.price||0)*i.qty, 0)

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="text-2xl font-bold">Your Cart</h2>

      <div className="grid md:grid-cols-3 gap-8 mt-6">
        <div className="md:col-span-2 card p-4">
          {items.length===0 ? (
            <p className="text-gray-600">Your cart is empty. <Link to="/catalog" className="link">Browse items</Link></p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {items.map((i)=> (
                <li key={i.id} className="py-4 flex items-start gap-4">
                  <div className="flex-1">
                    <p className="font-medium">{i.name}</p>
                    {i.type==='print' && <p className="text-xs text-gray-600">Print options: {i.options.copies} x {i.options.pages} pages, {i.options.color}, {i.options.sides}, {i.options.paper}{i.options.binding?', binding':''}</p>}
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="number" min={1} value={i.qty} onChange={e=>updateQty(i.id, +e.target.value)} className="input w-20"/>
                    <span className="w-20 text-right font-semibold">₹{(i.price||0)*i.qty}</span>
                    <button className="text-sm text-red-600" onClick={()=>remove(i.id)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="card p-4 space-y-4">
          <div>
            <p className="text-sm text-gray-600">Subtotal</p>
            <p className="text-2xl font-bold">₹{subtotal}</p>
          </div>
          <div className="space-y-2">
            <label className="label">Pickup slot (local time)</label>
            <input className="input" type="datetime-local" onChange={e=>setPickup(e.target.value)}/>
            <label className="label">Notes for store (optional)</label>
            <textarea className="input" rows="3" placeholder="e.g., Please use 100 GSM for the report cover"></textarea>
          </div>
          <Link to="/checkout" className="btn btn-primary w-full text-center">Proceed to checkout</Link>
        </div>
      </div>
    </section>
  )
}
