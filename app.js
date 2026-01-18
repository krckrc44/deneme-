const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

let products = [];

const renderProducts = (items) => {
  productGrid.innerHTML = "";

  if (items.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.textContent = "Aramanıza uygun ürün bulunamadı.";
    productGrid.appendChild(emptyState);
    return;
  }

  items.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <h3>${product.title}</h3>
      <p>${product.desc}</p>
      <span class="price">${product.price}</span>
      <a class="card-btn" href="${product.etsy_url}" target="_blank" rel="noreferrer">Buy on Etsy</a>
    `;
    productGrid.appendChild(card);
  });
};

const updateFilters = () => {
  const query = searchInput.value.toLowerCase().trim();
  const category = categorySelect.value;

  const filtered = products.filter((product) => {
    const matchesQuery = product.title.toLowerCase().includes(query);
    const matchesCategory = category === "All" || product.category === category;
    return matchesQuery && matchesCategory;
  });

  renderProducts(filtered);
};

const loadProducts = async () => {
  const response = await fetch("products.json");
  products = await response.json();

  const categories = [...new Set(products.map((item) => item.category))];
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categorySelect.appendChild(option);
  });

  renderProducts(products);
};

searchInput.addEventListener("input", updateFilters);
categorySelect.addEventListener("change", updateFilters);

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("is-open");
  if (navLinks.classList.contains("is-open")) {
    navLinks.style.display = "flex";
  } else {
    navLinks.style.display = "none";
  }
});

loadProducts();
