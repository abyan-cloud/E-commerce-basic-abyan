async function tampilkanDetailProduk() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    document.getElementById("detail-product").innerHTML = "<p>ID produk tidak ditemukan.</p>";
    return;
  }

  try {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    const product = await response.json();

    const container = document.getElementById("detail-product");
    container.innerHTML = `
      <div class="flex justify-between items-center bg-white p-6 rounded-lg shadow-md">
        <img src="${product.image}" class="w-1/3 h-auto object-contain mb-4">
        <div class="w-2/3 pl-6">
          <h1 class="text-2xl font-semibold mb-2">${product.title}</h1>
          <p class="text-sm text-gray-600 mb-4">${product.description}</p>

          <div class="flex items-center gap-x-6 text-sm mt-2">
            <h2 class="text-green-600 font-bold text-xl">Price: $${product.price}</h2>
            <p class="text-gray-500">Category: ${product.category}</p>
            <p class="text-gray-500">Rating: ${product.rating.rate} (${product.rating.count} reviews)</p>
          </div>

          <button 
            id="add-to-cart"
            class="bg-blue-600 text-white px-4 py-2 rounded mt-4"
            data-id="${product.id}"
            data-name="${product.title}"
            data-price="${product.price}"
            data-image="${product.image}"
          >
            Add to Cart
          </button>

          <button 
            id="buy-now"
            class="bg-green-600 text-white px-4 py-2 rounded mt-4 ml-4"
            data-id="${product.id}"
            data-name="${product.title}"
            data-price="${product.price}"
            data-image="${product.image}"
          >
            Buy Now
          </button>
        </div>
      </div>
    `;

    // Event listener tombol Add to Cart
    const addToCartButton = document.getElementById('add-to-cart');
    addToCartButton.addEventListener('click', () => {
      const id = addToCartButton.getAttribute('data-id');
      const name = addToCartButton.getAttribute('data-name');
      const price = parseFloat(addToCartButton.getAttribute('data-price'));
      const image = addToCartButton.getAttribute('data-image');

      const cartItem = { id, name, price, image, quantity: 1 };
      let cart = JSON.parse(localStorage.getItem('cartItems')) || [];

      const existingItem = cart.find(item => item.id.toString() === id.toString());
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push(cartItem);
      }

      localStorage.setItem('cartItems', JSON.stringify(cart));
      alert("ITEM KAMU SUDAH BERHASIL, TINGGAL CHECKOUT!");
    });

    // Event listener tombol Buy Now
    const buyNowButton = document.getElementById('buy-now');
    buyNowButton.addEventListener('click', () => {
      const id = buyNowButton.getAttribute('data-id');
      const name = buyNowButton.getAttribute('data-name');
      const price = parseFloat(buyNowButton.getAttribute('data-price'));
      const image = buyNowButton.getAttribute('data-image');

      const cartItem = { id, name, price, image, quantity: 1 };
      
        let cart = JSON.parse(localStorage.getItem('cartItems')) || [];
        cart.push(cartItem);
        localStorage.setItem('cartItems', JSON.stringify(cart));

      // Arahkan ke halaman checkout
      window.location.href = "checkout.html";
    });

  } catch (error) {
    console.error("Gagal memuat detail produk:", error);
    document.getElementById("detail-product").innerHTML = "<p>Gagal memuat detail produk.</p>";
  }
}

tampilkanDetailProduk();
