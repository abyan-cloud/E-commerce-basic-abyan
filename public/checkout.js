document.addEventListener("DOMContentLoaded", function () {
  const isBuyNow = localStorage.getItem("isBuyNow") === "true";
  const orderItemsContainer = document.getElementById("order-items");

  // Ambil data
  const checkoutData = isBuyNow
    ? [JSON.parse(localStorage.getItem("checkoutItems"))]
    : JSON.parse(localStorage.getItem("cartItems")) || [];

  const subtotalEl = document.getElementById("subtotal-amount");
  const vatEl = document.getElementById("vat-amount");
  const totalEl = document.getElementById("total-amount");

  let subtotal = 0;

  // Tampilkan daftar produk dan hitung subtotal
  checkoutData.forEach(item => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    if (orderItemsContainer) {
      const itemRow = document.createElement("div");
      itemRow.classList.add("flex", "justify-between", "text-sm", "text-gray-800");
      itemRow.innerHTML = `
        <span>${item.name} (x${item.quantity})</span>
        <span>$${itemTotal.toFixed(2)}</span>
      `;
      orderItemsContainer.appendChild(itemRow);
    }
  });

  const vat = subtotal * 0.11;
  const total = subtotal + vat;

  // Tampilkan ke elemen HTML
  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (vatEl) vatEl.textContent = `$${vat.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;

  // Tombol Place Order
  const placeOrderBtn = document.querySelector("button.bg-green-600");
  if (placeOrderBtn) {
    placeOrderBtn.addEventListener("click", () => {
      if (checkoutData.length === 0) {
        alert("Tidak ada item yang dipesan.");
        return;
      }

      alert("Pesanan Anda berhasil diproses!");
      if (isBuyNow) {
        localStorage.removeItem("checkoutItems");
        localStorage.removeItem("isBuyNow");
      } else {
        localStorage.removeItem("cartItems");
      }

      window.location.href = "homepage.html";
    });
  }
});
