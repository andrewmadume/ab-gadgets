import {useEffect} from 'react';
import {HashRouter,Routes,Route,useLocation,Link} from 'react-router-dom';
import {Layout} from './components/Layout';
import {Home} from './pages/Home';
import {Catalogue} from './pages/Catalogue';
import {ProductRoute} from './pages/Product';
import {CartPage} from './pages/Cart';
import {Checkout} from './pages/Checkout';
import {About,Business,Contact,Legal} from './pages/Information';
import {CartProvider} from './hooks/CartContext';
import {categories,products} from './data/catalogue';
import {business} from './data/config';
function Metadata(){const {pathname}=useLocation();useEffect(()=>{let title='Technology in Bulawayo';let description='Explore laptops, computers, smartphones and accessories from AB Gadgets, Bulawayo, Zimbabwe. Demonstration catalogue; enquire for confirmed prices and stock.';const c=categories.find(c=>pathname===`/shop/${c.id}`);const p=products.find(p=>pathname===`/product/${p.id}`);if(c){title=`${c.name} in Bulawayo`;description=`Browse ${c.name.toLowerCase()} demonstration configurations at AB Gadgets in Bulawayo, Zimbabwe. Request actual availability and final pricing.`;}else if(p){title=p.name;description=p.description;}else{const pages:Record<string,string>={'/shop':'Shop technology','/deals':'Special offers','/about':'About us','/contact':'Contact us','/business':'Business & bulk quotations','/cart':'Your shopping cart','/checkout':'Order enquiry checkout','/privacy':'Privacy policy','/terms':'Terms & conditions'};title=pages[pathname]||title;}document.title=`${title} | AB Gadgets`;document.querySelector('meta[name="description"]')?.setAttribute('content',description);document.querySelector('meta[property="og:title"]')?.setAttribute('content',document.title);document.querySelector('meta[property="og:description"]')?.setAttribute('content',description);const url=business.siteUrl+(pathname==='/'?'':`#${pathname}`);document.querySelector('link[rel="canonical"]')?.setAttribute('href',url);document.querySelector('meta[property="og:url"]')?.setAttribute('content',url);},[pathname]);return null;}
export default function App(){return <HashRouter><CartProvider><Metadata/><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="shop" element={<Catalogue/>}/><Route path="shop/:category" element={<Catalogue/>}/><Route path="deals" element={<Catalogue deals/>}/><Route path="product/:id" element={<ProductRoute/>}/><Route path="cart" element={<CartPage/>}/><Route path="checkout" element={<Checkout/>}/><Route path="business" element={<Business/>}/><Route path="about" element={<About/>}/><Route path="contact" element={<Contact/>}/><Route path="privacy" element={<Legal type="privacy"/>}/><Route path="terms" element={<Legal type="terms"/>}/><Route path="*" element={<div className="container section empty"><h1>Page not found</h1><Link className="button" to="/shop">Explore products</Link></div>}/></Route></Routes></CartProvider></HashRouter>;}

