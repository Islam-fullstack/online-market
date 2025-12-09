const API_URL = "http://localhost:3000";

// Xabar ko'rsatish funksiyasi
function showMessage(text, type = "success") {
  const messageDiv = document.getElementById("message");
  messageDiv.textContent = text;
  messageDiv.className = type;
  messageDiv.style.display = "block";
  setTimeout(() => {
    messageDiv.style.display = "none";
  }, 3000);
}

// Mahsulotlarni yuklash (har mashqda o'zgaradi)
async function loadProducts() {
  try {
    const response = await fetch(`${API_URL}/products`);
    const products = await response.json();
    displayProducts(products);
  } catch (error) {
    showMessage("Mahsulotlarni yuklashda xatolik", "error");
  }
}

// Mahsulotlarni ko'rsatish
function displayProducts(products) {
  const container = document.getElementById("products");
  container.innerHTML = products
    .map(
      (product) => `
                <div class="product-card">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <p class="price">${product.price} so'm</p>
                    <button onclick="buyProduct(${product.id})">Sotib olish</button>
                </div>
            `
    )
    .join("");
}

// Mahsulot sotib olish
async function buyProduct(id) {
  showMessage("Mahsulot savatga qo'shildi!", "success");
}

// Sahifa yuklanganda
loadProducts();
