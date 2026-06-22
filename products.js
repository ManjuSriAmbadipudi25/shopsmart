async function loadProducts(){

const response =
await fetch("data/products.json");

const products =
await response.json();

const container =
document.getElementById("product-container");

products.forEach(product=>{

container.innerHTML += `
<div class="card">
<img src="${product.image}">
<h3>${product.name}</h3>
<p>₹${product.price}</p>
</div>
`;

});

}

loadProducts();
document
.getElementById("search")
.addEventListener("keyup",function(){

let value =
this.value.toLowerCase();

let cards =
document.querySelectorAll(".card");

cards.forEach(card=>{

card.style.display=
card.innerText
.toLowerCase()
.includes(value)
? "block"
: "none";

});

});