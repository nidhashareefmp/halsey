// --- Dummy product data ---
const products = [
  { id: 1, name: "Halsey Noir", price: 120, image: "https://via.placeholder.com/250" },
  { id: 2, name: "Perfumo Luxe", price: 150, image: "https://via.placeholder.com/250" },
  { id: 3, name: "Halsey Bloom", price: 99, image: "https://via.placeholder.com/250" }
];

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// --- Display products on home page ---
const productList = document.getElementById("product-list");
if (productList) {
  products.forEach(p => {
    productList.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card h-100 text-center">
          <img src="${p.image}" class="card-img-top" alt="${p.name}">
          <div class="card-body">
            <h5>${p.name}</h5>
            <p>$${p.price}</p>
            <button class="btn btn-outline-danger btn-wishlist" onclick="addToWishlist(${p.id})">❤️ Wishlist</button>
            <button class="btn btn-outline-primary btn-cart" onclick="addToCart(${p.id})">🛒 Add to Cart</button>
          </div>
        </div>
      </div>`;
  });
}

// --- Add to Wishlist ---
function addToWishlist(id) {
  const product = products.find(p => p.id === id);
  if (!wishlist.find(p => p.id === id)) wishlist.push(product);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  alert(`${product.name} added to Wishlist!`);
}

// --- Add to Cart ---
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!cart.find(p => p.id === id)) cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to Cart!`);
}

// --- Display Wishlist ---
const wishlistItems = document.getElementById("wishlist-items");
if (wishlistItems) {
  wishlist.forEach(p => {
    wishlistItems.innerHTML += `
      <div class="col-md-4 mb-3">
        <div class="card text-center">
          <img src="${p.image}" class="card-img-top" alt="${p.name}">
          <div class="card-body">
            <h5>${p.name}</h5>
            <p>$${p.price}</p>
          </div>
        </div>
      </div>`;
  });
}

// --- Display Cart ---
const cartItems = document.getElementById("cart-items");
if (cartItems) {
  let total = 0;
  cart.forEach(p => {
    total += p.price;
    cartItems.innerHTML += `
      <div class="col-md-4 mb-3">
        <div class="card text-center">
          <img src="${p.image}" class="card-img-top" alt="${p.name}">
          <div class="card-body">
            <h5>${p.name}</h5>
            <p>$${p.price}</p>
          </div>
        </div>
      </div>`;
  });
  cartItems.innerHTML += `<h4 class="mt-4 text-end">Total: $${total}</h4>`;
}

function checkout() {
  alert("Thank you for your purchase!");
  localStorage.removeItem("cart");
  window.location.href = "index.html";
}
