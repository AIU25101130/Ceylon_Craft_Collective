// Array to store items in the cart
let cart = [];

// 1. Add product to cart
function addToCart(name, price) {
  // Check if product is already in cart
  let existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name: name, price: price, quantity: 1 });
  }

  updateCartDisplay();
}

// 2. Change product quantity (+1 or -1)
function changeQuantity(index, change) {
  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1); // Remove if quantity becomes 0
  }

  updateCartDisplay();
}

// 3. Remove product from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartDisplay();
}

// 4. Update Cart HTML & Calculate Total Price
function updateCartDisplay() {
  let cartContainer = document.getElementById("cart-items");
  let totalElement = document.getElementById("cart-total");
  let countElement = document.getElementById("cart-count");

  cartContainer.innerHTML = "";
  let total = 0;
  let itemCount = 0;

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cart.forEach((item, index) => {
      let itemTotal = item.price * item.quantity;
      total += itemTotal;
      itemCount += item.quantity;

      cartContainer.innerHTML += `
        <div class="cart-row">
          <span><strong>${item.name}</strong> (RM ${item.price.toFixed(2)})</span>
          <div>
            <button class="qty-btn" onclick="changeQuantity(${index}, -1)">-</button>
            <span>${item.quantity}</span>
            <button class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
            <span> = RM ${itemTotal.toFixed(2)}</span>
            <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
          </div>
        </div>
      `;
    });
  }

  totalElement.textContent = total.toFixed(2);
  countElement.textContent = itemCount;
}

// 5. Checkout Form Validation & Simulated Order
document.getElementById("checkout-form").addEventListener("submit", function(event) {
  event.preventDefault(); // Stop page reload

  let name = document.getElementById("cust-name").value.trim();
  let email = document.getElementById("cust-email").value.trim();
  let address = document.getElementById("cust-address").value.trim();
  let messageBox = document.getElementById("order-message");

  if (cart.length === 0) {
    messageBox.style.color = "red";
    messageBox.textContent = "Please add at least one product to your cart before ordering.";
    return;
  }

  if (name === "" || email === "" || address === "") {
    messageBox.style.color = "red";
    messageBox.textContent = "Please fill in all checkout fields.";
    return;
  }

  messageBox.style.color = "#2e6f40";
  messageBox.textContent = `Thank you, ${name}! Your order has been placed successfully. Confirmation sent to ${email}.`;

  // Clear cart and form
  cart = [];
  updateCartDisplay();
  document.getElementById("checkout-form").reset();
});

// 6. Contact Form Validation
document.getElementById("contact-form").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("contact-name").value.trim();
  let email = document.getElementById("contact-email").value.trim();
  let msg = document.getElementById("contact-msg").value.trim();
  let contactBox = document.getElementById("contact-message");

  if (name === "" || email === "" || msg === "") {
    contactBox.style.color = "red";
    contactBox.textContent = "Please complete all fields before sending.";
    return;
  }

  contactBox.style.color = "#2e6f40";
  contactBox.textContent = `Thanks, ${name}! We received your message and will reply soon.`;
  document.getElementById("contact-form").reset();
});