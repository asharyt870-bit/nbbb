const WA='923191395335';
let cart={};try{cart=JSON.parse(localStorage.getItem('alwaan')||'{}')}catch(e){}
const page=document.body.dataset.page,app=document.getElementById('app');
const rs=p=>p.p?'Rs '+p.p.toLocaleString()+(p.u?' / '+p.u:''):'Ask for price';
const count=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const save=()=>{try{localStorage.setItem('alwaan',JSON.stringify(cart))}catch(e){}document.getElementById('n').textContent=count()};
const card=(p,i)=>`<div class="card"><img loading="lazy" src="${IMAGES[i]}" alt="${p.n}"><h3>${p.n}</h3><div class="price">${rs(p)}</div><button onclick="add(${i},this)">Add to cart</button></div>`;
const grid=c=>`<h2>${c}</h2><div class="grid">${PRODUCTS.map((p,i)=>p.c===c?card(p,i):'').join('')}</div>`;
function add(i,b){cart[i]=(cart[i]||0)+1;save();b.textContent='Added ✓'}
function qty(i,d){cart[i]+=d;if(cart[i]<1)delete cart[i];save();showCart()}
function showCart(){let total=0;const lines=Object.entries(cart).map(([i,q])=>{const p=PRODUCTS[i];total+=p.p*q;return `<div class="row"><span>${p.n}<br><small>${rs(p)}</small></span><span><button onclick="qty(${i},-1)">−</button> ${q} <button onclick="qty(${i},1)">+</button></span></div>`}).join('');
document.getElementById('list').innerHTML=lines?lines+`<div class="row"><b>Total</b><b>Rs ${total.toLocaleString()}</b></div><small>"Ask for price" items total mein shamil nahi.</small>`:'<p>Cart khali hai.</p>'}
function order(){const v=id=>document.getElementById(id).value.trim();
if(!count())return msg('Pehle koi item add karein.');if(!v('name')||!v('phone')||!v('addr'))return msg('Naam, phone aur address likhein.');
let t=0,s='Assalam o Alaikum, mera order:\n';for(const[i,q]of Object.entries(cart)){const p=PRODUCTS[i];t+=p.p*q;s+=`• ${p.n} x ${q}${p.u?' '+p.u:''} - ${p.p?'Rs '+p.p*q:'price batayein'}\n`}
s+=`Total: Rs ${t}\nNaam: ${v('name')}\nPhone: ${v('phone')}\nAddress: ${v('addr')}`;location.href=`https://wa.me/${WA}?text=${encodeURIComponent(s)}`}
const msg=t=>document.getElementById('msg').textContent=t;
const link=(f,n,k)=>`<a href="${f}.html"${page===k?' class="on"':''}>${n}</a>`;
const head=`<div class="top"><span>Freshly Made | Premium Quality | Since Forever</span><span><a href="tel:+923191395335">+92 319 1395335</a> <a href="tel:+923148024492">+92 314 8024492</a> <a href="https://www.instagram.com/alwaan.sweets">Instagram</a></span></div>
<header><a class="logo" href="index.html">الوان<small>ALWAAN</small></a><nav>${link('index','Home','home')}${link('shop','Shop All','shop')}${link('cakes','Cakes','Cakes')}${link('bakery','Bakery','Bread & Rusks|Biscuits & Pastries|Puffs & Donuts')}${link('savoury','Sandwiches','Sandwiches & Savoury')}${link('about','About','about')}${link('contact','Contact','contact')}</nav><div><a href="shop.html" aria-label="Search">🔍</a> <a href="cart.html">🛒 <span id="n">0</span></a> <a class="btn" href="https://wa.me/${WA}">Order on WhatsApp</a></div></header>`;
let body;
function find(q){q=q.toLowerCase();document.querySelectorAll('.card').forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(q))}
const cats=`<h2 class="line">Shop by Category</h2><div class="grid">${[['cakes','Cakes',0],['bakery','Bakery',23],['savoury','Sandwiches & Savoury',46]].map(([f,n,i])=>`<a class="card" href="${f}.html"><img src="${IMAGES[i]}" alt="${n}"><h3>${n}</h3></a>`).join('')}</div>`;
if(page==='home')body=`<section class="hero"><div><h1>A SLICE OF<br>HAPPINESS<br>AWAITS</h1><p>Life’s too short for anything but delicious desserts!</p><a class="btn" href="shop.html">Shop Now</a> <a class="btn alt" href="#cat">Explore Collection</a></div><div class="art"><img src="${IMAGES[0]}" alt="Alwaan cake"></div></section><div id="cat">${cats}</div>`;
else if(page==='shop')body=`<h2 class="line">Shop All</h2><div class="box"><input placeholder="Search products" oninput="find(this.value)"></div>${[...new Set(PRODUCTS.map(p=>p.c))].map(grid).join('')}`;
else if(page==='about')body=`<h2 class="line">About Alwaan</h2><div class="box center"><p>Alwaan Sweets & Bakers: fresh cakes, breads, biscuits, pastries, sandwiches aur savoury items.</p></div>${cats}`;
else if(page==='contact')body=`<h2 class="line">Contact Us</h2><div class="box center"><p><a href="tel:+923191395335">+92 319 1395335</a><br><a href="tel:+923148024492">+92 314 8024492</a></p><p>Plot A-130 Rafa-e-Aam Society, near UBL Bank<br>Shop G-21 Blue Line, Gohar Green City</p><a class="btn" href="https://wa.me/${WA}">WhatsApp</a></div>`;
else if(page==='cart')body=`<h2>Your Cart</h2><div class="box"><div id="list"></div><input id="name" placeholder="Naam"><input id="phone" type="tel" placeholder="Phone"><textarea id="addr" placeholder="Delivery address"></textarea><button onclick="order()">Order on WhatsApp</button><p id="msg"></p></div>`;
else body=page.split('|').map(grid).join('');
app.innerHTML=head+body+`<footer><p>WhatsApp: <a href="https://wa.me/923191395335">+92 319 1395335</a> · <a href="https://wa.me/923148024492">+92 314 8024492</a></p><p>Plot A-130 Rafa-e-Aam Society, near UBL Bank<br>Shop G-21 Blue Line, Gohar Green City</p><p><a href="https://www.instagram.com/alwaan.sweets">Instagram</a> · <a href="https://www.facebook.com/share/1AC7m7N8Ry/">Facebook</a></p></footer><a class="wa" href="https://wa.me/${WA}">💬</a>`;
save();if(page==='cart')showCart();