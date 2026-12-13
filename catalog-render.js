
const grid = document.getElementById("collection-products");
const menTab = document.getElementById("men-tab");
const womenTab = document.getElementById("women-tab");
const emptyMessage = document.getElementById("collection-empty");
const categoryButtons = document.querySelectorAll(".category-filter");

const params = new URLSearchParams(window.location.search);
const requestedGender = params.get("gender");

let activeCollection =
  requestedGender === "women" ? "women" : "men";
let activeCategory = "all";

// Match your existing product categories to the new filters.
function getProductCategory(product) {
  const category = String(product.category || "").toLowerCase();
  const name = String(product.name || "").toLowerCase();
  const text = `${category} ${name}`;

  if (/hoodie|hoodies/.test(text)) return "hoodies";

  if (/sweatpant|jogger|trouser|pant|jean|short|bottom/.test(text)) {
    return "bottoms";
  }

  if (/full.sleeve|long.sleeve|henley/.test(text)) {
    return "long-sleeves";
  }

  if (/tee|t-shirt|tank|top|waffle|shirt/.test(text)) {
    return "tops";
  }

  return "tops";
}

function renderCollection() {
  if (!grid || typeof products === "undefined") return;

  grid.innerHTML = "";

  const filteredProducts = products.filter(product => {
    const gender = String(product.gender || "men").toLowerCase();
    const matchesGender = gender === activeCollection;

    const matchesCategory =
      activeCategory === "all" ||
      getProductCategory(product) === activeCategory;

    return matchesGender && matchesCategory;
  });

  filteredProducts.forEach(p => {
    const card = document.createElement("a");
    card.className = "product-card";
    card.href = "product.html?id=" + encodeURIComponent(p.id);

    const box = document.createElement("div");
    box.className = "product-image";

    if (p.images && p.images.length) {
      const img = document.createElement("img");
      img.src = p.images[0];
      img.alt = p.name;
      img.loading = "lazy";
      box.appendChild(img);
    } else {
      box.textContent = "COMING SOON";
    }

    const view = document.createElement("span");
    view.className = "product-view";
    view.textContent = "VIEW PIECE →";
    box.appendChild(view);

    const info = document.createElement("div");
    info.className = "product-info";

    const category = document.createElement("p");
    category.className = "product-type";
    category.textContent = p.category || "INFRN";

    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = p.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = p.price == null
      ? "PRICE TO BE ANNOUNCED"
      : "₹" + Number(p.price).toLocaleString("en-IN");

    info.append(category, name, price);
    card.append(box, info);
    grid.appendChild(card);
  });

  if (emptyMessage) {
    emptyMessage.hidden = filteredProducts.length > 0;
  }

  if (menTab && womenTab) {
    menTab.classList.toggle("active", activeCollection === "men");
    womenTab.classList.toggle("active", activeCollection === "women");

    menTab.setAttribute(
      "aria-pressed",
      String(activeCollection === "men")
    );

    womenTab.setAttribute(
      "aria-pressed",
      String(activeCollection === "women")
    );
  }

  categoryButtons.forEach(button => {
    const isActive = button.dataset.category === activeCategory;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

if (menTab) {
  menTab.addEventListener("click", () => {
    activeCollection = "men";
    activeCategory = "all";
    renderCollection();
  });
}

if (womenTab) {
  womenTab.addEventListener("click", () => {
    activeCollection = "women";
    activeCategory = "all";
    renderCollection();
  });
}

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    renderCollection();
  });
});

renderCollection();
