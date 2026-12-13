
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const product = products.find(item => item.id === productId);

const detail = document.getElementById("product-detail");
const error = document.getElementById("product-error");

if (!product) {
  if (error) {
    error.textContent = "Product not found.";
  }
} else {
  detail.hidden = false;

  document.title = product.name + " | INFRN";

  document.getElementById("product-category").textContent =
    "INFRN / " + product.category.toUpperCase();

  document.getElementById("product-name").textContent =
    product.name;

  document.getElementById("product-price").textContent =
    product.price == null
      ? "PRICE TO BE ANNOUNCED"
      : "₹" + product.price.toLocaleString("en-IN");

  // Product sizes
  const sizeSelect = document.getElementById("size");
  sizeSelect.innerHTML = "";

  product.sizes.forEach(size => {
    const option = document.createElement("option");
    option.value = size;
    option.textContent = size;
    sizeSelect.appendChild(option);
  });

  const sizeOptions =
    document.getElementById("size-options");

  const sizeButtons = [];

  product.sizes.forEach(size => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "size-option";
    button.textContent = size;
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => {
      sizeSelect.value = size;

      sizeSelect.dispatchEvent(
        new Event("change", { bubbles: true })
      );

      sizeButtons.forEach(btn => {
        const selected = btn.textContent === size;

        btn.classList.toggle("selected", selected);
        btn.setAttribute(
          "aria-pressed",
          String(selected)
        );
      });
    });

    sizeButtons.push(button);
    sizeOptions.appendChild(button);
  });

  // Keep dropdown and buttons in sync.
  sizeSelect.addEventListener("change", () => {
    sizeButtons.forEach(button => {
      const selected =
        button.textContent === sizeSelect.value;

      button.classList.toggle("selected", selected);
      button.setAttribute(
        "aria-pressed",
        String(selected)
      );
    });
  });

  // Require a deliberate size selection.
  sizeSelect.value = "";

  // Premium image gallery
  const mainImage = document.getElementById("main-image");
  const thumbnails =
    document.getElementById("product-thumbnails");

  const imageSources = product.images || [];
  const thumbnailButtons = [];

  function showImage(src, index) {
    const image = document.createElement("img");
    image.src = src;
    image.alt = product.name + " — view " + (index + 1);
    image.className = "gallery-main-photo";

    image.onerror = () => {
      mainImage.textContent = "IMAGE COMING SOON";
    };

    mainImage.replaceChildren(image);

    thumbnailButtons.forEach((button, i) => {
      const active = i === index;
      button.classList.toggle("active", active);
      button.setAttribute(
        "aria-pressed",
        String(active)
      );
    });
  }

  thumbnails.innerHTML = "";

  if (imageSources.length > 0) {
    imageSources.forEach((src, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "thumbnail-button";
      button.setAttribute(
        "aria-label",
        "View product image " + (index + 1)
      );

      const image = document.createElement("img");
      image.src = src;
      image.alt = product.name + " view " + (index + 1);
      image.loading = "lazy";

      button.appendChild(image);
      thumbnailButtons.push(button);

      button.addEventListener("click", () => {
        showImage(src, index);
      });

      thumbnails.appendChild(button);
    });

    showImage(imageSources[0], 0);
  } else {
    mainImage.textContent = "IMAGE COMING SOON";
  }
  const salePopup = document.querySelector(".sale-popup");

  function syncSalePopupImage() {
    const image = mainImage.querySelector(".gallery-main-photo");

    if (image && salePopup) {
      salePopup.style.backgroundImage =
        `linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.18) 55%, rgba(0,0,0,0.38) 100%), url("${image.currentSrc || image.src}")`;

      salePopup.style.backgroundPosition = "center, center 25%";
      salePopup.style.backgroundSize = "cover";
      salePopup.style.backgroundRepeat = "no-repeat";
    }
  }

  syncSalePopupImage();

  new MutationObserver(syncSalePopupImage).observe(mainImage, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["src"]
  });
  // Add to Bag remains handled by script.js
}
