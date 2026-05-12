import axios from 'axios'

const inferLocalBaseUrl = ()=>{
  try{
    const { hostname } = window.location
    if(hostname==='localhost' || hostname==='127.0.0.1'){
      return 'http://localhost:5000/api'
    }
  }catch(_e){}
  return 'http://172.20.10.9:4000/api'
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || inferLocalBaseUrl()
})

// Attach Authorization header if token exists
api.interceptors.request.use((config)=>{
  try{
    const token = localStorage.getItem('token')
    if(token){
      config.headers = config.headers || {}
      if(!config.headers.Authorization){
        config.headers.Authorization = `Bearer ${token}`
      }
    }
  }catch(_e){}
  return config
})

// mock fallbacks for local testing without backend
api.interceptors.response.use(undefined, (error)=>{
  // if failed to reach backend, respond with local mock
  if(error.message && error.message.includes('Network Error')){
    return Promise.reject(error)
  }
  return Promise.reject(error)
})

// Use instance to ensure interceptors run (adds Authorization)
api.get = async (url, config)=>{
  try{
    return await api.request({
      method: 'GET',
      url,
      ...(config||{})
    })
  }catch(e){
    // mock: orders listing (legacy)
    if(url==='/orders'){
      const sample = JSON.parse(localStorage.getItem('orders')||'[]')
      return { data: sample }
    }
    throw e
  }
}

api.post = async (url, body, config)=>{
  try{
    const isFormData = typeof FormData !== 'undefined' && body instanceof FormData
    const headers = { ...(config?.headers||{}) }
    if(!isFormData){
      headers['Content-Type'] = headers['Content-Type'] || 'application/json'
    }
    return await api.request({
      method: 'POST',
      url,
      data: body,
      ...(config||{}),
      headers
    })
  }catch(e){
    if(url==='/orders'){
      const newOrder = {
        id: Math.floor(Math.random()*900000+100000),
        status: 'pending',
        createdAt: new Date().toISOString(),
        pickupAt: body.pickupAt || new Date(Date.now()+30*60*1000).toISOString(),
        items: body.items || []
      }
      const existing = JSON.parse(localStorage.getItem('orders')||'[]')
      existing.unshift(newOrder)
      localStorage.setItem('orders', JSON.stringify(existing))
      return { data: newOrder }
    }
    throw e
  }
}

export default api
