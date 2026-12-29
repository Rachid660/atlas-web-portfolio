const PITCHES=[
 {id:'five',name:'5-a-Side Pitch',desc:'Artificial turf · floodlights · changing rooms',price:120},
 {id:'seven',name:'7-a-Side Pitch',desc:'Larger turf · floodlights · referee on request',price:180},
 {id:'indoor',name:'Indoor Arena',desc:'All-weather hall · premium surface · seating',price:240}];
const TIMES=['08:00','10:00','12:00','14:00','16:00','18:00','20:00','22:00'];
const state={pitch:null,date:'',time:'',hours:1};
const $=id=>document.getElementById(id);
const money=n=>n.toFixed(0)+' MAD';
function bookedSlots(date,pitchId){ // deterministic demo availability
 if(!date||!pitchId)return new Set();
 let h=0;const s=date+pitchId;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;
 return new Set([TIMES[h%TIMES.length],TIMES[(h>>3)%TIMES.length]]);}
function renderPitches(){$('pitches').innerHTML=PITCHES.map(p=>
 `<button class="pitch ${state.pitch===p.id?'active':''}" data-id="${p.id}"><b>${p.name}</b><span>${p.desc}</span><span class="price">${money(p.price)} / hour</span></button>`).join('');
 document.querySelectorAll('.pitch').forEach(b=>b.onclick=()=>{state.pitch=b.dataset.id;state.time='';render();});}
function renderSlots(){const taken=bookedSlots(state.date,state.pitch);
 $('slots').innerHTML=TIMES.map(t=>`<button class="slot ${state.time===t?'active':''}" data-t="${t}" ${taken.has(t)?'disabled':''}>${t}${taken.has(t)?' · booked':''}</button>`).join('');
 document.querySelectorAll('.slot:not(:disabled)').forEach(b=>b.onclick=()=>{state.time=b.dataset.t;render();});}
function total(){const p=PITCHES.find(x=>x.id===state.pitch);return p?p.price*state.hours:0;}
function render(){renderPitches();renderSlots();
 const p=PITCHES.find(x=>x.id===state.pitch);
 $('sPitch').textContent=p?p.name:'—';
 $('sDate').textContent=state.date?new Date(state.date+'T00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'}):'—';
 $('sTime').textContent=state.time||'—';
 $('sDur').textContent=state.hours+' hour'+(state.hours>1?'s':'');
 $('sTotal').textContent=p?money(total()):'—';
 $('confirm').disabled=!(state.pitch&&state.date&&state.time);}
const dateInput=$('date');dateInput.min=new Date().toISOString().slice(0,10);
dateInput.onchange=()=>{state.date=dateInput.value;state.time='';render();};
document.querySelectorAll('.dur button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('.dur button').forEach(x=>x.classList.remove('active'));
 b.classList.add('active');state.hours=parseFloat(b.dataset.h);render();});
$('confirm').onclick=()=>{
 const p=PITCHES.find(x=>x.id===state.pitch);
 const ref='DEMO-'+Math.random().toString(36).slice(2,8).toUpperCase();
 const booking={ref,pitch:p.name,date:state.date,time:state.time,hours:state.hours,total:total(),name:$('name').value.trim()||'Guest team'};
 const saved=JSON.parse(localStorage.getItem('atlasArenaBookings')||'[]');saved.push(booking);
 localStorage.setItem('atlasArenaBookings',JSON.stringify(saved));
 const msg=`Hello Atlas Arena, I would like to book the ${booking.pitch} on ${booking.date} at ${booking.time} for ${booking.hours} hour(s). Name: ${booking.name}. Total: ${money(booking.total)}. Ref: ${ref}`;
 $('result').hidden=false;
 $('result').innerHTML=`<strong>✅ Demo booking confirmed</strong><br>Reference: <b>${ref}</b><br>${booking.pitch} · ${booking.date} at ${booking.time} · ${money(booking.total)}<br><small>Saved in your browser. This is a demo — no real reservation was made.</small><textarea rows="4" readonly>${msg}</textarea><button id="copyMsg">Copy WhatsApp message</button>`;
 $('copyMsg').onclick=async e=>{try{await navigator.clipboard.writeText(msg);e.target.textContent='Copied ✓';}catch{}};};
render();