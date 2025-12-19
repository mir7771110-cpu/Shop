document.addEventListener("DOMContentLoaded",()=>{

// ======= MAHSULOTLAR 30 TA =======
const products=[
 {id:1,name:"Samsung S22",price:7500000,cat:"telefon",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzbRyOqKCfsMaW-hm3Li2ocY1xml6iGcdxOw&s"},
 {id:2,name:"Redmi Note 12",price:3200000,cat:"telefon",img:"https://olcha.uz/image/700x700/products/Lqn3Bt1Fs2wKpAvRnQRIXxGQ4FqZIGBkw2ORJLX9kCYw2xTUzhIJ6RAS9sr4.jpg"},
 {id:3,name:"iPhone 13",price:9000000,cat:"telefon",img:"https://cdn.mediapark.uz/imgs/fe093ac2-bcd0-46c5-b7e9-5db5e9597181_Artboard-11300.webp"},
 {id:4,name:"Samsung A54",price:4200000,cat:"telefon",img:"https://images.samsung.com/is/image/samsung/p6pim/hk_en/sm-a5460zwdtgy/gallery/hk-en-galaxy-a54-5g-sm-a546-sm-a5460zwdtgy-535985905?$Q90_1248_936_F_PNG$"},
 {id:5,name:"Redmi 10",price:2200000,cat:"telefon",img:"https://tezz.uz/uploads/images/product/594/thumbs/216520-10501050.jpeg"},
 {id:6,name:"MacBook Air",price:14000000,cat:"noutbuk",img:"https://cdn.mediapark.uz/imgs/fd028083-535b-4dea-a710-7a380e8689a8.webp"},
 {id:7,name:"Lenovo ThinkPad",price:9200000,cat:"noutbuk",img:"https://nout.uz/wp-content/uploads/2025/11/113.png"},
 {id:8,name:"HP Pavilion",price:8500000,cat:"noutbuk",img:"https://cdn.flymart.uz/file/hub/file/2024/8/23/2l2ohML5IrxFfBwZaUtaOltxp8A.jpg"},
 {id:9,name:"Dell Inspiron",price:8800000,cat:"noutbuk",img:"https://maxcom.uz/storage/product/PMbVO84Fx2H9fFx4zoMs3V04mfbIWSsE15neUTH2.jpeg"},
 {id:10,name:"Acer Aspire 5",price:7800000,cat:"noutbuk",img:"https://nout.uz/wp-content/uploads/2024/11/291.png"},
 {id:11,name:"Klaviatura",price:450000,cat:"aksessuar",img:"https://api.idea.uz/storage/products/August2023/2UzyPLqHtY1k9h6PDUgh.png"},
 {id:12,name:"Sichqoncha",price:120000,cat:"aksessuar",img:"https://www.redragon.in/cdn/shop/files/Main_d733c563-7c27-4ed4-a778-c8860fdb26a5.png?v=1748945785&width=2048"},
 {id:13,name:"Bluetooth Quloqchin",price:350000,cat:"aksessuar",img:"https://tovar.uz/images/company/444/tovar/95468/o_643fba530d6fa.jpg"},
 {id:14,name:"AirPods",price:1800000,cat:"aksessuar",img:"https://castore.uz/upload/iblock/21f/n3ik5lagbxqzk61n9g3a05juic2tvl65/besprovodnye-naushniki-airpods-pro-2nd-generation-mtjv3ru-a.webp"},
 {id:15,name:"Powerbank",price:300000,cat:"aksessuar",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS9FtBcm6d64T6rw1QHlG8xNf9h5pHPaxsFw&s"},
 {id:16,name:"USB Flash 64GB",price:90000,cat:"aksessuar",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTT0U4JuLGbBdjxLh_EnrEq0GxzmeCly4UjPQ&s"},
 {id:17,name:"Smart Soat",price:600000,cat:"texnika",img:"https://cdn.mediapark.uz/imgs/9641bab1-a293-4fba-b295-4dd850a6b755_Artboard-1.webp"},
 {id:18,name:"Monitor 24",price:1900000,cat:"texnika",img:"https://i5.walmartimages.com/seo/Sceptre-24-Curved-1920x1080-HDMI-VGA-75Hz-8ms-HD-LED-Monitors-C248W-1920RN_ed810586-33b7-4033-942a-26aee52394a1_2.855b4fdc099f85992b7d2a16d1444d38.jpeg"},
 {id:19,name:"Printer",price:2300000,cat:"texnika",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS40SmKIJfnOVsNd1hBsEJWbCanHIHXKZmGfg&s"},
 {id:20,name:"Wi-Fi Router",price:500000,cat:"texnika",img:"https://i.pcmag.com/imagery/roundups/03e8rgj9ICmR8tMQJQ74SXy-19..v1739463555.jpg"},
 {id:21,name:"Web Camera",price:400000,cat:"texnika",img:"https://maxcom.uz/storage/product/thumb/SiuhbyTyAseChSJ9NdhCNApE9LLo588tHI9G5WtJ.png"},
 {id:22,name:"Projector",price:3200000,cat:"texnika",img:"https://media.wired.com/photos/629feede5da297afa9ff5e6f/master/pass/Home-Theater-Gear-GettyImages-95781853.jpg"},
 {id:23,name:"iPad",price:6200000,cat:"texnika",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVwsuS4HP8f0js1RojxcMepk1GNV6ZTTJdCg&s"},
 {id:24,name:"SSD 1TB",price:950000,cat:"aksessuar",img:"https://neostar.uz/upload/iblock/7ba/38x7so7032d6xirv8esz8mspza45dsdq.jpg"},
 {id:25,name:"External HDD",price:1200000,cat:"aksessuar",img:"https://www.minitool.com/images/uploads/2019/06/external-hard-disk-1.png"},
 {id:26,name:"Gaming Chair",price:2100000,cat:"texnika",img:"https://www.greensoul.online/cdn/shop/files/r1.jpg?v=1756712404&width=1080"},
 {id:27,name:"Microphone",price:700000,cat:"texnika",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBIZDXWswZChworwG1oskRv0RTPCNfj2e8jg&s"},
 {id:28,name:"Speaker",price:650000,cat:"texnika",img:"https://m.media-amazon.com/images/I/81oRzXfs2zL._AC_UF894,1000_QL80_.jpg"},
 {id:29,name:"Scanner",price:1700000,cat:"texnika",img:"https://www.xeroxscanners.com/wp-content/uploads/2024/04/D35wn_img1-1.jpg"},
 {id:30,name:"Graphics Tablet",price:1400000,cat:"texnika",img:"https://microless.com/cdn/products/5ab2dcec1c0f7677bc94b03e0bb9cda1-hi.jpg"}
];

const box=document.getElementById("products");
const search=document.getElementById("search");
const count=document.getElementById("cart-count");
let cart=JSON.parse(localStorage.getItem("cart"))||[];

// ===== TOAST =====
let toast=document.createElement("div");
toast.id="toast";
document.body.appendChild(toast);
function showToast(msg){
 toast.textContent=msg;
 toast.style.display="block";
 setTimeout(()=>{toast.style.display="none"},1500);
}

// ===== RENDER PRODUCTS =====
function render(arr=products){
 box.innerHTML="";
 arr.forEach(p=>{
  let badge="";
  if(p.id%5===0) badge='<div class="badge">Chegirma</div>';
  box.innerHTML+=`
   <div class="card">
    ${badge}
    <img src="${p.img}">
    <h4>${p.name}</h4>
    <p>${p.price.toLocaleString()} so\'m</p>
    <button onclick="addToCart(${p.id})">🛒 Savatga qo\'shish</button>
   </div>`;
 });
}

// ===== ADD TO CART =====
window.addToCart=id=>{
 const item=cart.find(x=>x.id===id);
 if(item) item.qty++;
 else cart.push({id,qty:1});
 localStorage.setItem("cart",JSON.stringify(cart));
 count.textContent=cart.reduce((a,b)=>a+b.qty,0);
 showToast("Mahsulot savatga qo'shildi!");
}

// ===== FILTER =====
window.filterCat=c=>{
 if(c==="all") render();
 else render(products.filter(p=>p.cat===c));
}

// ===== SEARCH =====
if(search){
 search.oninput=e=>{
  const v=e.target.value.toLowerCase();
  render(products.filter(p=>p.name.toLowerCase().includes(v)));
 }
}

// ===== DARK MODE =====
const darkBtn=document.getElementById("dark-mode-toggle");
darkBtn.addEventListener("click",()=>{
 document.body.classList.toggle("dark");
 localStorage.setItem("dark",document.body.classList.contains("dark"));
});
if(localStorage.getItem("dark")==="true") document.body.classList.add("dark");

// ===== INITIAL =====
render();
count.textContent=cart.reduce((a,b)=>a+b.qty,0);
});
