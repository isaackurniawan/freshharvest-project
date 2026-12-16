const products = [
  {id:1,name:"Bayam Hijau",category:"Sayuran Daun",price:8000,unit:"ikat",tag:"BEST SELLER",rating:"★ 4.9",image:"https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=700&q=85"},
  {id:2,name:"Wortel Organik",category:"Umbi-umbian",price:12000,unit:"500 gr",tag:"FRESH PICK",rating:"★ 5.0",image:"https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=700&q=85"},
  {id:3,name:"Brokoli Hijau",category:"Sayuran Daun",price:18000,unit:"250 gr",tag:"ORGANIC",rating:"★ 4.8",image:"https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=700&q=85"},
  {id:4,name:"Tomat Merah",category:"Sayuran Buah",price:10000,unit:"500 gr",tag:"FRESH PICK",rating:"★ 4.9",image:"https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=700&q=85"},
  {id:5,name:"Paprika Mix",category:"Sayuran Buah",price:22000,unit:"250 gr",tag:"POPULAR",rating:"★ 4.9",image:"https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=700&q=85"},
  {id:6,name:"Selada Keriting",category:"Sayuran Daun",price:9000,unit:"ikat",tag:"FRESH PICK",rating:"★ 4.8",image:"https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?auto=format&fit=crop&w=700&q=85"},
  {id:7,name:"Kentang Dieng",category:"Umbi-umbian",price:15000,unit:"1 kg",tag:"LOCAL FARM",rating:"★ 4.9",image:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=700&q=85"},
  {id:8,name:"Mentimun Segar",category:"Sayuran Buah",price:7000,unit:"500 gr",tag:"FRESH PICK",rating:"★ 4.7",image:"https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=700&q=85"}
];
const rupiah = value => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
let cart = JSON.parse(localStorage.getItem("freshharvest-cart") || "[]");
let activeCategory = "Semua";
const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const toast = document.getElementById("toast");

function renderProducts(){
  const term = document.getElementById("productSearch").value.trim().toLowerCase();
  const filtered = products.filter(p => (activeCategory==="Semua" || p.category===activeCategory) && p.name.toLowerCase().includes(term));
  productGrid.innerHTML = filtered.map(p => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://placehold.co/600x500/eaf0e8/315b42?text=Fresh+Vegetable'">
        <span class="product-tag">${p.tag}</span>
        <button class="quick-add" data-add="${p.id}" aria-label="Tambah ${p.name} ke keranjang">+</button>
      </div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-bottom"><span class="product-price">${rupiah(p.price)} <span class="product-unit">/ ${p.unit}</span></span><span class="product-rating">${p.rating}</span></div>
      </div>
    </article>`).join("");
  document.getElementById("emptyState").classList.toggle("hidden",filtered.length!==0);
}
function saveCart(){localStorage.setItem("freshharvest-cart",JSON.stringify(cart));renderCart()}
function addToCart(id){
  const item=cart.find(x=>x.id===id);
  if(item)item.qty++;else cart.push({id,qty:1});
  saveCart();showToast("Produk berhasil ditambahkan ke keranjang.");
}
function changeQty(id,delta){
  const item=cart.find(x=>x.id===id);if(!item)return;
  item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);
  saveCart();
}
function removeItem(id){cart=cart.filter(x=>x.id!==id);saveCart();showToast("Produk dihapus dari keranjang.")}
function renderCart(){
  const count=cart.reduce((sum,x)=>sum+x.qty,0);
  const total=cart.reduce((sum,x)=>{const p=products.find(p=>p.id===x.id);return sum+(p?p.price*x.qty:0)},0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("cartItems").innerHTML=cart.map(x=>{
    const p=products.find(p=>p.id===x.id);if(!p)return "";
    return `<div class="cart-item"><img src="${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><p>${rupiah(p.price)} / ${p.unit}</p><div class="quantity-control"><button data-qty="${p.id}" data-delta="-1" aria-label="Kurangi">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Tambah">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Hapus ${p.name}">×</button></div>`;
  }).join("");
  document.getElementById("cartSubtotal").textContent=rupiah(total);
  document.getElementById("checkoutTotal").textContent=rupiah(total);
  document.getElementById("cartEmpty").classList.toggle("hidden",count>0);
  document.getElementById("cartFooter").classList.toggle("hidden",count===0);
}
function openCart(){cartDrawer.classList.add("open");cartBackdrop.classList.add("show");cartDrawer.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeCart(){cartDrawer.classList.remove("open");cartBackdrop.classList.remove("show");cartDrawer.setAttribute("aria-hidden","true");document.body.style.overflow=""}
let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400)}

document.getElementById("categoryList").addEventListener("click",e=>{
  const btn=e.target.closest("[data-category]");if(!btn)return;
  activeCategory=btn.dataset.category;
  document.querySelectorAll(".category-chip").forEach(x=>x.classList.toggle("active",x===btn));renderProducts();
});
document.getElementById("productSearch").addEventListener("input",renderProducts);
productGrid.addEventListener("click",e=>{const btn=e.target.closest("[data-add]");if(btn)addToCart(Number(btn.dataset.add))});
document.getElementById("cartItems").addEventListener("click",e=>{
  const qty=e.target.closest("[data-qty]");const remove=e.target.closest("[data-remove]");
  if(qty)changeQty(Number(qty.dataset.qty),Number(qty.dataset.delta));
  if(remove)removeItem(Number(remove.dataset.remove));
});
document.getElementById("cartOpen").addEventListener("click",e=>{e.preventDefault();openCart()});
document.getElementById("cartClose").addEventListener("click",closeCart);
cartBackdrop.addEventListener("click",closeCart);
document.getElementById("continueShopping").addEventListener("click",closeCart);
document.getElementById("checkoutButton").addEventListener("click",()=>{
  if(!cart.length)return;
  closeCart();document.getElementById("checkoutModal").classList.remove("hidden");
  document.getElementById("checkoutForm").classList.remove("hidden");document.getElementById("orderSuccess").classList.add("hidden");
});
document.getElementById("checkoutClose").addEventListener("click",()=>document.getElementById("checkoutModal").classList.add("hidden"));
document.getElementById("checkoutModal").addEventListener("click",e=>{if(e.target.id==="checkoutModal")e.currentTarget.classList.add("hidden")});
document.getElementById("checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();document.getElementById("checkoutForm").classList.add("hidden");document.getElementById("orderSuccess").classList.remove("hidden");cart=[];saveCart();
});
document.getElementById("successClose").addEventListener("click",()=>document.getElementById("checkoutModal").classList.add("hidden"));
document.getElementById("newsletterForm").addEventListener("submit",e=>{
  e.preventDefault();document.getElementById("newsletterMessage").textContent="Terima kasih! Ini adalah simulasi formulir newsletter.";e.target.reset();
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("searchToggle").addEventListener("click",()=>{document.getElementById("products").scrollIntoView({behavior:"smooth"});setTimeout(()=>document.getElementById("productSearch").focus(),450)});
renderProducts();renderCart();
