import { useCallback, useState } from 'react'

export default function FileDropzone({onFiles}){
  const [isOver,setOver]=useState(false)

  const onDrop = useCallback((e)=>{
    e.preventDefault()
    setOver(false)
    const files = Array.from(e.dataTransfer.files||[])
    onFiles(files)
  },[onFiles])

  return (
    <div
      onDragOver={e=>{e.preventDefault();setOver(true)}}
      onDragLeave={()=>setOver(false)}
      onDrop={onDrop}
      className={"card p-6 text-center border-2 border-dashed "+(isOver?'border-blue-500 bg-blue-50':'border-gray-200')}
    >
      <p className="font-medium">Drag & drop files here</p>
      <p className="text-sm text-gray-500 mt-1">PDF, DOCX, PNG, JPG (max 10 MB each)</p>
      <label className="btn btn-primary mt-4 cursor-pointer">
        <input type="file" multiple className="hidden" onChange={e=>onFiles(Array.from(e.target.files||[]))}/>
        Choose files
      </label>
    </div>
  )
}
