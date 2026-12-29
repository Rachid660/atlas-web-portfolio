const PRODUCTS=[
 {id:1,name:'Wireless Headphones',cat:'Electronics',desc:'Bluetooth 5.3, 30-hour battery, clear calls.',price:349,emoji:'🎧'},
 {id:2,name:'Smart Watch',cat:'Electronics',desc:'Fitness tracking, notifications, 7-day battery.',price:499,emoji:'⌚'},
 {id:3,name:'Portable Speaker',cat:'Electronics',desc:'Room-filling sound, splash resistant.',price:279,emoji:'🔊'},
 {id:4,name:'Organic Argan Oil 100ml',cat:'Beauty',desc:'Cold-pressed Moroccan argan oil for hair & skin.',price:129,emoji:'✨'},
 {id:5,name:'Clay Face Mask',cat:'Beauty',desc:'Gentle weekly mask for a fresh glow.',price:79,emoji:'🧴'},
 {id:6,name:'Handwoven Tote Bag',cat:'Fashion',desc:'Durable everyday tote, handmade finish.',price:199,emoji:'👜'},
 {id:7,name:'Running Sneakers',cat:'Fashion',desc:'Lightweight knit, cushioned sole.',price:449,emoji:'👟'},
 {id:8,name:'Ceramic Mug Set (4)',cat:'Home',desc:'Glazed stoneware mugs, dishwasher safe.',price:149,emoji:'☕'},
 {id:9,name:'LED Desk Lamp',cat:'Home',desc:'Warm-to-cool light, USB powered, dimmable.',price:179,emoji:'💡'},
 {id:10,name:'Notebook Trio',cat:'Home',desc:'Dotted pages, lay-flat binding, three colours.',price:59,emoji:'📓'}];
const CATS=['All','Electronics','Beauty','Fashion','Home'];
let activeCat='All';const cart=new Map();
const $=id=>document.getElementById(id);const money=n=>n+' MAD';
function renderFilters(){$('filters').innerHTML=CATS.map(c=>`<button class="${c===activeCat?'active':''}" data-c="${c}">${c}</button>`).join('');
 document.querySelectorAll('#filters button').forEach(b=>b.onclick=()=>{activeCat=b.dataset.c;renderFilters();renderProducts();});}
function visible(){const q=$('search').value.trim().toLowerCase();const sort=$('sort').value;
 let list=PRODUCTS.filter(p=>(activeCat==='All'||p.cat===activeCat)&&(p.name+' '+p.desc).toLowerCase().includes(q));
 if(sort==='low')list=[...list].sort((a,b)=>a.price-b.price);
 if(sort==='high')list=[...list].sort((a,b)=>b.price-a.price);
 if(sort==='name')list=[...list].sort((a,b)=>a.name.localeCompare(b.name));
 return list;}
function renderProducts(){const list=visible();
 $('count').textContent=list.length+' product'+(list.length===1?'':'s');
 $('products').innerHTML=list.length?list.map(p=>`<article class="product"><div class="emoji">${p.emoji}</div><span class="cat">${p.cat}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="row"><span class="price">${money(p.price)}</span><button class="add" data-id="${p.id}">Add to cart</button></div></article>`).join(''):'<p>No products match your search.</p>';
 document.querySelectorAll('.add').forEach(b=>b.onclick=()=>{const id=+b.dataset.id;cart.set(id,(cart.get(id)||0)+1);renderCart();openDrawer(true);});}
function renderCart(){let count=0,sub=0,html='';
 for(const[id,qty]of cart){const p=PRODUCTS.find(x=>x.id===id);count+=qty;sub+=p.price*qty;
  html+=`<div class="citem"><div><b>${p.name}</b><br><small>${money(p.price)} each</small></div><div class="qty"><button data-dec="${id}">−</button> ${qty} <button data-inc="${id}">+</button></div><b>${money(p.price*qty)}</b></div>`;}
 const delivery=sub===0||sub>300?0:29;
 $('cartItems').innerHTML=html||'<p class="note">Your cart is empty.</p>';
 $('cartCount').textContent=count;$('subtotal').textContent=money(sub);
 $('delivery').textContent=delivery===0?(sub>300?'Free':'0 MAD'):money(delivery);
 $('total').textContent=money(sub+delivery);
 document.querySelectorAll('[data-inc]').forEach(b=>b.onclick=()=>{const id=+b.dataset.inc;cart.set(id,cart.get(id)+1);renderCart();});
 document.querySelectorAll('[data-dec]').forEach(b=>b.onclick=()=>{const id=+b.dataset.dec;const q=cart.get(id)-1;q<=0?cart.delete(id):cart.set(id,q);renderCart();});}
function openDrawer(o){$('drawer').classList.toggle('open',o);$('overlay').hidden=!o;$('drawer').setAttribute('aria-hidden',String(!o));}
$('cartBtn').onclick=()=>openDrawer(true);
$('closeDrawer').onclick=()=>openDrawer(false);
$('overlay').onclick=()=>openDrawer(false);
$('search').oninput=renderProducts;$('sort').onchange=renderProducts;
$('checkout').onsubmit=e=>{e.preventDefault();
 if(!cart.size){$('orderMsg').textContent='Your cart is empty — add a product first.';return;}
 const ref='DEMO-'+Math.random().toString(36).slice(2,8).toUpperCase();
 $('orderMsg').innerHTML=`✅ Demo order <b>${ref}</b> placed. In a real store you would now pay securely or confirm cash on delivery. No payment was taken.`;
 cart.clear();renderCart();e.target.reset();};
renderFilters();renderProducts();renderCart();