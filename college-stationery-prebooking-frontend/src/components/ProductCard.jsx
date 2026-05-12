import useCart from '../store/cart.js'

export default function ProductCard({product}){
  const add = useCart(s=>s.add)
  return (
    <div className="card overflow-hidden">
      <img src={product.image} alt={product.name} className="h-40 w-full object-cover"/>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{product.name}</h3>
          <span className="text-blue-600 font-semibold">₹{product.price}</span>
        </div>
        <p className="text-xs text-gray-500 mt-1">{product.category}</p>
        <button className="btn btn-primary w-full mt-4" onClick={()=>add({type:'product', ...product},1)}>
          Add to cart
        </button>
      </div>
    </div>
  )
}
