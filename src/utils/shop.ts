import type {CartItem,Product} from '../types';
export const CART_KEY='ab-gadgets-cart-v1';
export function sanitizeCart(value:unknown,products:Product[]):CartItem[]{
 if(!Array.isArray(value))return [];
 const result:CartItem[]=[];
 for(const item of value){if(item&&typeof item.id==='string'&&Number.isInteger(item.quantity)&&item.quantity>0&&products.some(p=>p.id===item.id&&p.available)&&!result.some(p=>p.id===item.id))result.push({id:item.id,quantity:Math.min(99,item.quantity)});}
 return result;
}
export type Filters={q?:string;category?:string;brand?:string;type?:string;max?:number;available?:boolean;specs?:Record<string,string>;sort?:string};
export function filterProducts(products:Product[],f:Filters){
 const q=(f.q||'').trim().toLowerCase();
 return products.filter(p=>(!q||[p.name,p.model,p.brand,p.type,...Object.values(p.specs)].join(' ').toLowerCase().includes(q))&&(!f.category||p.category===f.category)&&(!f.type||p.type===f.type)&&(!f.brand||p.brand===f.brand)&&(!f.available||p.available)&&p.price<=(f.max??Infinity)&&Object.entries(f.specs||{}).every(([key,value])=>!value||p.specs[key]===value)).sort((a,b)=>f.sort==='low'?a.price-b.price:f.sort==='high'?b.price-a.price:f.sort==='name'?a.name.localeCompare(b.name):b.added-a.added);
}
export const totalOf=(items:CartItem[],products:Product[])=>items.reduce((sum,item)=>sum+(products.find(p=>p.id===item.id)?.price||0)*item.quantity,0);
export function orderMessage(details:Record<string,string>,items:CartItem[],products:Product[]){
 const money=(n:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(n);
 const lines=items.map(item=>{const p=products.find(p=>p.id===item.id)!;return `${p.name} (${p.model}) | Qty ${item.quantity} × ${money(p.price)} = ${money(item.quantity*p.price)}`;});
 return ['AB GADGETS — ORDER ENQUIRY','Demonstration catalogue — subject to availability and final pricing confirmation.',...Object.entries(details).filter(([,v])=>v).map(([k,v])=>`${k}: ${v}`),'',...lines,`Subtotal / total: ${money(totalOf(items,products))} USD`,'Delivery or collection arrangements to be agreed. No payment has been taken.'].join('\n');
}
