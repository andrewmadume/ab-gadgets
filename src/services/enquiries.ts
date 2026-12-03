import {business} from '../data/config';
export {orderMessage} from '../utils/shop';
export function whatsappUrl(message:string){const digits=business.whatsapp.replace(/\D/g,'');return /^\d{8,15}$/.test(digits)?`https://wa.me/${digits}?text=${encodeURIComponent(message)}`:null;}
export function downloadText(text:string,name='ab-gadgets-enquiry.txt'){const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
