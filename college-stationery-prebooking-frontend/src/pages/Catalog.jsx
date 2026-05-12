import { useMemo, useState } from 'react'
import { products } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Catalog(){
  const [q,setQ] = useState('')
  const [cat,setCat] = useState('All')
  const cats = useMemo(()=>['All',...new Set(products.map(p=>p.category))],[])
  const filtered = products.filter(p => (cat==='All' || p.category===cat) && p.name.toLowerCase().includes(q.toLowerCase()))

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Catalog</h2>
          <p className="text-gray-600 text-sm mt-1">Everyday stationery & service add-ons</p>
        </div>
        <div className="flex gap-2">
          <input className="input" placeholder="Search items..." value={q} onChange={e=>setQ(e.target.value)}/>
          <select className="input" value={cat} onChange={e=>setCat(e.target.value)}>
            {cats.map(c=><option key={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
        {filtered.map(p=>(<ProductCard key={p.id} product={p}/>))}
      </div>
    </section>
  )
}
