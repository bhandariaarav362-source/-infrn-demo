
const grid = document.getElementById("collection-products");

if (grid) {
  grid.innerHTML = "";

  products.forEach(p => {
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
    info.innerHTML = `
      <p class="product-type">${p.category}</p>
      <h3 class="product-name">${p.name}</h3>
      <p class="product-price">
        ${p.price == null ? "PRICE TO BE ANNOUNCED" : "₹" + p.price.toLocaleString("en-IN")}
      </p>
    `;

    card.append(box, info);
    grid.appendChild(card);
  });
}

