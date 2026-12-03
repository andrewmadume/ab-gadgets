import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {products} from '../data/catalogue';
import {CART_KEY,sanitizeCart,totalOf} from '../utils/shop';
import type {CartItem} from '../types';
const Context=createContext<{items:CartItem[];add:(id:string,quantity?:number)=>void;setQuantity:(id:string,n:number)=>void;clear:()=>void;total:number;count:number;notice:string;storageWarning:boolean}|null>(null);
export function CartProvider({children}:{children:ReactNode}){
 const [items,setItems]=useState<CartItem[]>(()=>{try{return sanitizeCart(JSON.parse(localStorage.getItem(CART_KEY)||'[]'),products);}catch{return [];}});
 const [notice,setNotice]=useState('');const [storageWarning,setStorageWarning]=useState(false);
 useEffect(()=>{try{localStorage.setItem(CART_KEY,JSON.stringify(items));}catch{setStorageWarning(true);}},[items]);
 useEffect(()=>{if(!notice)return;const timer=setTimeout(()=>setNotice(''),2500);return()=>clearTimeout(timer);},[notice]);
 const add=(id:string,quantity=1)=>{const p=products.find(p=>p.id===id);if(!p?.available)return;const n=Math.max(1,Math.min(99,Math.floor(quantity)||1));setItems(old=>old.some(i=>i.id===id)?old.map(i=>i.id===id?{...i,quantity:Math.min(99,i.quantity+n)}:i):[...old,{id,quantity:n}]);setNotice(`${p.name} added to your cart`);};
 const setQuantity=(id:string,n:number)=>setItems(old=>n<=0?old.filter(i=>i.id!==id):old.map(i=>i.id===id?{...i,quantity:Math.max(1,Math.min(99,Math.floor(n)||1))}:i));
 return <Context.Provider value={{items,add,setQuantity,clear:()=>setItems([]),total:totalOf(items,products),count:items.reduce((s,i)=>s+i.quantity,0),notice,storageWarning}}>{children}{notice&&<div className="toast" role="status">{notice}</div>}</Context.Provider>;
}
export function useCart(){const c=useContext(Context);if(!c)throw new Error('CartProvider required');return c;}
