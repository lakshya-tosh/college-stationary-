import { create } from 'zustand'

const useCart = create((set,get)=>({
  items:[],
  pickupAt:null,
  add:(item, qty=1)=> set(state=>{
    const exists = state.items.find(i=>i.id===item.id)
    if(exists){
      return { items: state.items.map(i=> i.id===item.id ? {...i, qty:i.qty+qty} : i) }
    }
    return { items: [...state.items, {...item, qty}] }
  }),
  remove:(id)=> set(state=>({ items: state.items.filter(i=>i.id!==id) })),
  updateQty:(id, qty)=> set(state=>({ items: state.items.map(i=> i.id===id ? {...i, qty: Math.max(1, qty)} : i)})),
  setPickup:(when)=> set({pickupAt:when}),
  clear:()=> set({items:[], pickupAt:null})
}))

export default useCart
