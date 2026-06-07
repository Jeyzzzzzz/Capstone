let cart = JSON.parse(localStorage.getItem("mekeniCart")) || [];

const foodImage = "https://images.unsplash.com/photo-1627662236973-f6408227a14f?auto=format&fit=crop&w=500&q=80";

function toggleMenu() {
  const nav = document.getElementById("navMenu");

  if (nav) {
    nav.classList.toggle("show");
  }
}

function saveCart() {
  localStorage.setItem("mekeniCart", JSON.stringify(cart));
}

function addToCart(name, price) {
  const item = cart.find(x => x.name === name);

  if (item) {
    item.qty++;
  } else {
    cart.push({
      name: name,
      price: price,
      qty: 1,
      img: foodImage
    });
  }

  saveCart();
  alert(name + " added to cart!");
}

function changeQty(index, value) {
  cart[index].qty += value;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

function getSubtotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function renderCart() {
  const cartBody = document.getElementById("cartBody");
  const subtotalText = document.getElementById("subtotalText");
  const deliveryText = document.getElementById("deliveryText");
  const totalText = document.getElementById("totalText");

  if (cartBody) {
    cartBody.innerHTML = "";

    if (cart.length === 0) {
      cartBody.innerHTML = "<tr><td colspan='5'>Your cart is empty.</td></tr>";
    } else {
      cart.forEach((item, index) => {
        cartBody.innerHTML += `
          <tr>
            <td>
              <div class="product-cell">
                <img class="thumb" src="${item.img}">
                <span>${item.name}</span>
              </div>
            </td>
            <td>
              <button class="small-btn" onclick="changeQty(${index}, -1)">-</button>
              ${item.qty}
              <button class="small-btn" onclick="changeQty(${index}, 1)">+</button>
            </td>
            <td>₱${item.price.toFixed(2)}</td>
            <td>₱${(item.price * item.qty).toFixed(2)}</td>
            <td>
              <button class="remove-btn" onclick="removeItem(${index})">🗑</button>
            </td>
          </tr>
        `;
      });
    }
  }

  const subtotal = getSubtotal();
  const delivery = subtotal > 0 ? 50 : 0;
  const total = subtotal + delivery;

  if (subtotalText) {
    subtotalText.textContent = "₱" + subtotal.toFixed(2);
  }

  if (deliveryText) {
    deliveryText.textContent = "₱" + delivery.toFixed(2);
  }

  if (totalText) {
    totalText.textContent = "₱" + total.toFixed(2);
  }
}

function searchFood() {
  const input = document.getElementById("searchInput");

  if (!input) {
    return;
  }

  const value = input.value.toLowerCase();
  const cards = document.querySelectorAll(".menu-card");

  cards.forEach(card => {
    const name = card.querySelector("h3").textContent.toLowerCase();

    if (name.includes(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

function showModal(id) {
  const modal = document.getElementById(id);

  if (modal) {
    modal.classList.add("show");
  }
}

function submitBooking() {
  showModal("bookingModal");
}

function placeOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  showModal("orderModal");

  cart = [];
  saveCart();
  renderCart();
}

renderCart();

function filterCategory(category, button) {
  const cards = document.querySelectorAll(".menu-card");
  const buttons = document.querySelectorAll(".category-row button");

  buttons.forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");

  cards.forEach(card => {
    if (category === "all" || card.dataset.category === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}