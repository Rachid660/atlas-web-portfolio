const MENU=[
 {id:1,name:'Espresso',cat:'Coffee',desc:'Double shot, rich crema, single-origin beans.',price:14,emoji:'☕'},
 {id:2,name:'Café Crème',cat:'Coffee',desc:'Smooth espresso with steamed milk foam.',price:18,emoji:'🥛'},
 {id:3,name:'Atlas Cappuccino',cat:'Coffee',desc:'Cinnamon-dusted cappuccino, house favourite.',price:20,emoji:'☕'},
 {id:4,name:'Moroccan Mint Tea',cat:'Coffee',desc:'Green tea with fresh mint, poured the traditional way.',price:12,emoji:'🍵'},
 {id:5,name:'Msemen & Honey',cat:'Breakfast',desc:'Flaky msemen with honey and soft cheese.',price:22,emoji:'🫓'},
 {id:6,name:'Avocado Toast',cat:'Breakfast',desc:'Sourdough, avocado, poached egg, seeds.',price:38,emoji:'🥑'},
 {id:7,name:'Atlas Breakfast',cat:'Breakfast',desc:'Eggs, olives, cheese, bread, juice and coffee.',price:45,emoji:'🍳'},
 {id:8,name:'Orange Juice',cat:'Cold Drinks',desc:'Freshly squeezed oranges, no added sugar.',price:16,emoji:'🍊'},
 {id:9,name:'Iced Latte',cat:'Cold Drinks',desc:'Double espresso over cold milk and ice.',price:24,emoji:'🧊'},
 {id:10,name:'Cheesecake',cat:'Desserts',desc:'Baked cheesecake with berry coulis.',price:28,emoji:'🍰'},
 {id:11,name:'Almond Croissant',cat:'Desserts',desc:'Buttery croissant, almond cream filling.',price:18,emoji:'🥐'},
 {id:12,name:'Chocolate Fondant',cat:'Desserts',desc:'Warm fondant with a molten centre.',price:30,emoji:'🍫'}];
const CATS=['All','Coffee','Breakfast','Cold Drinks','Desserts'];
let activeCat='All';const basket=new Map();
const $=id=>document.getElementById(id);const money=n=>n+' MAD';
function renderFilters(){$('filters').innerHTML=CATS.map(c=>`<button class="${c===activeCat?'active':''}" data-c="${c}">${c}</button>`).join('');
 document.querySelectorAll('#filters button').forEach(b=>b.onclick=()=>{activeCat=b.dataset.c;renderFilters();renderItems();});}
function renderItems(){const list=MENU.filter(i=>activeCat==='All'||i.cat===activeCat);
 $('items').innerHTML=list.map(i=>`<article class="item"><div class="emoji">${i.emoji}</div><h3>${i.name}</h3><p>${i.desc}</p><div class="row"><span class="price">${money(i.price)}</span><button class="add" data-id="${i.id}">Add +</button></div></article>`).join('');
 document.querySelectorAll('.add').forEach(b=>b.onclick=()=>{const id=+b.dataset.id;basket.set(id,(basket.get(id)||0)+1);renderBasket();});}
function renderBasket(){let count=0,total=0,html='';
 for(const[id,qty]of basket){const i=MENU.find(x=>x.id===id);count+=qty;total+=i.price*qty;
  html+=`<div class="bitem"><div><b>${i.name}</b><br><small>${money(i.price)} each</small></div><div class="qty"><button data-dec="${id}">−</button> ${qty} <button data-inc="${id}">+</button></div><b>${money(i.price*qty)}</b></div>`;}
 $('basketItems').innerHTML=html||'<p class="note">Your basket is empty. Add something tasty from the menu.</p>';
 $('basketCount').textContent=count;$('basketTotal').textContent=money(total);
 document.querySelectorAll('[data-inc]').forEach(b=>b.onclick=()=>{const id=+b.dataset.inc;basket.set(id,basket.get(id)+1);renderBasket();});
 document.querySelectorAll('[data-dec]').forEach(b=>b.onclick=()=>{const id=+b.dataset.dec;const q=basket.get(id)-1;q<=0?basket.delete(id):basket.set(id,q);renderBasket();});}
function openDrawer(o){$('drawer').classList.toggle('open',o);$('overlay').hidden=!o;$('drawer').setAttribute('aria-hidden',String(!o));}
$('basketBtn').onclick=()=>openDrawer(true);
$('closeDrawer').onclick=()=>openDrawer(false);
$('overlay').onclick=()=>openDrawer(false);
$('orderBtn').onclick=()=>{if(!basket.size){$('orderMsg').textContent='Add at least one item first.';return;}
 const ref='DEMO-'+Math.random().toString(36).slice(2,8).toUpperCase();
 $('orderMsg').innerHTML=`✅ Demo order <b>${ref}</b> received. In a real café site this would go to the kitchen or WhatsApp. No payment was taken.`;
 basket.clear();renderBasket();};
renderFilters();renderItems();renderBasket();