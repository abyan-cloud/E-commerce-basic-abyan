async function ambilData() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    const container = document.getElementById("data-product");

    if (!container) {
      console.warn("Elemen #data-product tidak ditemukan di HTML.");
      return;
    }

    container.classList.add("grid", "grid-cols-1", "md:grid-cols-2", "lg:grid-cols-3", "gap-6", "p-4");

    data.forEach((post) => {
      const postElement = document.createElement("div");
      postElement.className = "bg-white rounded-lg p-4 border border-gray-200";
      postElement.innerHTML = `
        <img src="${post.image}" class="w-full h-48 object-contain mb-4 cursor-pointer">
        <h1 class="text-lg font-semibold mb-2">${post.title}</h1>
        <p class="text-sm text-gray-600 mb-2">${post.description}</p>
        <h2 class="text-green-600 font-bold">Price: $${post.price}</h2>
        <p class="text-sm text-gray-500">Category: ${post.category}</p>
        <p class="text-sm text-gray-500">Rating: ${post.rating.rate} (${post.rating.count} reviews)</p>
        <button 
          class="add-to-cart bg-blue-500 text-white px-4 py-2 float-right rounded mt-4 hover:bg-blue-600"
          data-id="${post.id}"
          data-name="${post.title}"
          data-price="${post.price}"
          data-image="${post.image}"
        >
          Add to Cart
        </button>
      `;

      // Klik gambar ke detail
      const productImage = postElement.querySelector("img");
      productImage.addEventListener("click", () => {
        window.location.href = `detail.html?id=${post.id}`;
      });

      // Klik tombol Add to Cart
      const addToCartBtn = postElement.querySelector(".add-to-cart");
      addToCartBtn.addEventListener("click", () => {
        const id = addToCartBtn.getAttribute('data-id');
        const name = addToCartBtn.getAttribute('data-name');
        const price = parseFloat(addToCartBtn.getAttribute('data-price'));
        const image = addToCartBtn.getAttribute('data-image');

        const cartItem = { id, name, price, image, quantity: 1 };
        let cart = JSON.parse(localStorage.getItem('cartItems')) || [];

        const existingItem = cart.find(item => item.id === id);
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          cart.push(cartItem);
        }

        localStorage.setItem('cartItems', JSON.stringify(cart));
        alert("TELAH DITAMBAHKAN KE KERANJANG BELANJA!");
      });

      container.appendChild(postElement);
    });

    console.log("Data yang diambil:", data);
  } catch (error) {
    console.error("Data Error:", error);
  }
}

ambilData();
