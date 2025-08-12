document.addEventListener('DOMContentLoaded', updateCartDisplay);

// Update tampilan keranjang
function updateCartDisplay() {
  const cart = JSON.parse(localStorage.getItem('cartItems')) || [];
  const container = document.getElementById('cart-container');
  container.innerHTML = '';

  if (cart.length === 0) {
    container.innerHTML = '<p class="text-gray-500">No items in cart.</p>';
    updateSummary(0);
    return;
  }

  let subtotal = 0;

  cart.forEach((item, index) => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'flex bg-white p-4 mb-4 rounded shadow items-center space-x-4';

    const totalItemPrice = item.price * item.quantity;
    subtotal += totalItemPrice;

    itemDiv.innerHTML = `
      <input type="checkbox" class="select-item-checkbox" data-index="${index}">
      <img src="${item.image}" alt="${item.name}" class="w-24 h-24 object-contain rounded border">
      <div class="flex-1">
        <h2 class="font-semibold text-lg">${item.name}</h2>
        <p class="text-gray-600">Price: $${item.price.toFixed(2)}</p>

      <div class="flex items-center justify-between mt-1">
        <div class="flex items-center space-x-2">
          <label for="qty-${index}" class="text-sm">Qty:</label>
          <input type="number" id="qty-${index}" min="1" value="${item.quantity}" 
            class="w-16 border border-gray-300 rounded px-2 py-1 text-sm">
        </div>
        <button data-index="${index}" class="remove-btn text-red-500 text-sm underline">Remove</button>
      </div>

    `;

    container.appendChild(itemDiv);
  });

  // Event: Remove
  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = e.target.getAttribute('data-index');
      removeItem(index);
    });
  });

  // Event: Quantity update
  cart.forEach((item, index) => {
    const qtyInput = document.getElementById(`qty-${index}`);
    qtyInput.addEventListener('change', (e) => {
      const newQty = parseInt(e.target.value);
      if (newQty > 0) {
        updateQuantity(index, newQty);
      } else {
        e.target.value = item.quantity;
      }
    });
  });

  // Pasang event ke checkbox dan update summary awal
  setupCheckboxListeners();
  updateSummaryFromSelected();
}

// Hapus item
function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem('cartItems')) || [];
  cart.splice(index, 1);
  localStorage.setItem('cartItems', JSON.stringify(cart));
  updateCartDisplay();
}

// Update qty
function updateQuantity(index, newQty) {
  let cart = JSON.parse(localStorage.getItem('cartItems')) || [];
  cart[index].quantity = newQty;
  localStorage.setItem('cartItems', JSON.stringify(cart));
  updateCartDisplay();
}

// Update ringkasan harga
function updateSummary(subtotal) {
  const vat = subtotal * 0.11;
  const total = subtotal + vat;

  document.getElementById('subtotal-amount').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('vat-amount').textContent = `$${vat.toFixed(2)}`;
  document.getElementById('total-amount').textContent = `$${total.toFixed(2)}`;
}

// Hitung ulang berdasarkan checkbox yang dicentang
function updateSummaryFromSelected() {
  const cart = JSON.parse(localStorage.getItem('cartItems')) || [];
  const checkboxes = document.querySelectorAll('.select-item-checkbox');
  let subtotal = 0;

  checkboxes.forEach((checkbox) => {
    if (checkbox.checked) {
      const index = parseInt(checkbox.getAttribute('data-index'));
      const item = cart[index];
      subtotal += item.price * item.quantity;
    }
  });

  updateSummary(subtotal);
}

// Pasang event listener ke checkbox
function setupCheckboxListeners() {
  const checkboxes = document.querySelectorAll('.select-item-checkbox');
  checkboxes.forEach((checkbox) => {
    checkbox.addEventListener('change', updateSummaryFromSelected);
  });
}

// Event checkout
document.getElementById('checkout-btn').addEventListener('click', () => {
  const cart = JSON.parse(localStorage.getItem("cartItems")) || [];

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const checkboxes = document.querySelectorAll('.select-item-checkbox');
  const selectedIndexes = [];

  checkboxes.forEach((checkbox) => {
    if (checkbox.checked) {
      selectedIndexes.push(parseInt(checkbox.getAttribute('data-index')));
    }
  });

  if (selectedIndexes.length === 0) {
    alert("Please select at least one item to checkout.");
    return;
  }

  let subtotal = 0;
  selectedIndexes.forEach(index => {
    const item = cart[index];
    subtotal += item.price * item.quantity;
  });

  const vat = subtotal * 0.11;
  const total = subtotal + vat;

  window.location.href = "checkout.html"
});
 