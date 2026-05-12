import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FileDropzone from '../components/FileDropzone.jsx'
import useCart from '../store/cart.js'
import api from '../api/client.js'

const PAPER_SIZES = ['A4','A3']
const COLOR = ['Black & White','Color']
const SIDES = ['Single-sided','Double-sided']

export default function PrintUpload(){
  const add = useCart(s=>s.add)
  const navigate = useNavigate()
  const [files,setFiles] = useState([])
  const [options,setOptions] = useState({paper:'A4', color:'Black & White', sides:'Single-sided', copies:1, pages:1, binding:false})
  const [uploading,setUploading] = useState(false)
  const [error,setError] = useState('')

  // simple price calculation
  const unitPrice = useMemo(()=>{
    let p = options.color==='Color' ? 8 : 2; // ₹ per page
    if(options.paper==='A3') p+=1
    if(options.sides==='Double-sided') p*=0.9 // small discount
    return Math.max(1, Math.round(p))
  },[options])

  const total = unitPrice * options.pages * options.copies + (options.binding?60:0)

  const handleAdd = async ()=>{
    if(files.length===0){
      alert('Please add at least one file.')
      return
    }
    const token = localStorage.getItem('token')
    if(!token){
      alert('Please sign in to upload and add to cart.')
      navigate('/signin')
      return
    }
    setError('')
    setUploading(true)
    try{
      const formData = new FormData()
      files.forEach(file=>formData.append('files', file))
      const res = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      const uploadedFiles = res?.data?.files || []
      add({
        type:'print',
        id:'print-'+Date.now(),
        name:`Print job (${files.length} file${files.length>1?'s':''})`,
        options,
        files: uploadedFiles,
        price: total,
        unitPrice,
        meta: {
          copies: options.copies,
          pages: options.pages
        }
      },1)
      setFiles([])
      alert('Print job added to cart.')
    }catch(err){
      console.error(err)
      setError(err?.response?.data?.message || err.message || 'Failed to upload files')
    }finally{
      setUploading(false)
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="text-2xl font-bold">Print & Photocopy</h2>
      <p className="text-sm text-gray-600 mt-1">Upload files and configure options. Final prices may adjust after file verification.</p>

      <div className="grid md:grid-cols-5 gap-8 mt-8">
        <div className="md:col-span-3 space-y-6">
          <FileDropzone onFiles={(f)=>setFiles(prev=>[...prev, ...f])}/>
          {error && <div className="text-sm text-red-600">{error}</div>}
          {files.length>0 && (
            <div className="card p-4">
              <p className="font-medium">Files</p>
              <ul className="mt-2 text-sm text-gray-700 space-y-1 max-h-60 overflow-auto">
                {files.map((f,i)=>(<li key={i} className="flex items-center justify-between">
                  <span>{f.name}</span>
                  <span className="text-gray-500">{(f.size/1024/1024).toFixed(2)} MB</span>
                </li>))}
              </ul>
            </div>
          )}
        </div>
        <div className="md:col-span-2 space-y-4">
          <div className="card p-4 space-y-3">
            <div>
              <label className="label">Paper size</label>
              <select className="input" value={options.paper} onChange={e=>setOptions(o=>({...o, paper:e.target.value}))}>
                {PAPER_SIZES.map(p=><option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Color</label>
              <select className="input" value={options.color} onChange={e=>setOptions(o=>({...o, color:e.target.value}))}>
                {COLOR.map(p=><option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Sides</label>
              <select className="input" value={options.sides} onChange={e=>setOptions(o=>({...o, sides:e.target.value}))}>
                {SIDES.map(p=><option key={p}>{p}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Pages</label>
                <input className="input" type="number" min={1} value={options.pages} onChange={e=>setOptions(o=>({...o, pages:+e.target.value}))}/>
              </div>
              <div>
                <label className="label">Copies</label>
                <input className="input" type="number" min={1} value={options.copies} onChange={e=>setOptions(o=>({...o, copies:+e.target.value}))}/>
              </div>
            </div>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={options.binding} onChange={e=>setOptions(o=>({...o, binding:e.target.checked}))}/>
              <span className="text-sm">Add spiral binding (+₹60)</span>
            </label>

            <div className="pt-2 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Est. unit/page</p>
                <p className="text-xl font-semibold">₹{unitPrice}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Est. total</p>
                <p className="text-2xl font-bold text-blue-600">₹{total}</p>
              </div>
            </div>
            <button className="btn btn-primary w-full" onClick={handleAdd} disabled={uploading}>
              {uploading ? 'Uploading...' : 'Add print job to cart'}
            </button>
          </div>
          <p className="text-xs text-gray-500">Files upload now and are stored securely for instant pickup.</p>
        </div>
      </div>
    </section>
  )
}
