const products = [
  {id:1,name:"Gold Ring",price:500,img:"goldring.png"},
  {id:2,name:"Diamond Ring",price:1500,img:"diamondring.png"},
  {id:3,name:"Necklace",price:2000,img:"image.png"},
  {id:4,name:"Bracelet",price:800,img:"image1.png"},
  {id:5,name:"Earrings",price:600,img:"image3.png"},
  {id:6,name:"Silver Ring",price:300,img:"image4.png"},
  {id:7,name:"Platinum Ring",price:2500,img:"image5.png"},
  {id:8,name:"Pendant",price:700,img:"image6.png"},
  {id:9,name:"Anklet",price:400,img:"image7.png"},
  {id:10,name:"Choker",price:1800,img:"image8.png"},
  {id:11,name:"Mangalsutra",price:2200,img:"image9.png"},
  {id:12,name:"Nose Ring",price:350,img:"image10.png"},
  {id:13,name:"Toe Ring",price:200,img:"image11.png"},
  {id:14,name:"Pearl Necklace",price:2700,img:"image12.png"},
  {id:15,name:"Gemstone Ring",price:1200,img:"image14.png"},
  {id:16,name:"Cuff Bracelet",price:900,img:"image15.png"},
  {id:17,name:"Stud Earrings",price:500,img:"image16.png"},
  {id:18,name:"Drop Earrings",price:750,img:"image17.png"},
  {id:19,name:"Layered Necklace",price:1600,img:"image18.png"},
  {id:20,name:"Charm Bracelet",price:1100,img:"image19.png"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts(){
  const list = document.getElementById("product-list");
  list.innerHTML = products.map(p => `
    <div class="card">
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join("");
}

function addToCart(id){
  const product = products.find(p=>p.id===id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart");
  displayCart();
}

function displayCart(){
  const cartDiv = document.getElementById("cart-items");
  cartDiv.innerHTML = cart.map(item => `
    <div class="card">
      <h3>${item.name}</h3>
      <p>₹${item.price}</p>
    </div>
  `).join("");
}

displayProducts();
displayCart();


function displayCart(){
  const cartDiv = document.getElementById("cart-items");

  if(cart.length === 0){
    cartDiv.innerHTML = "<h3>Your cart is empty 🛒</h3>";
    return;
  }

  cartDiv.innerHTML = cart.map(item => `
    <div class="card cart-card">
      <img src="${item.img}" class="cart-img">
      <div>
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
      </div>
    </div>
  `).join("");
}