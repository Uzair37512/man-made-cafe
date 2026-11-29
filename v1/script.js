const V1_MENU = [
  {
    id: "matcha",
    name: "Matcha Cosmic Ritual",
    price: 420,
    tag: "Plant-Based & Gluten-Free",
    desc: "Ceremonial-style green tea blended with heavy dairy cream foam and artisan vanilla.",
    img: "/assets/sprite-matcha.webp",
  },
  {
    id: "hazelnut",
    name: "Hazelnut Praline Mocha",
    price: 480,
    tag: "100% Nut-Free & Vegan",
    desc: "Double espresso folded with dark chocolate, roasted hazelnut syrup, and dairy whipped cream.",
    img: "/assets/menu-latte.webp",
  },
  {
    id: "croissant",
    name: "Classic Butter Croissant",
    price: 360,
    tag: "Dairy-Free Favorite",
    desc: "72-hour Parisian lamination made with cultured Normandy butter and brushed egg wash.",
    img: "/assets/menu-croissant.webp",
  },
  {
    id: "signature-missing",
    name: "Cyber Caramel Roast",
    price: 580,
    tag: "Limited VIP Release",
    desc: "Next-gen direct-trade reserve espresso served with caramelized lavender syrup.",
    img: "/assets/NonExistent-Latte.jpg",
  },
];

const cart = [{ id: "matcha", name: "Matcha Cosmic Ritual", price: 420, qty: 1 }];

function renderV1Menu() {
  const host = document.getElementById("v1-menu-grid");
  if (!host) return;
  host.innerHTML = V1_MENU.map(
    (item) => `
    <article class="menu-card">
      <div>
        <img src="${item.img}" alt="" />
        <span class="tag">${item.tag}</span>
        <h3>${item.name}</h3>
        <p class="pale-note">${item.desc}</p>
      </div>
      <div class="price-row">
        <span class="price">₹${item.price}</span>
        <button type="button" class="nav-pill" onclick="addToV1Cart('${item.id}')">+ Add</button>
      </div>
    </article>`
  ).join("");
}

window.addToV1Cart = function (id) {
  const found = V1_MENU.find((x) => x.id === id);
  if (!found) return;
  const existing = cart.find((x) => x.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id: found.id, name: found.name, price: found.price, qty: 1 });
  renderV1Cart();
};

window.updateV1Qty = function (idx, val) {
  cart[idx].qty = Number(val) || 0;
  renderV1Cart();
};

function renderV1Cart() {
  const list = document.getElementById("v1-cart-list");
  const totalEl = document.getElementById("v1-cart-total");
  const fee = 99;
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  list.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-row">
        <span>${item.name} (₹${item.price})</span>
        <input class="qty-input" type="number" value="${item.qty}" onchange="updateV1Qty(${idx}, this.value)" />
      </div>`
    )
    .join("");
  totalEl.textContent = `₹${subtotal + fee}`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderV1Menu();
  renderV1Cart();

  document.getElementById("v1-order-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const status = document.getElementById("v1-order-status");
    status.hidden = false;
    status.textContent =
      "Order Sent Successfully! Confirmation #AI-0001 and payment receipt have been emailed to your inbox!";
  });

  document.getElementById("v1-newsletter-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const status = document.getElementById("v1-newsletter-status");
    status.hidden = false;
    status.textContent = "Subscribed! Check your inbox for your 50% VIP voucher!";
  });
});
