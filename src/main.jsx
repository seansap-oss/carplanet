import React, {useEffect, useMemo, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import './styles.css';

const DEFAULT_CONFIG = {
  site:{name:'CAR PLANET', phone:'+91 76700 44444', email:'info@carplanet.in', address:'6 Mile, GS Road, Opposite Sitajakhala, Near Hotel Lily, Dairygate, Jaya Nagar, Khanapara, Guwahati, Assam 781022', hours:'Mon - Sat: 10:00 AM - 7:00 PM'},
  theme:{accent:'#d73337', header:'#0e1113', footer:'#1b1d1f', text:'#111111', font:'Arial, Helvetica, sans-serif'},
  hero:{kicker:'CAR PLANET GUWAHATI', title:'FREEDOM TO DRIVE.\nPRIDE TO OWN.', subtitle:'Premium wheels, tyres and 4×4 accessories built for Indian roads and serious adventure.', primary:'SHOP ACCESSORIES', primaryUrl:'#featured', secondary:'FIND MY FITMENT', secondaryUrl:'#vehicle-fitment', image:'/assets/carplanet-hero.jpg'},
  sale:{eyebrow:'SPECIAL OFFER', title:'10% STOREWIDE SALE', subtitle:'ON ALL WHEELS, TYRES & ACCESSORIES', date:'20TH AUG - 31ST AUG 2026', cta:'SHOP NOW', url:'#featured'},
  categories:[
    ['BULL BARS','/assets/cat-bullbar.svg'],['ROOF RACKS','/assets/cat-roofrack.svg'],['SNORKELS','/assets/cat-snorkel.svg'],['SUSPENSION','/assets/cat-suspension.svg'],['EXHAUST SYSTEMS','/assets/cat-exhaust.svg'],['LIGHTING','/assets/cat-lighting.svg'],['WHEELS & TYRES','/assets/cat-wheel.svg'],['INTERIOR ACCESSORIES','/assets/cat-interior.svg'],['EXTERIOR ACCESSORIES','/assets/cat-exterior.svg'],['ELECTRICAL & GAUGES','/assets/cat-gauge.svg']
  ].map((x,i)=>({id:'cat'+i,name:x[0],image:x[1],url:'#featured'})),
  products:[
    {id:'p1',name:'RASLARR AXLE SERIES Bull Bar for Toyota Hilux',price:54999,old:61999,tag:'10% OFF',kind:'BULL BAR',image:'/assets/cat-bullbar.svg',url:'#featured'},
    {id:'p2',name:'RHINO-RACK PIONEER Platform (1528mm × 1236mm)',price:42999,old:47999,tag:'10% OFF',kind:'ROOF RACK',image:'/assets/cat-roofrack.svg',url:'#featured'},
    {id:'p3',name:'IRONMAN 4X4 FOAM CELL PRO Suspension Kit',price:88999,old:98999,tag:'10% OFF',kind:'SUSPENSION',image:'/assets/cat-suspension.svg',url:'#featured'},
    {id:'p4',name:'FUEL ASSAULT D576 17×9 Matte Black',price:18999,old:20999,tag:'10% OFF',kind:'WHEEL',image:'/assets/cat-wheel.svg',url:'#featured'},
    {id:'p5',name:'LAZER TRIPLE-R 750 LED Driving Light',price:35999,old:39999,tag:'10% OFF',kind:'LED LIGHT',image:'/assets/cat-lighting.svg',url:'#featured'}
  ],
  brands:['ARB','IRONMAN 4X4','RIVAL','LAZER','RHINO-RACK','PIAA','FUEL','BMC AIR FILTER'],
  footer:{about:'Car Planet is your one-stop destination for premium 4×4 accessories in Guwahati. We offer leading brands, expert advice and professional installation services.', copyright:'© 2026 Car Planet. All Rights Reserved.', designer:'Designed by AviT-Solutions'}
};

const NAV=['HOME','SHOP','VEHICLE FITMENT','WHEELS & TYRES','BRANDS','SERVICES','GALLERY','CONTACT US','ABOUT US'];
const STORAGE='carplanet-config-v3';
const PASSWORD_KEY='carplanet-admin-password';
const DEFAULT_PASSWORD='CarPlanet@2026';

function deepClone(x){return JSON.parse(JSON.stringify(x))}
function getPath(obj,path){return path.split('.').reduce((a,k)=>a?.[k],obj)}
function setPath(obj,path,value){const out=deepClone(obj);const keys=path.split('.');let p=out;keys.slice(0,-1).forEach(k=>{p=p[k]});p[keys.at(-1)]=value;return out}
function money(v){return '₹'+Number(v||0).toLocaleString('en-IN')}
function anchor(n){return '#'+n.toLowerCase().replaceAll(' ','-').replace('&','and')}

function Editable({path,admin,onPick,children,className='',style}){
  return <span className={`${className} ${admin?'editable-target':''}`} style={style} data-edit-path={path} onClick={admin?(e)=>{e.preventDefault();e.stopPropagation();onPick(path)}:undefined}>{children}</span>
}

function Header({cfg,cartCount,wishlistCount,onCart,admin,onPick}){
 const [menu,setMenu]=useState(false);
 return <>
  <div className="utility-bar"><div className="wide utility-inner"><Editable path="site.address" admin={admin} onPick={onPick}>📍 {cfg.site.address}</Editable><div className="utility-right"><a href={`tel:${cfg.site.phone.replace(/\s/g,'')}`}>☎ {cfg.site.phone}</a><span>{cfg.site.hours}</span><span>● ◎ ▶</span></div></div></div>
  <header className="main-header">
   <div className="wide desktop-header-row">
    <a className="brand" href="#home" onClick={admin?e=>e.preventDefault():undefined}><Editable path="site.name" admin={admin} onPick={onPick}><span>CAR</span> <b>PLANET</b></Editable></a>
    <div className="search-box"><select><option>All Categories</option><option>Wheels & Tyres</option><option>4x4 Accessories</option></select><input placeholder="Search for products, brands and more..."/><button>⌕</button></div>
    <div className="account">♙ <span>Login / Register<br/><b>My Account⌄</b></span></div><button className="mini-action">♥ <span>Wishlist</span><em>{wishlistCount}</em></button><button className="mini-action cart-button" onClick={onCart}>🛒 <span>Cart</span><em>{cartCount}</em></button>
   </div>
   <div className="mobile-head"><button className="hamburger" onClick={()=>setMenu(true)}>☰</button><a className="mobile-brand" href="#home" onClick={admin?e=>e.preventDefault():undefined}><span>CAR</span> <b>PLANET</b></a><button className="mobile-cart" onClick={onCart}>🛒<em>{cartCount}</em></button></div>
   <div className="mobile-search"><input placeholder="Search wheels, tyres, accessories..."/><button>⌕</button></div>
   <div className="nav-row"><div className="wide nav-inner"><button className="shop-cat">☰ <b>SHOP BY CATEGORY</b><span>⌄</span></button><nav>{NAV.map(n=><a key={n} href={anchor(n)}>{n}</a>)}</nav></div></div>
  </header>
  <div className={`mobile-menu-shade ${menu?'show':''}`} onClick={()=>setMenu(false)}><aside className="mobile-drawer" onClick={e=>e.stopPropagation()}><div className="mobile-drawer-head"><b>CAR <i>PLANET</i></b><button onClick={()=>setMenu(false)}>×</button></div><h5>SHOP BY CATEGORY</h5>{cfg.categories.map((c,i)=><a key={c.id} href={c.url} onClick={()=>setMenu(false)}>{c.name}<span>›</span></a>)}<div className="drawer-sep"/>{NAV.slice(2).map(n=><a key={n} href={anchor(n)} onClick={()=>setMenu(false)}>{n}<span>›</span></a>)}<div className="drawer-contact"><b>Login / Register</b><span>♡ Wishlist</span><a href={`tel:${cfg.site.phone.replace(/\s/g,'')}`}>☎ {cfg.site.phone}</a><small>{cfg.site.address}</small></div></aside></div>
 </>
}

function Site({cfg,setCfg,admin=false,onPick=()=>{}}){
 const [cart,setCart]=useState([]),[wishlist,setWishlist]=useState([]),[drawer,setDrawer]=useState(false),[openFooter,setOpenFooter]=useState('');
 const total=useMemo(()=>cart.reduce((s,p)=>s+Number(p.price),0),[cart]);
 const add=p=>{setCart(c=>[...c,p]);setDrawer(true)};
 const toggleWish=p=>setWishlist(w=>w.includes(p.id)?w.filter(x=>x!==p.id):[...w,p.id]);
 const clickGuard=admin?(e)=>{const p=e.target.closest('[data-edit-path]')?.dataset.editPath;if(p){e.preventDefault();e.stopPropagation();onPick(p)}}:undefined;
 return <div className={`site-shell ${admin?'admin-preview-site':''}`} style={{'--accent':cfg.theme.accent,'--header':cfg.theme.header,'--footer':cfg.theme.footer,'--bodyText':cfg.theme.text,fontFamily:cfg.theme.font}} onClickCapture={clickGuard}>
  <Header cfg={cfg} cartCount={cart.length} wishlistCount={wishlist.length} onCart={()=>setDrawer(true)} admin={admin} onPick={onPick}/>
  <main id="home">
   <section className="hero" style={{backgroundImage:`url("${cfg.hero.image}")`}} data-edit-path="hero.image">
    <div className="hero-overlay"/><button className="hero-arrow left">‹</button><button className="hero-arrow right">›</button>
    <div className="hero-copy"><Editable path="hero.kicker" admin={admin} onPick={onPick} className="hero-kicker">{cfg.hero.kicker}</Editable><h1><Editable path="hero.title" admin={admin} onPick={onPick}>{cfg.hero.title.split('\n').map((x,i)=><React.Fragment key={i}>{x}{i===0&&<br/>}</React.Fragment>)}</Editable></h1><p><Editable path="hero.subtitle" admin={admin} onPick={onPick}>{cfg.hero.subtitle}</Editable></p><div className="hero-ctas"><a href={cfg.hero.primaryUrl} className="primary"><Editable path="hero.primary" admin={admin} onPick={onPick}>{cfg.hero.primary}</Editable></a><a href={cfg.hero.secondaryUrl} className="secondary"><Editable path="hero.secondary" admin={admin} onPick={onPick}>{cfg.hero.secondary}</Editable></a></div></div>
    <div className="hero-dots"><i className="active"/><i/><i/><i/></div>
   </section>
   <section className="trust-strip"><div className="wide trust-grid">{[['🚚','FREE SHIPPING','On orders above ₹10,000'],['↩','EASY RETURNS','Hassle free return policy'],['🔒','100% SECURE','Secure payments'],['◉','EXPERT SUPPORT','We are here to help'],['⬟','BEST QUALITY','Genuine Products']].map(x=><div key={x[1]}><span>{x[0]}</span><div><b>{x[1]}</b><small>{x[2]}</small></div></div>)}</div></section>
   <section className="section white-section" id="shop"><div className="wide"><div className="section-head"><h2>SHOP BY CATEGORY</h2><a href="#featured">VIEW ALL CATEGORIES</a></div><div className="category-grid">{cfg.categories.map((c,i)=><a href={c.url} className="category-card" key={c.id} data-edit-path={`categories.${i}.name`}><div className="category-media" data-edit-path={`categories.${i}.image`}><img src={c.image} alt={c.name}/></div><b><Editable path={`categories.${i}.name`} admin={admin} onPick={onPick}>{c.name}</Editable></b></a>)}</div>
    <div className="sale-banner"><div className="sale-wheel"><div className="wheel one"/><div className="wheel two"/></div><div className="sale-copy"><small><Editable path="sale.eyebrow" admin={admin} onPick={onPick}>{cfg.sale.eyebrow}</Editable></small><h3><Editable path="sale.title" admin={admin} onPick={onPick}>{cfg.sale.title}</Editable></h3><p><Editable path="sale.subtitle" admin={admin} onPick={onPick}>{cfg.sale.subtitle}</Editable></p><div className="sale-date"><Editable path="sale.date" admin={admin} onPick={onPick}>{cfg.sale.date}</Editable></div><a href={cfg.sale.url}><Editable path="sale.cta" admin={admin} onPick={onPick}>{cfg.sale.cta}</Editable></a></div><div className="sale-truck" style={{backgroundImage:`linear-gradient(90deg,transparent,#0001),url("${cfg.hero.image}")`}}/></div>
   </div></section>
   <section className="section products-section" id="featured"><div className="wide"><div className="section-head"><h2>FEATURED PRODUCTS</h2><a href="#featured">VIEW ALL PRODUCTS</a></div><div className="product-grid">{cfg.products.map((p,i)=><article className="product-card" key={p.id} data-edit-path={`products.${i}.name`}><div className="product-media" data-edit-path={`products.${i}.image`}><img src={p.image} alt={p.name}/></div><div className="product-copy"><h3><Editable path={`products.${i}.name`} admin={admin} onPick={onPick}>{p.name}</Editable></h3><div className="prices"><strong>{money(p.price)}</strong><del>{money(p.old)}</del><span>{p.tag}</span></div><div className="card-actions"><button onClick={()=>!admin&&add(p)}>ADD TO CART</button><button className={'wish '+(wishlist.includes(p.id)?'on':'')} onClick={()=>!admin&&toggleWish(p)}>♡</button></div></div></article>)}</div></div></section>
   <section className="brands" id="brands"><div className="wide"><div className="section-head"><h2>POPULAR BRANDS</h2><a href="#brands">VIEW ALL BRANDS</a></div><div className="brand-grid">{cfg.brands.map((b,i)=><div key={i} data-edit-path={`brands.${i}`}><Editable path={`brands.${i}`} admin={admin} onPick={onPick}>{b}</Editable></div>)}</div></div></section>
   <section className="fitment-band" id="vehicle-fitment"><div className="wide fitment-inner"><div><span>VEHICLE FITMENT GUARANTEE</span><h2>FIND PARTS THAT FIT YOUR 4×4</h2><p>Choose your vehicle and we’ll help narrow down compatible wheels, tyres and accessories.</p></div><div className="fitment-controls"><select><option>Toyota</option><option>Mahindra</option><option>Isuzu</option><option>Jeep</option></select><select><option>Hilux</option><option>Fortuner</option><option>Thar</option><option>D-Max V-Cross</option></select><button>FIND PRODUCTS</button></div></div></section>
  </main>
  <footer id="contact-us"><div className="wide footer-grid">{[
   ['ABOUT CAR PLANET',<><p><Editable path="footer.about" admin={admin} onPick={onPick}>{cfg.footer.about}</Editable></p><div className="socials">● ◎ ▶ ◉</div></>],
   ['QUICK LINKS',<div className="link-cols"><div><a href="#home">Home</a><a href="#shop">Shop</a><a href="#vehicle-fitment">Vehicle Fitment</a><a href="#brands">Brands</a></div><div><a href="#about-us">About Us</a><a href="#contact-us">Contact Us</a><a href="#services">Services</a><a href="#gallery">Gallery</a></div></div>],
   ['CONTACT INFO',<><p>📍 <Editable path="site.address" admin={admin} onPick={onPick}>{cfg.site.address}</Editable></p><p>☎ <Editable path="site.phone" admin={admin} onPick={onPick}>{cfg.site.phone}</Editable></p><p>✉ <Editable path="site.email" admin={admin} onPick={onPick}>{cfg.site.email}</Editable></p></>],
   ['NEWSLETTER',<><p>Subscribe to get updates on new arrivals & exclusive offers!</p><div className="newsletter"><input placeholder="Enter your email"/><button>SUBSCRIBE</button></div></>]
  ].map(([h,body])=><section className={'footer-panel '+(openFooter===h?'open':'')} key={h}><button className="footer-accordion" onClick={()=>setOpenFooter(openFooter===h?'':h)}><h4>{h}</h4><span>+</span></button><div className="footer-content">{body}</div></section>)}</div>
   <div className="wide footer-bottom"><button className="copyright-hold" title="Hold for 4 seconds" aria-label="Administrator access">©</button><span><Editable path="footer.copyright" admin={admin} onPick={onPick}>{cfg.footer.copyright.replace(/^©\s*/,'')}</Editable></span><span className="payments">We Accept <b>UPI</b> <b>G Pay</b> <b>PhonePe</b> <b>VISA</b> <b>Mastercard</b> <b>RuPay</b></span><span className="designer"><Editable path="footer.designer" admin={admin} onPick={onPick}>{cfg.footer.designer}</Editable></span></div>
  </footer>
  <a className="whatsapp" href="https://wa.me/917670044444" target="_blank" rel="noreferrer">☏</a>
  {drawer&&<div className="drawer-shade" onClick={()=>setDrawer(false)}><aside className="drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><h2>YOUR CART</h2><button onClick={()=>setDrawer(false)}>×</button></div>{cart.length===0?<div className="empty-cart">Your cart is empty.</div>:<>{cart.map((p,i)=><div className="drawer-item" key={i}><img src={p.image}/><div><b>{p.name}</b><span>{money(p.price)}</span></div><button onClick={()=>setCart(c=>c.filter((_,idx)=>idx!==i))}>×</button></div>)}<div className="drawer-total"><span>Total</span><strong>{money(total)}</strong></div><button className="checkout">CHECKOUT / PAY</button></>}</aside></div>}
 </div>
}

function Editor({cfg,setCfg,path,setPathSelected}){
 const value=getPath(cfg,path); const fileRef=useRef();
 const stringValue=typeof value==='string'?value:'';
 const objectBase=path.match(/^(categories|products)\.(\d+)\./)?.[0]?.replace(/\.$/,'');
 const update=v=>setCfg(c=>setPath(c,path,v));
 const upload=(file)=>{if(!file)return;const img=new Image(),reader=new FileReader();reader.onload=e=>{img.onload=()=>{const max=1600,scale=Math.min(1,max/Math.max(img.width,img.height));const cv=document.createElement('canvas');cv.width=Math.round(img.width*scale);cv.height=Math.round(img.height*scale);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);update(cv.toDataURL('image/jpeg',.82))};img.src=e.target.result};reader.readAsDataURL(file)};
 const base=objectBase?getPath(cfg,objectBase):null;
 return <div className="editor-pane"><div className="editor-title"><div><small>SELECTED ELEMENT</small><b>{path}</b></div><button onClick={()=>setPathSelected('site.name')}>×</button></div>
  <div className="editor-section"><label>Text / value</label>{typeof value==='number'?<input type="number" value={value} onChange={e=>update(Number(e.target.value))}/>:<textarea value={stringValue} onChange={e=>update(e.target.value)} rows={path.includes('title')||path.includes('about')?4:2}/>}</div>
  {(path.endsWith('.image')||path==='hero.image')&&<div className="editor-section"><label>Image uploader</label><div className="image-preview"><img src={stringValue}/></div><input ref={fileRef} type="file" accept="image/*" onChange={e=>upload(e.target.files[0])}/><small>Images are resized before being saved in this prototype.</small></div>}
  {base&&<><div className="editor-section"><label>Name</label><input value={base.name||''} onChange={e=>setCfg(c=>setPath(c,`${objectBase}.name`,e.target.value))}/></div><div className="editor-section"><label>Attach URL</label><input value={base.url||''} onChange={e=>setCfg(c=>setPath(c,`${objectBase}.url`,e.target.value))} placeholder="#featured or https://..."/></div></>}
  <div className="editor-section"><label>Global font</label><select value={cfg.theme.font} onChange={e=>setCfg(c=>setPath(c,'theme.font',e.target.value))}><option value="Arial, Helvetica, sans-serif">Arial</option><option value="Inter, Arial, sans-serif">Inter</option><option value="Verdana, sans-serif">Verdana</option><option value="Georgia, serif">Georgia</option><option value="'Trebuchet MS', sans-serif">Trebuchet MS</option></select></div>
  <div className="editor-section"><label>Color palette</label><div className="palette"><div><span>Accent</span><input type="color" value={cfg.theme.accent} onChange={e=>setCfg(c=>setPath(c,'theme.accent',e.target.value))}/></div><div><span>Header</span><input type="color" value={cfg.theme.header} onChange={e=>setCfg(c=>setPath(c,'theme.header',e.target.value))}/></div><div><span>Footer</span><input type="color" value={cfg.theme.footer} onChange={e=>setCfg(c=>setPath(c,'theme.footer',e.target.value))}/></div><div><span>Text</span><input type="color" value={cfg.theme.text} onChange={e=>setCfg(c=>setPath(c,'theme.text',e.target.value))}/></div></div></div>
  <div className="editor-note">Click another element in the website preview to edit it. Links are disabled while editing so the preview never exits.</div>
 </div>
}

function Admin({cfg,setCfg,onExit}){const [path,setPathSelected]=useState('site.name');return <div className="admin-shell"><header className="admin-top"><div><b>CAR PLANET</b><span>Visual Website Administrator</span></div><div><button onClick={()=>{localStorage.setItem(STORAGE,JSON.stringify(cfg));alert('Changes saved on this browser.')}}>SAVE</button><button onClick={()=>{if(confirm('Reset all website content to defaults?'))setCfg(deepClone(DEFAULT_CONFIG))}}>RESET</button><button className="exit" onClick={onExit}>EXIT ADMIN</button></div></header><div className="admin-workspace"><div className="preview-pane"><div className="preview-label">LIVE WEBSITE — CLICK ANY EDITABLE ITEM</div><div className="preview-scroll"><Site cfg={cfg} setCfg={setCfg} admin onPick={setPathSelected}/></div></div><Editor cfg={cfg} setCfg={setCfg} path={path} setPathSelected={setPathSelected}/></div></div>}

function Root(){
 const [cfg,setCfg]=useState(()=>{try{return JSON.parse(localStorage.getItem(STORAGE))||deepClone(DEFAULT_CONFIG)}catch{return deepClone(DEFAULT_CONFIG)}});const [admin,setAdmin]=useState(false),[passModal,setPassModal]=useState(false),[password,setPassword]=useState('');
 useEffect(()=>{const down=e=>{const b=e.target.closest('.copyright-hold');if(!b)return;b.dataset.holding='1';b._t=setTimeout(()=>{if(b.dataset.holding==='1')setPassModal(true)},4000)};const up=e=>{document.querySelectorAll('.copyright-hold').forEach(b=>{b.dataset.holding='0';clearTimeout(b._t)})};document.addEventListener('pointerdown',down);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);return()=>{document.removeEventListener('pointerdown',down);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up)}} ,[]);
 useEffect(()=>localStorage.setItem(STORAGE,JSON.stringify(cfg)),[cfg]);
 const login=()=>{const p=localStorage.getItem(PASSWORD_KEY)||DEFAULT_PASSWORD;if(password===p){setAdmin(true);setPassModal(false);setPassword('')}else alert('Incorrect password')};
 return <>{admin?<Admin cfg={cfg} setCfg={setCfg} onExit={()=>setAdmin(false)}/>:<Site cfg={cfg} setCfg={setCfg}/>} {passModal&&!admin&&<div className="password-shade" onClick={()=>setPassModal(false)}><div className="password-box" onClick={e=>e.stopPropagation()}><button className="pw-close" onClick={()=>setPassModal(false)}>×</button><div className="pw-icon">CP</div><h2>Car Planet Admin</h2><p>Enter administrator password.</p><input type="password" autoFocus value={password} onChange={e=>setPassword(e.target.value)} onKeyDown={e=>e.key==='Enter'&&login()} placeholder="Password"/><button className="pw-login" onClick={login}>ACCESS ADMIN</button><small>Press and hold © for 4 seconds to open this panel.</small></div></div>}</>}

createRoot(document.getElementById('root')).render(<Root/>);
