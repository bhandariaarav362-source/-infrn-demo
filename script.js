const menuButton = document.getElementById("menu-button");
const navigation = document.getElementById("navigation");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const opening = navigation.hidden;
    navigation.hidden = !opening;
    menuButton.setAttribute("aria-expanded", String(opening));
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.hidden = true;
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const bagDialog = document.getElementById("bag-dialog");
const bagButton = document.getElementById("bag-button");
const closeBagButton = document.getElementById("close-bag");

function getBag() {
  return JSON.parse(localStorage.getItem("infrnBag") || "[]");
}

function renderBag() {
  const bagItems = document.getElementById("bag-items");
  if (!bagItems) return;

  const bag = getBag();

  if (bag.length === 0) {
    bagItems.innerHTML = "<p>Your bag is empty.</p>";
    return;
  }

  bagItems.innerHTML = bag.map((item, index) => `
    <div class="bag-item">
      <div>
        <strong>${item.name}</strong>
        <p>Size: ${item.size}</p>
      </div>
      <button class="remove-item" data-index="${index}" type="button">
        Remove
      </button>
    </div>
  `).join("");

  bagItems.querySelectorAll(".remove-item").forEach((button) => {
    button.addEventListener("click", () => {
      const updatedBag = getBag();
      updatedBag.splice(Number(button.dataset.index), 1);
      localStorage.setItem("infrnBag", JSON.stringify(updatedBag));
      renderBag();
    });
  });
}

if (bagButton && bagDialog) {
  bagButton.addEventListener("click", () => {
    renderBag();
    bagDialog.showModal();
  });
}

if (closeBagButton && bagDialog) {
  closeBagButton.addEventListener("click", () => bagDialog.close());
}

const addButton = document.getElementById("add-to-bag");
const sizeSelect = document.getElementById("size");
const bagMessage = document.getElementById("bag-message");

if (addButton && sizeSelect && bagMessage) {
  addButton.addEventListener("click", () => {
    const size = sizeSelect.value;

    if (!size) {
      bagMessage.textContent = "Choose a size first.";
      return;
    }

    const bag = getBag();
const productName = document.querySelector("h1").textContent.trim();

bag.push({ name: productName, size });
localStorage.setItem("infrnBag", JSON.stringify(bag));

bagMessage.textContent = `${productName}, size ${size}, added to your bag.`;
  });
}