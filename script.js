const MENU_ITEMS = [
  {
    id: "classic-espresso",
    name: "Classic Espresso",
    category: "espresso",
    type: "coffee",
    priceValue: 90,
    price: "₹90",
    badge: null,
    badgeTone: "default",
    image: "assets/menu-espresso.webp",
    description: "Rich double shot pulled fresh from medium-dark roasted Arabica beans."
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    category: "espresso",
    type: "coffee",
    priceValue: 120,
    price: "₹120",
    badge: "Contains Dairy",
    badgeTone: "default",
    image: "assets/hero-latte.webp",
    description: "Double espresso balanced with steamed milk and velvety microfoam (oat milk option available)."
  },
  {
    id: "cafe-latte",
    name: "Cafe Latte",
    category: "espresso",
    type: "coffee",
    priceValue: 130,
    price: "₹130",
    badge: "Contains Dairy",
    badgeTone: "default",
    image: "assets/hero-latte.webp",
    description: "Smooth house espresso folded into steamed milk — available hot or over ice."
  },
  {
    id: "americano",
    name: "Americano",
    category: "espresso",
    type: "coffee",
    priceValue: 100,
    price: "₹100",
    badge: "Plant-Based",
    badgeTone: "sage",
    image: "assets/menu-espresso.webp",
    description: "Double shot of espresso lengthened with hot filtered water for a clean, crisp finish."
  },
  {
    id: "flat-white",
    name: "Flat White",
    category: "espresso",
    type: "coffee",
    priceValue: 130,
    price: "₹130",
    badge: "Contains Dairy",
    badgeTone: "default",
    image: "assets/hero-latte.webp",
    description: "House double espresso pulled over fine microfoam with toasted cocoa notes."
  },
  {
    id: "pour-over-v60",
    name: "Pour-Over V60",
    category: "espresso",
    type: "coffee",
    priceValue: 140,
    price: "₹140",
    badge: "Plant-Based",
    badgeTone: "sage",
    image: "assets/menu-pourover.webp",
    description: "Hand-brewed black filter coffee with crisp, clean aromatics and no milk."
  },
  {
    id: "iced-caramel-latte",
    name: "Caramel Cloud Latte",
    category: "signature",
    type: "coffee",
    priceValue: 150,
    price: "₹150",
    badge: "Contains Dairy",
    badgeTone: "default",
    image: "assets/hero-caramel.webp",
    description: "Chilled espresso shaken with house salted caramel, ice, milk, and dairy whipped cream."
  },
  {
    id: "classic-cold-brew",
    name: "Classic Cold Brew",
    category: "signature",
    type: "coffee",
    priceValue: 130,
    price: "₹130",
    badge: "Plant-Based",
    badgeTone: "sage",
    image: "assets/menu-iced-coffee.webp",
    description: "Slow-steeped black cold coffee served over ice — smooth and refreshing."
  },
  {
    id: "hazelnut-mocha",
    name: "Hazelnut Mocha",
    category: "signature",
    type: "coffee",
    priceValue: 150,
    price: "₹150",
    badge: "Tree Nuts · Dairy",
    badgeTone: "default",
    image: "assets/hero-latte.webp",
    description: "Dark cocoa whisked into espresso with roasted hazelnut syrup and steamed milk."
  },
  {
    id: "ceremonial-matcha",
    name: "Matcha Ritual Latte",
    category: "signature",
    type: "tea",
    priceValue: 160,
    price: "₹160",
    badge: "Contains Dairy",
    badgeTone: "default",
    image: "assets/hero-matcha.webp",
    description: "Chilled green matcha whisked over ice with oat milk and dairy sweet cream foam (request foam-free for vegan)."
  },
  {
    id: "berry-dream-latte",
    name: "Berry Dream Latte",
    category: "signature",
    type: "tea",
    priceValue: 160,
    price: "₹160",
    badge: "Contains Dairy",
    badgeTone: "default",
    image: "assets/hero-berry.webp",
    description: "Wild blueberry and lavender reduction swirled with chilled milk and whipped cream foam."
  },
  {
    id: "citrus-escape-brew",
    name: "Citrus Escape Brew",
    category: "signature",
    type: "coffee",
    priceValue: 140,
    price: "₹140",
    badge: "Plant-Based",
    badgeTone: "sage",
    image: "assets/hero-citrus.webp",
    description: "Chilled coffee brew layered with mango nectar, citrus zest, and fresh mint."
  },
  {
    id: "spiced-masala-chai",
    name: "Spiced Masala Chai",
    category: "signature",
    type: "tea",
    priceValue: 70,
    price: "₹70",
    badge: "Contains Dairy",
    badgeTone: "default",
    image: "assets/menu-pourover.webp",
    description: "Assam black tea simmered with crushed green cardamom, ginger, and milk."
  },
  {
    id: "darjeeling-first-flush",
    name: "Darjeeling Leaf Tea",
    category: "signature",
    type: "tea",
    priceValue: 90,
    price: "₹90",
    badge: "Plant-Based",
    badgeTone: "sage",
    image: "assets/menu-pourover.webp",
    description: "Whole-leaf Himalayan black tea brewed fresh without milk."
  },
  {
    id: "butter-croissant",
    name: "Classic Butter Croissant",
    category: "pastry",
    type: "pastry",
    priceValue: 110,
    price: "₹110",
    badge: "Gluten · Dairy",
    badgeTone: "default",
    image: "assets/hero-latte.webp",
    description: "Warm flaky croissant pastry baked daily with butter (contains wheat & dairy)."
  },
  {
    id: "pain-au-chocolat",
    name: "Pain au Chocolat",
    category: "pastry",
    type: "pastry",
    priceValue: 130,
    price: "₹130",
    badge: "Gluten · Dairy",
    badgeTone: "default",
    image: "assets/pastries-spread.webp",
    description: "Flaky butter pastry folded around dark chocolate batons (may contain traces of nuts)."
  },
  {
    id: "almond-croissant",
    name: "Almond Croissant",
    category: "pastry",
    type: "pastry",
    priceValue: 150,
    price: "₹150",
    badge: "Tree Nuts · Dairy",
    badgeTone: "default",
    image: "assets/pastries-spread.webp",
    description: "Filled with toasted almond cream and topped with sliced almonds (contains tree nuts, wheat & dairy)."
  },
  {
    id: "cinnamon-roll",
    name: "Cinnamon Roll",
    category: "pastry",
    type: "pastry",
    priceValue: 120,
    price: "₹120",
    badge: "Gluten · Dairy",
    badgeTone: "default",
    image: "assets/pastries-spread.webp",
    description: "Warm cinnamon-spiced brioche roll topped with sweet vanilla icing."
  },
  {
    id: "blueberry-muffin",
    name: "Blueberry Muffin",
    category: "pastry",
    type: "pastry",
    priceValue: 110,
    price: "₹110",
    badge: "Egg · Dairy",
    badgeTone: "default",
    image: "assets/pastries-spread.webp",
    description: "Soft baked blueberry muffin finished with golden brown-sugar crumble."
  },
  {
    id: "avocado-sourdough-toast",
    name: "Avocado & Sourdough Toast",
    category: "plates",
    type: "bites",
    priceValue: 180,
    price: "₹180",
    badge: "Plant-Based",
    badgeTone: "sage",
    image: "assets/menu-avocado-toast.webp",
    description: "Smashed avocado with chilli flakes, lemon, and sesame seeds on country sourdough."
  },
  {
    id: "pesto-mozzarella-sandwich",
    name: "Grilled Pesto & Mozzarella Sandwich",
    category: "plates",
    type: "bites",
    priceValue: 190,
    price: "₹190",
    badge: "Dairy · Nuts",
    badgeTone: "default",
    image: "assets/menu-sandwich.webp",
    description: "Basil-nut pesto, melted mozzarella, and tomatoes pressed on warm bread (contains dairy & nuts)."
  },
  {
    id: "classic-club-sandwich",
    name: "Classic Veg Club Sandwich",
    category: "plates",
    type: "bites",
    priceValue: 160,
    price: "₹160",
    badge: "Vegetarian · Dairy",
    badgeTone: "sage",
    image: "assets/menu-sandwich.webp",
    description: "Triple-layered toasted bread with herb mayo, crisp veggies, cucumber, and cheddar."
  },
  {
    id: "egg-cheese-croissant",
    name: "Egg & Cheese Croissant",
    category: "plates",
    type: "bites",
    priceValue: 170,
    price: "₹170",
    badge: "Contains Egg & Dairy",
    badgeTone: "default",
    image: "assets/hero-latte.webp",
    description: "Soft-scrambled herb eggs and melted cheddar inside a warm butter croissant."
  }
];

const CAFE_TABLES = [
  { id: "T1", name: "Table 1 · Window", seats: "2 Seats", zone: "standard", note: "Sunlit street view" },
  { id: "T2", name: "Table 2 · Window", seats: "2 Seats", zone: "standard", note: "Sunlit street view" },
  { id: "T3", name: "Table 3 · Courtyard", seats: "4 Seats", zone: "standard", note: "Outdoor patio" },
  { id: "T4", name: "Table 4 · Courtyard", seats: "4 Seats", zone: "standard", note: "Outdoor patio" },
  { id: "Q1", name: "Quiet Booth 1", seats: "2 Seats", zone: "quiet", note: "Power outlet · Silent" },
  { id: "Q2", name: "Quiet Desk 2", seats: "1–2 Seats", zone: "quiet", note: "Power outlet · Silent" },
  { id: "Q3", name: "Quiet Corner 3", seats: "4 Seats", zone: "quiet", note: "Study table · Silent" }
];

const STORAGE_KEY = "manmade_cafe_reservations_v1";
const CART_STORAGE_KEY = "manmade_cafe_cart_v1";
const QUIET_MODE_KEY = "manmade_cafe_quiet_mode_v1";
const OWNER_EMAIL = "mduzairkhan07860@gmail.com";
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${OWNER_EMAIL}`;
let memoryReservations = [];
let memoryCart = {};

const menuState = {
  category: "all",
  type: "all",
  sort: "featured"
};

const TYPE_LABELS = {
  coffee: "Coffee",
  tea: "Tea",
  pastry: "Bakery",
  bites: "Café Bite"
};

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || "").trim());
}

function isValidPhone(phone) {
  let digits = String(phone || "").replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length === 12) digits = digits.slice(2);
  if (digits.length !== 10) return false;
  return new Set(digits).size > 2;
}

function isValidLuhn(digits) {
  if (!/^\d{13,19}$/.test(digits) || /^(\d)\1+$/.test(digits)) return false;
  let sum = 0;
  let alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = parseInt(digits[i], 10);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

function isValidCardExpiry(mmYy) {
  const m = /^(\d{2})\/(\d{2})$/.exec(String(mmYy || "").trim());
  if (!m) return false;
  const month = Number(m[1]);
  const year = 2000 + Number(m[2]);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1);
}

function isValidUpiOrUtr(val) {
  const s = String(val || "").trim();
  return /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(s) || /^\d{12}$/.test(s);
}

async function fetchWithTimeout(url, options, ms = 3500) {
  const ctrl = new AbortController();
  const id = window.setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...options, signal: ctrl.signal });
  } finally {
    window.clearTimeout(id);
  }
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return memoryCart;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return memoryCart;
  }
}

function saveCart(cartMap) {
  memoryCart = cartMap;
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartMap));
  } catch {
    // Fallback to in-memory cart when storage is unavailable.
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function loadReservations() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return memoryReservations;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return memoryReservations;
  }
}

function saveReservations(list) {
  memoryReservations = list;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Fallback to in-memory store when storage is restricted.
  }
}

function isTableReserved(reservations, date, time, tableId) {
  return reservations.some(
    (item) => item.date === date && item.time === time && item.tableId === tableId
  );
}

function formatReadableDate(isoDate) {
  return new Date(`${isoDate}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric"
  });
}

function getFilteredAndSortedMenu() {
  let items = MENU_ITEMS.filter((item) => {
    const matchesCategory = menuState.category === "all" || item.category === menuState.category;
    const matchesType = menuState.type === "all" || item.type === menuState.type;
    return matchesCategory && matchesType;
  });

  if (menuState.sort === "price-asc") {
    items = [...items].sort((a, b) => a.priceValue - b.priceValue);
  } else if (menuState.sort === "price-desc") {
    items = [...items].sort((a, b) => b.priceValue - a.priceValue);
  } else if (menuState.sort === "name-asc") {
    items = [...items].sort((a, b) => a.name.localeCompare(b.name));
  }

  return items;
}

function renderMenu() {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;

  const cart = loadCart();
  const filtered = getFilteredAndSortedMenu();

  if (filtered.length === 0) {
    grid.innerHTML =
      '<p class="booking-empty">No menu items match this filter. Try selecting "All Items" in the sorter.</p>';
    return;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const qty = Number(cart[item.id] || 0);
      const cartControl =
        qty > 0
          ? `
            <div class="qty-stepper" aria-label="Quantity for ${escapeHtml(item.name)}">
              <button type="button" class="qty-btn" data-dec-id="${item.id}" aria-label="Decrease quantity of ${escapeHtml(item.name)}">−</button>
              <span class="qty-val">${qty}</span>
              <button type="button" class="qty-btn" data-inc-id="${item.id}" aria-label="Increase quantity of ${escapeHtml(item.name)}">+</button>
            </div>
          `
          : `
            <button type="button" class="add-cart-btn" data-add-id="${item.id}">
              + Add to Cart
            </button>
          `;

      return `
      <article class="menu-item" tabindex="0">
        <div class="menu-item-top">
          <div class="menu-item-title">
            <h3>${item.name}</h3>
            ${
              item.badge
                ? `<span class="menu-badge ${item.badgeTone === "sage" ? "is-sage" : ""}">${item.badge}</span>`
                : ""
            }
          </div>
          <span class="menu-price">${item.price}</span>
        </div>
        <p class="menu-desc">${item.description}</p>
        <div class="menu-item-footer">
          <span class="menu-item-type">${TYPE_LABELS[item.type] || item.type}</span>
          ${cartControl}
        </div>
        <div class="menu-item-preview" aria-hidden="true">
          <img data-preview-src="${item.image}" alt="${item.name}" decoding="async" />
          <span class="menu-item-preview-caption">${item.name}</span>
        </div>
      </article>
    `;
    })
    .join("");
}

function initMenuFilters(cartApi) {
  const categoryPills = document.querySelectorAll(".menu-controls .filter-pill[data-category]");
  const typePills = document.querySelectorAll("#menu-type-pills .sorter-pill[data-type]");
  const sortSelect = document.getElementById("menu-sort-select");
  const grid = document.getElementById("menu-grid");

  function syncCategoryButtons(activeCategory) {
    categoryPills.forEach((btn) => {
      const isActive = btn.dataset.category === activeCategory;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });
  }

  function syncTypeButtons(activeType) {
    typePills.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.type === activeType);
    });
  }

  categoryPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      menuState.category = pill.dataset.category || "all";
      menuState.type = "all";
      syncCategoryButtons(menuState.category);
      syncTypeButtons("all");
      renderMenu();
    });
  });

  typePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      menuState.type = pill.dataset.type || "all";
      menuState.category = "all";
      syncCategoryButtons("all");
      syncTypeButtons(menuState.type);
      renderMenu();
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      menuState.sort = sortSelect.value || "featured";
      renderMenu();
    });
  }

  if (grid) {
    const hydratePreview = (card) => {
      if (!card) return;
      const previewImg = card.querySelector("img[data-preview-src]");
      if (previewImg && !previewImg.getAttribute("src")) {
        previewImg.src = previewImg.dataset.previewSrc;
      }
    };

    grid.addEventListener("pointerover", (event) => {
      hydratePreview(event.target.closest(".menu-item"));
    });

    grid.addEventListener("focusin", (event) => {
      hydratePreview(event.target.closest(".menu-item"));
    });

    grid.addEventListener("click", (event) => {
      const addBtn = event.target.closest("[data-add-id]");
      if (addBtn) {
        event.stopPropagation();
        if (cartApi) cartApi.changeQty(addBtn.dataset.addId, 1);
        return;
      }

      const incBtn = event.target.closest("[data-inc-id]");
      if (incBtn) {
        event.stopPropagation();
        if (cartApi) cartApi.changeQty(incBtn.dataset.incId, 1);
        return;
      }

      const decBtn = event.target.closest("[data-dec-id]");
      if (decBtn) {
        event.stopPropagation();
        if (cartApi) cartApi.changeQty(decBtn.dataset.decId, -1);
        return;
      }

      const card = event.target.closest(".menu-item");
      if (!card) return;
      hydratePreview(card);
      const wasOpen = card.classList.contains("is-preview-open");
      grid.querySelectorAll(".menu-item.is-preview-open").forEach((el) => {
        el.classList.remove("is-preview-open");
      });
      if (!wasOpen) {
        card.classList.add("is-preview-open");
      }
    });
  }
}

function initHeaderEffects() {
  const header = document.querySelector(".site-header");
  const hero = document.getElementById("flavor-hero");
  const marquee = document.getElementById("flavor-marquee");
  const toggle = document.querySelector(".menu-toggle");
  const drawer = document.getElementById("mobile-drawer");

  let heroBottom = hero ? Math.max(240, hero.offsetHeight - 90) : 480;
  let lastScrolled = null;
  let lastPastHero = null;
  let headerRaf = null;

  const updateHeroBottom = () => {
    heroBottom = hero ? Math.max(240, hero.offsetHeight - 90) : 480;
  };

  const applyHeaderScroll = () => {
    headerRaf = null;
    if (!header) return;
    const y = window.scrollY;
    const isScrolled = y > 12;
    const pastHero = y > heroBottom;
    if (isScrolled !== lastScrolled) {
      header.classList.toggle("is-scrolled", isScrolled);
      lastScrolled = isScrolled;
    }
    if (pastHero !== lastPastHero) {
      header.classList.toggle("is-over-light", pastHero);
      lastPastHero = pastHero;
    }
  };

  const onScroll = () => {
    if (!headerRaf) {
      headerRaf = window.requestAnimationFrame(applyHeaderScroll);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateHeroBottom, { passive: true });
  applyHeaderScroll();

  if ("IntersectionObserver" in window) {
    const pauseObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
        });
      },
      { rootMargin: "120px 0px" }
    );
    if (hero) pauseObserver.observe(hero);
    if (marquee) pauseObserver.observe(marquee);
  }

  if (toggle && drawer) {
    toggle.addEventListener("click", () => {
      const isOpen = !drawer.hasAttribute("hidden");
      if (isOpen) {
        drawer.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
      } else {
        drawer.removeAttribute("hidden");
        toggle.setAttribute("aria-expanded", "true");
      }
    });

    drawer.querySelectorAll("a, button").forEach((item) => {
      item.addEventListener("click", () => {
        drawer.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
}

function initReservationSystem() {
  const form = document.getElementById("reservation-form");
  const errorEl = document.getElementById("reservation-error");
  const confirmationEl = document.getElementById("reservation-confirmation");
  const summaryEl = document.getElementById("confirmation-summary");
  const receiptEl = document.getElementById("confirmation-receipt");
  const emailStatusEl = document.getElementById("email-dispatch-status");
  const mailtoFallbackEl = document.getElementById("mailto-fallback-link");
  const resetBtn = document.getElementById("reset-reservation");
  const dateInput = document.getElementById("res-date");
  const timeSelect = document.getElementById("res-time");
  const tableInput = document.getElementById("res-table");
  const tablePickerEl = document.getElementById("table-picker");
  const availabilityEl = document.getElementById("availability-summary");
  const submitBtn = document.getElementById("reserve-submit-btn");
  const bookingsListEl = document.getElementById("bookings-list");
  const bookingsCountEl = document.getElementById("bookings-count");
  const zonePills = document.querySelectorAll(".zone-pill");

  let activeZone = "all";

  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const isoToday = `${yyyy}-${mm}-${dd}`;
    dateInput.min = isoToday;
    dateInput.value = isoToday;
  }

  async function syncFromServer() {
    try {
      const res = await fetch("/api/reservations", { headers: { Accept: "application/json" } });
      if (!res.ok) return;
      const serverList = await res.json();
      if (Array.isArray(serverList)) {
        saveReservations(serverList);
        renderBookingsList();
        renderTablePicker();
      }
    } catch {
      // Static hosting without API server: keep localStorage state.
    }
  }

  function renderBookingsList() {
    if (!bookingsListEl || !bookingsCountEl) return;
    const reservations = loadReservations();
    bookingsCountEl.textContent = `${reservations.length} active`;

    if (reservations.length === 0) {
      bookingsListEl.innerHTML =
        '<li class="booking-empty">No tables booked yet. Select a date, time, and table to reserve.</li>';
      return;
    }

    bookingsListEl.innerHTML = reservations
      .map(
        (item) => `
        <li class="booking-item">
          <div class="booking-item-meta">
            <strong>${escapeHtml(item.tableLabel)} · ${escapeHtml(formatReadableDate(item.date))} at ${escapeHtml(item.time)}</strong>
            <span>${escapeHtml(item.name)} · ${escapeHtml(item.phone || "")} · ${escapeHtml(item.guests)}</span>
          </div>
          <button type="button" class="booking-cancel" data-cancel-id="${escapeHtml(item.id)}">
            Cancel
          </button>
        </li>
      `
      )
      .join("");
  }

  function renderTablePicker() {
    if (!tablePickerEl || !dateInput || !timeSelect || !tableInput) return;

    const date = dateInput.value;
    const time = timeSelect.value;
    const reservations = loadReservations();

    const visibleTables =
      activeZone === "quiet"
        ? CAFE_TABLES.filter((table) => table.zone === "quiet")
        : CAFE_TABLES;

    let selectedId = tableInput.value;
    if (
      selectedId &&
      (!visibleTables.some((t) => t.id === selectedId) ||
        isTableReserved(reservations, date, time, selectedId))
    ) {
      selectedId = "";
    }

    const availableVisible = visibleTables.filter(
      (table) => !isTableReserved(reservations, date, time, table.id)
    );

    if (!selectedId && availableVisible.length > 0) {
      selectedId = availableVisible[0].id;
    }
    tableInput.value = selectedId;

    if (availabilityEl) {
      availabilityEl.textContent = `(${availableVisible.length} of ${visibleTables.length} available)`;
    }

    if (submitBtn) {
      submitBtn.disabled = availableVisible.length === 0;
    }

    tablePickerEl.innerHTML = visibleTables
      .map((table) => {
        const reserved = isTableReserved(reservations, date, time, table.id);
        const selected = !reserved && table.id === selectedId;
        return `
          <button
            type="button"
            class="table-option ${table.zone === "quiet" ? "is-quiet" : ""} ${reserved ? "is-reserved" : ""} ${selected ? "is-selected" : ""}"
            data-table-id="${table.id}"
            role="radio"
            aria-checked="${selected ? "true" : "false"}"
            ${reserved ? "disabled" : ""}
          >
            <div class="table-option-top">
              <span class="table-option-name">${table.name}</span>
              <span class="table-option-status">${reserved ? "Reserved" : "Available"}</span>
            </div>
            <span class="table-option-meta">${table.seats} · ${table.note}</span>
          </button>
        `;
      })
      .join("");
  }

  function setZoneFilter(zone) {
    activeZone = zone === "quiet" ? "quiet" : "all";
    zonePills.forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.zone === activeZone);
    });
    renderTablePicker();
  }

  zonePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      setZoneFilter(pill.dataset.zone || "all");
    });
  });

  if (tablePickerEl && tableInput) {
    tablePickerEl.addEventListener("click", (event) => {
      const btn = event.target.closest(".table-option");
      if (!btn || btn.disabled) return;
      tableInput.value = btn.dataset.tableId || "";
      if (errorEl) errorEl.hidden = true;
      renderTablePicker();
    });
  }

  if (dateInput) {
    dateInput.addEventListener("change", () => {
      if (errorEl) errorEl.hidden = true;
      renderTablePicker();
    });
  }

  if (timeSelect) {
    timeSelect.addEventListener("change", () => {
      if (errorEl) errorEl.hidden = true;
      renderTablePicker();
    });
  }

  if (bookingsListEl) {
    bookingsListEl.addEventListener("click", async (event) => {
      const cancelBtn = event.target.closest("[data-cancel-id]");
      if (!cancelBtn) return;
      const cancelId = cancelBtn.dataset.cancelId;
      const next = loadReservations().filter((item) => item.id !== cancelId);
      saveReservations(next);
      renderBookingsList();
      renderTablePicker();

      try {
        await fetch(`/api/reservations/${encodeURIComponent(cancelId)}`, { method: "DELETE" });
      } catch {
        // Ignore if static server without backend API.
      }
    });
  }

  renderBookingsList();
  renderTablePicker();
  syncFromServer();

  function renderReceipt(booking) {
    if (!receiptEl) return;
    const rows = [
      ["Reference ID", booking.id],
      ["Guest Name", booking.name],
      ["Confirmation Email", booking.email],
      ["Phone Number", booking.phone],
      ["Reserved Table", booking.tableLabel],
      ["Date & Time", `${formatReadableDate(booking.date)} at ${booking.time}`],
      ["Party Size", booking.guests],
      ["Quiet Mode", booking.quietMode ? "Yes" : "No"]
    ];
    if (booking.notes) {
      rows.push(["Notes", booking.notes]);
    }
    receiptEl.innerHTML = rows
      .map(
        ([label, value]) => `
        <div class="confirmation-receipt-row">
          <dt>${escapeHtml(label)}</dt>
          <dd>${escapeHtml(value)}</dd>
        </div>
      `
      )
      .join("");
  }

  function buildMailtoHref(booking) {
    const subject = `Table Reservation (${booking.id}): ${booking.tableLabel} — ${booking.name}`;
    const body = [
      "Man- Made Cafe — Table Reservation Details",
      `Reference ID: ${booking.id}`,
      `Guest Name: ${booking.name}`,
      `Confirmation Email: ${booking.email}`,
      `Phone Number: ${booking.phone}`,
      `Table: ${booking.tableLabel} (${booking.tableId})`,
      `Date: ${booking.date}`,
      `Time Slot: ${booking.time}`,
      `Guests: ${booking.guests}`,
      `Quiet Mode: ${booking.quietMode ? "Yes" : "No"}`,
      `Notes: ${booking.notes || "None"}`
    ].join("\n");
    return `mailto:${OWNER_EMAIL}?cc=${encodeURIComponent(booking.email)}&subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  async function dispatchBookingEmails(booking, serverResult) {
    if (!emailStatusEl) return;

    if (serverResult && serverResult.emailSent) {
      emailStatusEl.textContent = `Confirmation email sent to ${booking.email} and full reservation details mailed to ${OWNER_EMAIL}.`;
      return;
    }

    emailStatusEl.textContent = `Sending reservation details to ${OWNER_EMAIL}...`;
    try {
      const response = await fetchWithTimeout(FORMSUBMIT_AJAX_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          _subject: `New Reservation (${booking.id}): ${booking.tableLabel} — ${booking.name}`,
          _template: "table",
          _replyto: booking.email,
          Reference_ID: booking.id,
          Guest_Name: booking.name,
          Confirmation_Email: booking.email,
          Phone_Number: booking.phone,
          Reserved_Table: booking.tableLabel,
          Date: booking.date,
          Time_Slot: booking.time,
          Guests: booking.guests,
          Quiet_Mode: booking.quietMode ? "Yes" : "No",
          Notes: booking.notes || "None"
        })
      });
      const payload = await response.json().catch(() => ({}));
      if (response.ok && (payload.success === "true" || payload.success === true)) {
        emailStatusEl.textContent = `Reservation details mailed to ${OWNER_EMAIL} (guest confirmation receipt shown above for ${booking.email}).`;
      } else {
        emailStatusEl.textContent = `Reservation saved locally. Activate ${OWNER_EMAIL} on FormSubmit or configure SMTP in server.py for automatic emails — or use "Email Details to Café" below.`;
      }
    } catch {
      emailStatusEl.textContent = `Reservation saved. Could not reach the mail relay from this browser — use "Email Details to Café" below or configure SMTP in server.py.`;
    }
  }

  if (form && confirmationEl && summaryEl) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const date = String(data.get("date") || "").trim();
      const time = String(data.get("time") || "").trim();
      const guests = String(data.get("guests") || "").trim();
      const tableId = String(data.get("tableId") || "").trim();
      const notes = String(data.get("notes") || "").trim();

      const emailValid = isValidEmail(email);
      const phoneValid = isValidPhone(phone);

      if (!name || name.length < 2 || !emailValid || !phoneValid || !date) {
        if (errorEl) {
          errorEl.textContent =
            "Please enter your full name, a valid email (e.g. name@example.com), a valid 10-digit mobile number, and date.";
          errorEl.hidden = false;
        }
        return;
      }

      const todayStr = dateInput ? dateInput.min : "";
      if (todayStr && date < todayStr) {
        if (errorEl) {
          errorEl.textContent = "Please choose today or an upcoming date for your reservation.";
          errorEl.hidden = false;
        }
        return;
      }

      const reservations = loadReservations();
      const tableObj = CAFE_TABLES.find((t) => t.id === tableId);

      if (!tableObj || isTableReserved(reservations, date, time, tableId)) {
        if (errorEl) {
          errorEl.textContent =
            "This table is already reserved for the chosen date and time. Please select another available table.";
          errorEl.hidden = false;
        }
        renderTablePicker();
        return;
      }

      if (errorEl) errorEl.hidden = true;
      if (submitBtn) submitBtn.disabled = true;

      const newBooking = {
        id: `MM-${Date.now().toString(36).toUpperCase()}`,
        name,
        email,
        phone,
        date,
        time,
        guests,
        tableId: tableObj.id,
        tableLabel: tableObj.name,
        quietMode: document.body.classList.contains("is-quiet-mode"),
        notes
      };

      let serverResult = null;
      try {
        const apiRes = await fetch("/api/reservations", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(newBooking)
        });
        if (apiRes.status === 409) {
          const conflictBody = await apiRes.json().catch(() => ({}));
          if (errorEl) {
            errorEl.textContent =
              conflictBody.error ||
              "This table is already reserved for the chosen date and time.";
            errorEl.hidden = false;
          }
          await syncFromServer();
          if (submitBtn) submitBtn.disabled = false;
          return;
        }
        if (apiRes.ok) {
          serverResult = await apiRes.json();
        }
      } catch {
        // Fallback to localStorage when static server is used.
      }

      saveReservations([...loadReservations(), newBooking]);
      renderBookingsList();
      renderTablePicker();

      summaryEl.textContent = `Thank you, ${name}. ${tableObj.name} is reserved for ${guests} on ${formatReadableDate(
        date
      )} at ${time}.`;
      renderReceipt(newBooking);
      if (mailtoFallbackEl) {
        mailtoFallbackEl.href = buildMailtoHref(newBooking);
      }
      form.hidden = true;
      confirmationEl.hidden = false;
      dispatchBookingEmails(newBooking, serverResult);
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        const previousDate = dateInput ? dateInput.value : "";
        const previousTime = timeSelect ? timeSelect.value : "";
        form.reset();
        if (dateInput) dateInput.value = previousDate || dateInput.min;
        if (timeSelect && previousTime) timeSelect.value = previousTime;
        if (errorEl) errorEl.hidden = true;
        if (submitBtn) submitBtn.disabled = false;
        confirmationEl.hidden = true;
        form.hidden = false;
        renderTablePicker();
      });
    }
  }

  return { setZoneFilter };
}

function initQuietMode(reservationApi) {
  const navBtn = document.getElementById("quiet-mode-nav");
  const mobileBtn = document.getElementById("quiet-mode-mobile");
  const menuTabBtn = document.getElementById("quiet-mode-menu-tab");
  const cardTabBtn = document.getElementById("quiet-mode-card-tab");
  const exitBtn = document.getElementById("quiet-mode-exit");
  const bannerEl = document.getElementById("quiet-mode-banner");

  let isQuiet = false;
  try {
    isQuiet = localStorage.getItem(QUIET_MODE_KEY) === "true";
  } catch {
    isQuiet = false;
  }

  function applyQuietMode(active, shouldScrollToReserve = false) {
    isQuiet = active;
    document.body.classList.toggle("is-quiet-mode", isQuiet);

    if (bannerEl) {
      bannerEl.hidden = !isQuiet;
    }

    [navBtn, mobileBtn, menuTabBtn, cardTabBtn].forEach((btn) => {
      if (!btn) return;
      btn.classList.toggle("is-active", isQuiet);
      btn.setAttribute("aria-pressed", isQuiet ? "true" : "false");
    });

    if (cardTabBtn) {
      cardTabBtn.textContent = isQuiet ? "Quiet Mode: On" : "Quiet Mode: Off";
    }

    if (reservationApi && typeof reservationApi.setZoneFilter === "function") {
      reservationApi.setZoneFilter(isQuiet ? "quiet" : "all");
    }

    try {
      localStorage.setItem(QUIET_MODE_KEY, isQuiet ? "true" : "false");
    } catch {
      // Ignore storage errors.
    }

    if (isQuiet && shouldScrollToReserve) {
      const reserveSection = document.getElementById("reserve");
      if (reserveSection) {
        reserveSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  [navBtn, mobileBtn, menuTabBtn].forEach((btn) => {
    if (!btn) return;
    btn.addEventListener("click", () => {
      applyQuietMode(!isQuiet, true);
    });
  });

  if (cardTabBtn) {
    cardTabBtn.addEventListener("click", () => {
      applyQuietMode(!isQuiet, false);
    });
  }

  if (exitBtn) {
    exitBtn.addEventListener("click", () => {
      applyQuietMode(false, false);
    });
  }

  applyQuietMode(isQuiet, false);
}

function initNewsletterForm() {
  const form = document.getElementById("newsletter-form");
  const emailInput = document.getElementById("newsletter-email");
  const statusEl = document.getElementById("newsletter-status");
  if (!form || !emailInput || !statusEl) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();
    if (!isValidEmail(email)) {
      statusEl.textContent = "Please enter a complete email address (e.g. name@example.com).";
      return;
    }

    statusEl.textContent = "Saving your subscription...";
    try {
      const res = await fetchWithTimeout(
        "/api/newsletter",
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ email })
        },
        4000
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        statusEl.textContent = data.error || "Please enter a valid email address.";
        return;
      }
      statusEl.textContent = data.alreadySubscribed
        ? `${email} is already subscribed to café updates.`
        : `Subscribed ${email} — thanks for joining Man-Made Cafe updates.`;
      form.reset();
    } catch {
      statusEl.textContent = "Could not reach the server right now. Nothing was saved — please try again later.";
    }
  });
}

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

function initCartSystem() {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("cart-backdrop");
  const openBtn = document.getElementById("cart-open-btn");
  const mobileOpenBtn = document.getElementById("mobile-cart-btn");
  const sorterOpenBtn = document.getElementById("sorter-open-cart");
  const closeBtn = document.getElementById("cart-close-btn");
  const itemsListEl = document.getElementById("cart-items-list");
  const headerCountEl = document.getElementById("header-cart-count");
  const mobileCountEl = document.getElementById("mobile-cart-count");
  const sorterSummaryEl = document.getElementById("sorter-cart-summary");
  const subtotalEl = document.getElementById("cart-subtotal");
  const footerEl = document.getElementById("cart-drawer-footer");
  const checkoutForm = document.getElementById("cart-checkout-form");
  const clearBtn = document.getElementById("cart-clear-btn");
  const errorEl = document.getElementById("cart-error");
  const orderConfirmEl = document.getElementById("cart-order-confirmation");
  const orderSummaryEl = document.getElementById("cart-order-summary");
  const orderEmailStatusEl = document.getElementById("cart-order-email-status");
  const orderMailtoEl = document.getElementById("cart-mailto-link");
  const newOrderBtn = document.getElementById("cart-new-order-btn");
  const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');
  const upiFieldsEl = document.getElementById("payment-upi-fields");
  const cardFieldsEl = document.getElementById("payment-card-fields");
  const placeOrderBtn = document.getElementById("cart-place-order-btn");

  function syncPaymentFields() {
    const selected = document.querySelector('input[name="paymentMethod"]:checked');
    const method = selected ? selected.value : "pay-at-cafe";
    if (upiFieldsEl) upiFieldsEl.hidden = method !== "upi";
    if (cardFieldsEl) cardFieldsEl.hidden = method !== "card";

    const entries = getCartEntries();
    const totalAmount = entries.reduce((sum, entry) => sum + entry.item.priceValue * entry.qty, 0);
    if (placeOrderBtn) {
      placeOrderBtn.textContent =
        method === "pay-at-cafe" ? `Place Order · ₹${totalAmount}` : `Confirm & Pay ₹${totalAmount}`;
    }
  }

  paymentRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (errorEl) errorEl.hidden = true;
      syncPaymentFields();
    });
  });

  function getCartEntries() {
    const cart = loadCart();
    return Object.entries(cart)
      .map(([id, qty]) => {
        const item = MENU_ITEMS.find((entry) => entry.id === id);
        if (!item || qty <= 0) return null;
        return { item, qty: Number(qty) };
      })
      .filter(Boolean);
  }

  function renderCart() {
    const entries = getCartEntries();
    const totalQty = entries.reduce((sum, entry) => sum + entry.qty, 0);
    const totalAmount = entries.reduce((sum, entry) => sum + entry.item.priceValue * entry.qty, 0);

    if (headerCountEl) headerCountEl.textContent = String(totalQty);
    if (mobileCountEl) mobileCountEl.textContent = String(totalQty);
    if (sorterSummaryEl) {
      sorterSummaryEl.textContent = `${totalQty} ${totalQty === 1 ? "item" : "items"} · ₹${totalAmount}`;
    }
    if (subtotalEl) subtotalEl.textContent = `₹${totalAmount}`;

    if (itemsListEl) {
      const showingConfirmation = orderConfirmEl && !orderConfirmEl.hidden;
      itemsListEl.hidden = Boolean(showingConfirmation);
      if (entries.length === 0) {
        itemsListEl.innerHTML =
          '<li class="cart-empty-msg">Your cart is empty. Add coffee, tea, or pastries from the menu.</li>';
      } else {
        itemsListEl.innerHTML = entries
          .map(
            ({ item, qty }) => `
            <li class="cart-item-row">
              <img src="${item.image}" alt="${escapeHtml(item.name)}" />
              <div class="cart-item-info">
                <strong>${escapeHtml(item.name)}</strong>
                <span>${item.price} × ${qty} = ₹${item.priceValue * qty}</span>
              </div>
              <div class="cart-item-controls">
                <div class="qty-stepper">
                  <button type="button" class="qty-btn" data-cart-dec="${item.id}" aria-label="Decrease ${escapeHtml(item.name)}">−</button>
                  <span class="qty-val">${qty}</span>
                  <button type="button" class="qty-btn" data-cart-inc="${item.id}" aria-label="Increase ${escapeHtml(item.name)}">+</button>
                </div>
                <button type="button" class="cart-remove-btn" data-cart-remove="${item.id}">Remove</button>
              </div>
            </li>
          `
          )
          .join("");
      }
    }

    if (footerEl) {
      const showingConfirmation = orderConfirmEl && !orderConfirmEl.hidden;
      footerEl.hidden = entries.length === 0 || showingConfirmation;
    }
    syncPaymentFields();
  }

  function changeQty(itemId, delta) {
    const cart = { ...loadCart() };
    const nextQty = Number(cart[itemId] || 0) + delta;
    if (nextQty <= 0) {
      delete cart[itemId];
    } else {
      cart[itemId] = nextQty;
    }
    saveCart(cart);
    if (orderConfirmEl) orderConfirmEl.hidden = true;
    renderCart();
    renderMenu();
  }

  function removeItem(itemId) {
    const cart = { ...loadCart() };
    delete cart[itemId];
    saveCart(cart);
    renderCart();
    renderMenu();
  }

  function openCart() {
    if (!drawer || !backdrop) return;
    drawer.removeAttribute("hidden");
    backdrop.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    renderCart();
  }

  function closeCart() {
    if (!drawer || !backdrop) return;
    drawer.setAttribute("hidden", "");
    backdrop.setAttribute("hidden", "");
    document.body.style.overflow = "";
  }

  [openBtn, mobileOpenBtn, sorterOpenBtn].forEach((btn) => {
    if (btn) btn.addEventListener("click", openCart);
  });

  if (closeBtn) closeBtn.addEventListener("click", closeCart);
  if (backdrop) backdrop.addEventListener("click", closeCart);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer && !drawer.hasAttribute("hidden")) {
      closeCart();
    }
  });

  if (itemsListEl) {
    itemsListEl.addEventListener("click", (event) => {
      const incBtn = event.target.closest("[data-cart-inc]");
      if (incBtn) {
        changeQty(incBtn.dataset.cartInc, 1);
        return;
      }
      const decBtn = event.target.closest("[data-cart-dec]");
      if (decBtn) {
        changeQty(decBtn.dataset.cartDec, -1);
        return;
      }
      const remBtn = event.target.closest("[data-cart-remove]");
      if (remBtn) {
        removeItem(remBtn.dataset.cartRemove);
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      saveCart({});
      if (errorEl) errorEl.hidden = true;
      renderCart();
      renderMenu();
    });
  }

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const entries = getCartEntries();
      if (entries.length === 0) return;

      const data = new FormData(checkoutForm);
      const name = String(data.get("name") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const email = String(data.get("email") || "").trim();
      const notes = String(data.get("notes") || "").trim();
      const paymentMethod = String(data.get("paymentMethod") || "pay-at-cafe");
      const upiRef = String(data.get("upiRef") || "").trim();
      const cardNumberRaw = String(data.get("cardNumber") || "").replace(/\D/g, "");
      const cardExpiry = String(data.get("cardExpiry") || "").trim();
      const cardCvvRaw = String(data.get("cardCvv") || "").replace(/\D/g, "");

      const emailValid = isValidEmail(email);
      const phoneValid = isValidPhone(phone);

      if (!name || name.length < 2 || !phoneValid || !emailValid) {
        if (errorEl) {
          errorEl.textContent = "Please enter your full name, a valid 10-digit mobile number, and a valid confirmation email.";
          errorEl.hidden = false;
        }
        return;
      }

      let paymentLabel = "Pay at Café (Cash / UPI on Pickup)";
      if (paymentMethod === "upi") {
        if (!isValidUpiOrUtr(upiRef)) {
          if (errorEl) {
            errorEl.textContent = "Please enter a valid UPI ID (e.g. name@okicici) or a 12-digit UTR number.";
            errorEl.hidden = false;
          }
          return;
        }
        paymentLabel = `UPI (${upiRef})`;
      } else if (paymentMethod === "card") {
        const cvvZero = /^0+$/.test(cardCvvRaw);
        if (!isValidLuhn(cardNumberRaw) || !isValidCardExpiry(cardExpiry) || cardCvvRaw.length < 3 || cvvZero) {
          if (errorEl) {
            errorEl.textContent =
              "Please enter a valid Luhn-verified card number, non-expired MM/YY expiry, and non-zero 3–4 digit CVV.";
            errorEl.hidden = false;
          }
          return;
        }
        paymentLabel = `Card ending •••• ${cardNumberRaw.slice(-4)} (Demo Only)`;
      }

      if (errorEl) errorEl.hidden = true;

      const orderId = `MM-ORD-${Date.now().toString(36).toUpperCase()}`;
      const totalAmount = entries.reduce((sum, entry) => sum + entry.item.priceValue * entry.qty, 0);
      const itemLines = entries.map((e) => `${e.item.name} × ${e.qty} (₹${e.item.priceValue * e.qty})`);

      if (orderSummaryEl) {
        orderSummaryEl.textContent = `Order ${orderId} for ${name} (${phone}): ${itemLines.join(", ")} — Total ₹${totalAmount} · Payment: ${paymentLabel}.`;
      }

      if (orderMailtoEl) {
        const subject = `Cafe Order (${orderId}) — ${name} (₹${totalAmount})`;
        const body = [
          `Order ID: ${orderId}`,
          `Customer Name: ${name}`,
          `Phone Number: ${phone}`,
          `Confirmation Email: ${email}`,
          `Payment Option: ${paymentLabel}`,
          `Items: ${itemLines.join("; ")}`,
          `Total: ₹${totalAmount}`,
          `Notes: ${notes || "None"}`
        ].join("\n");
        orderMailtoEl.href = `mailto:${OWNER_EMAIL}?cc=${encodeURIComponent(email)}&subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(body)}`;
      }

      saveCart({});
      if (orderConfirmEl) orderConfirmEl.hidden = false;
      checkoutForm.reset();
      syncPaymentFields();
      renderCart();
      renderMenu();

      if (orderEmailStatusEl) {
        orderEmailStatusEl.textContent = `Confirming order & sending emails...`;
        let serverOrderResult = null;
        try {
          const apiRes = await fetch("/api/orders", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({
              id: orderId,
              name,
              phone,
              email,
              paymentMethod: paymentLabel,
              items: itemLines,
              total: totalAmount,
              notes
            })
          });
          if (apiRes.ok) {
            serverOrderResult = await apiRes.json();
          }
        } catch {
          // Fallback to FormSubmit when static server is used.
        }

        if (serverOrderResult && serverOrderResult.emailSent) {
          orderEmailStatusEl.textContent = `Order confirmation email sent to ${email} and order details mailed to ${OWNER_EMAIL}.`;
          return;
        }

        try {
          const res = await fetchWithTimeout(FORMSUBMIT_AJAX_URL, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({
              _subject: `New Cafe Order (${orderId}): ₹${totalAmount} — ${name}`,
              _template: "table",
              _replyto: email,
              Order_ID: orderId,
              Customer_Name: name,
              Phone_Number: phone,
              Confirmation_Email: email,
              Payment_Option: paymentLabel,
              Items: itemLines.join(" | "),
              Total: `₹${totalAmount}`,
              Notes: notes || "None"
            })
          });
          const payload = await res.json().catch(() => ({}));
          if (res.ok && (payload.success === "true" || payload.success === true)) {
            orderEmailStatusEl.textContent = `Order details mailed to ${OWNER_EMAIL} (${paymentLabel}).`;
          } else if (payload.message && /activat/i.test(String(payload.message))) {
            orderEmailStatusEl.textContent = `Order saved, but mail relay awaits activation in ${OWNER_EMAIL}'s inbox (click "Activate Form" from FormSubmit) — or tap "Email Order to Café" below.`;
          } else {
            orderEmailStatusEl.textContent = `Order recorded on café server (${paymentLabel}). Configure SMTP/Resend or tap "Email Order to Café" below.`;
          }
        } catch {
          orderEmailStatusEl.textContent = `Order recorded on café server (${paymentLabel}). Use "Email Order to Café" if needed.`;
        }
      }
    });
  }

  if (newOrderBtn) {
    newOrderBtn.addEventListener("click", () => {
      if (orderConfirmEl) orderConfirmEl.hidden = true;
      renderCart();
      closeCart();
    });
  }

  renderCart();
  return { changeQty };
}

const FLAVOR_SLIDES = [
  {
    key: "matcha",
    itemId: "ceremonial-matcha",
    watermark: "MATCHA",
    eyebrow: "ICED MATCHA LATTE",
    title: "Matcha Ritual",
    tagline: "FIND YOUR GREEN MOMENT.",
    desc: "Ceremonial-style green matcha whisked over ice with chilled oat or regular milk, sweet cream foam (contains dairy), and subtle cardamom.",
    price: "₹160",
    tags: ["Matcha", "Oat / Milk", "Contains Dairy"],
    image: "assets/sprite-matcha.webp",
    thumb: "assets/thumb-matcha.webp",
    alt: "Iced Matcha Ritual specialty drink with splashes and floating tea leaves"
  },
  {
    key: "caramel",
    itemId: "iced-caramel-latte",
    watermark: "CARAMEL",
    eyebrow: "SALTED CARAMEL ESPRESSO",
    title: "Caramel Cloud",
    tagline: "WARM ROAST MEETS VELVET CREAM.",
    desc: "Chilled espresso shaken over ice with house salted caramel, cold milk ribbons, and dairy whipped cream.",
    price: "₹150",
    tags: ["Espresso", "Salted Caramel", "Contains Dairy"],
    image: "assets/sprite-caramel.webp",
    thumb: "assets/thumb-caramel.webp",
    alt: "Caramel Cloud iced espresso drink with caramel splashes and ice cubes"
  },
  {
    key: "berry",
    itemId: "berry-dream-latte",
    watermark: "BERRY",
    eyebrow: "BLUEBERRY LAVENDER CREAM",
    title: "Berry Dream",
    tagline: "DIVE INTO SOMETHING DREAMY.",
    desc: "Wild blueberry and lavender reduction swirled with chilled milk, ice, and whipped cream foam.",
    price: "₹160",
    tags: ["Blueberry", "Lavender", "Contains Dairy"],
    image: "assets/sprite-berry.webp",
    thumb: "assets/thumb-berry.webp",
    alt: "Berry Dream specialty iced latte with berry splashes and ice cubes"
  },
  {
    key: "citrus",
    itemId: "citrus-escape-brew",
    watermark: "CITRUS",
    eyebrow: "GOLDEN MANGO COLD BREW",
    title: "Citrus Escape",
    tagline: "A BRIGHT TASTE OF PARADISE.",
    desc: "Chilled coffee brew brightened with golden mango nectar, crisp citrus zest, and fresh mint.",
    price: "₹140",
    tags: ["Cold Brew", "Mango Citrus", "Plant-Based"],
    image: "assets/sprite-citrus.webp",
    thumb: "assets/thumb-citrus.webp",
    alt: "Citrus Escape iced beverage with golden splashes and ice cubes"
  }
];

function initFlavorShowcase(cartApi) {
  const hero = document.getElementById("flavor-hero");
  const watermarkTrack = document.getElementById("flavor-watermark-track");
  const botanicalsEl = document.getElementById("flavor-botanicals");
  const infoEl = document.getElementById("flavor-info");
  const eyebrowEl = document.getElementById("flavor-eyebrow");
  const titleEl = document.getElementById("flavor-title");
  const taglineEl = document.getElementById("flavor-tagline");
  const descEl = document.getElementById("flavor-desc");
  const priceEl = document.getElementById("flavor-price");
  const tagsEl = document.getElementById("flavor-tags");
  const addBtn = document.getElementById("flavor-add-btn");
  const stageEl = document.getElementById("flavor-visual-stage");
  const stageTrack = document.getElementById("flavor-stage-track");
  const thumbsEl = document.getElementById("flavor-thumbs");
  const prevBtn = document.getElementById("flavor-prev");
  const nextBtn = document.getElementById("flavor-next");
  const cardsStripEl = document.getElementById("signature-cards-strip");

  if (!hero || !thumbsEl || !stageTrack) return;

  const total = FLAVOR_SLIDES.length;
  const virtualSlides = [
    FLAVOR_SLIDES[total - 1],
    ...FLAVOR_SLIDES,
    FLAVOR_SLIDES[0]
  ];
  const bgLayers = Array.from(hero.querySelectorAll(".flavor-bg-layer"));

  let activeIdx = 0; // real 0..total-1
  let currentPos = 1; // virtual continuous 0..total+1 (1 = Matcha)
  let targetPos = 1;
  let velocity = 0;
  let lastTime = 0;
  let springRaf = null;
  let switchTimer = null;
  let parallaxRaf = null;
  let lastMouseEvent = null;
  let dragStartX = null;
  let dragStartPos = 1;
  let lastPointerX = 0;
  let lastPointerTime = 0;
  let dragVelocity = 0;

  // Populate seamless virtual track [CitrusClone, Matcha, Caramel, Berry, Citrus, MatchaClone]
  stageTrack.innerHTML = virtualSlides
    .map(
      (slide, vIdx) => `
      <div class="flavor-stage-slide" data-virtual-slide="${vIdx}">
        <div class="flavor-cup-shadow" aria-hidden="true"></div>
        <div class="flavor-parallax-wrap">
          <img
            ${vIdx === 1 ? 'id="flavor-hero-img"' : ""}
            class="flavor-hero-img"
            src="${slide.image}"
            alt="${escapeHtml(slide.alt)}"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    `
    )
    .join("");

  const stageSlides = Array.from(stageTrack.querySelectorAll(".flavor-stage-slide"));
  const stageParallaxWraps = stageSlides.map((s) => s.querySelector(".flavor-parallax-wrap"));
  const stageImgs = stageSlides.map((s) => s.querySelector("img"));

  // Warm-decode neighbor hero sprites gently after initial paint
  const warmDecodeNeighbors = () => {
    stageImgs.forEach((img) => {
      if (img && typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
    });
  };
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(warmDecodeNeighbors, { timeout: 600 });
  } else {
    window.setTimeout(warmDecodeNeighbors, 120);
  }

  // Populate bottom thumbnail switcher dock using crisp WebP thumbs
  thumbsEl.innerHTML = FLAVOR_SLIDES.map(
    (slide, idx) => `
      <button
        type="button"
        class="flavor-thumb-btn ${idx === 0 ? "is-active" : ""}"
        data-slide-idx="${idx}"
        role="tab"
        aria-selected="${idx === 0 ? "true" : "false"}"
        aria-label="${escapeHtml(slide.title)}"
      >
        <img src="${slide.thumb || slide.image}" alt="${escapeHtml(slide.title)}" loading="eager" decoding="async" />
      </button>
    `
  ).join("");
  const thumbBtns = Array.from(thumbsEl.querySelectorAll(".flavor-thumb-btn"));

  // Populate 4 vibrant signature cards at top of #menu
  if (cardsStripEl) {
    cardsStripEl.innerHTML = FLAVOR_SLIDES.map(
      (slide, idx) => `
        <article class="sig-card" data-flavor="${slide.key}" data-slide-idx="${idx}">
          <div class="sig-card-media">
            <img src="${slide.image}" alt="${escapeHtml(slide.title)}" loading="lazy" />
          </div>
          <div class="sig-card-meta">
            <h3>${escapeHtml(slide.title)}</h3>
            <p>${escapeHtml(slide.tags.join(" · "))}</p>
          </div>
          <div class="sig-card-foot">
            <span class="sig-card-price">${slide.price}</span>
            <button type="button" class="sig-card-add" data-sig-add="${slide.itemId}">
              + Add
            </button>
          </div>
        </article>
      `
    ).join("");

    cardsStripEl.addEventListener("click", (event) => {
      const addSigBtn = event.target.closest("[data-sig-add]");
      if (addSigBtn && cartApi) {
        cartApi.changeQty(addSigBtn.dataset.sigAdd, 1);
        const orig = addSigBtn.textContent;
        addSigBtn.textContent = "Added ✓";
        window.setTimeout(() => {
          addSigBtn.textContent = orig;
        }, 900);
        return;
      }
      const cardEl = event.target.closest("[data-slide-idx]");
      if (cardEl) {
        goToSlide(Number(cardEl.dataset.slideIdx), null, true);
        hero.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  function populateCopy(slide) {
    if (eyebrowEl) eyebrowEl.textContent = slide.eyebrow;
    if (titleEl) titleEl.textContent = slide.title;
    if (taglineEl) taglineEl.textContent = slide.tagline;
    if (descEl) descEl.textContent = slide.desc;
    if (priceEl) priceEl.textContent = slide.price;
    if (tagsEl) {
      tagsEl.innerHTML = slide.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join("");
    }
  }

  function realFromVirtual(vPos) {
    const rounded = Math.round(vPos);
    return (((rounded - 1) % total) + total) % total;
  }

  function updateActiveMeta(realIdx, dir = 1, animateCopy = true) {
    if (realIdx === activeIdx && animateCopy) return;
    activeIdx = realIdx;
    const slide = FLAVOR_SLIDES[activeIdx];
    hero.dataset.flavor = slide.key;

    bgLayers.forEach((layer) => {
      layer.classList.toggle("is-active", layer.dataset.bg === slide.key);
    });

    thumbBtns.forEach((btn, idx) => {
      const isCurrent = idx === activeIdx;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-selected", isCurrent ? "true" : "false");
    });

    stageSlides.forEach((slideEl, vIdx) => {
      slideEl.classList.toggle("is-active", vIdx === activeIdx + 1);
    });

    stageImgs.forEach((img, vIdx) => {
      if (!img) return;
      if (vIdx === activeIdx + 1) {
        img.id = "flavor-hero-img";
      } else if (img.id === "flavor-hero-img") {
        img.removeAttribute("id");
      }
    });

    if (!animateCopy) {
      populateCopy(slide);
      return;
    }

    window.clearTimeout(switchTimer);
    if (infoEl) {
      infoEl.classList.remove("is-switching-next", "is-switching-prev");
      infoEl.classList.add(dir >= 0 ? "is-switching-next" : "is-switching-prev");
    }
    switchTimer = window.setTimeout(() => {
      populateCopy(slide);
      if (infoEl) infoEl.classList.remove("is-switching-next", "is-switching-prev");
    }, 95);
  }

  function renderContinuousStage() {
    stageTrack.style.transform = `translate3d(${(-currentPos * 100).toFixed(3)}%, 0, 0)`;
    if (watermarkTrack) {
      watermarkTrack.style.transform = `translate3d(${(-currentPos * 100).toFixed(3)}%, 0, 0)`;
    }

    for (let vIdx = 0; vIdx < stageSlides.length; vIdx++) {
      const d = vIdx - currentPos;
      const absD = Math.abs(d);
      const slideEl = stageSlides[vIdx];
      if (absD >= 0.88) {
        if (slideEl.style.opacity !== "0") {
          slideEl.style.opacity = "0";
        }
        continue;
      }
      const clampedD = Math.max(-1.0, Math.min(1.0, d));
      const scale = 1 - Math.min(1, absD) * 0.14;
      const rot = clampedD * 5.2;
      const op = Math.max(0, Math.min(1, 1 - absD * 1.14));
      slideEl.style.opacity = op.toFixed(3);
      slideEl.style.transform = `scale(${scale.toFixed(4)}) rotate(${rot.toFixed(2)}deg) translate3d(0, 0, 0)`;
      if (absD > 0.25 && stageParallaxWraps[vIdx] && stageParallaxWraps[vIdx].style.transform) {
        stageParallaxWraps[vIdx].style.transform = "";
      }
    }
  }

  function stepSpring(now) {
    const rawDt = lastTime ? (now - lastTime) / 1000 : 1 / 60;
    lastTime = now;
    const dt = Math.min(0.032, Math.max(0.004, rawDt));

    if (dragStartX !== null) {
      // Smooth sub-frame tracking toward finger/pointer target
      const follow = 1 - Math.exp(-36 * dt);
      currentPos += (targetPos - currentPos) * follow;
      renderContinuousStage();
      const nearest = realFromVirtual(currentPos);
      if (nearest !== activeIdx) {
        updateActiveMeta(nearest, currentPos >= dragStartPos ? 1 : -1, true);
      }
      springRaf = window.requestAnimationFrame(stepSpring);
      return;
    }

    // Critically damped spring physics toward targetPos
    const stiffness = 210;
    const damping = 26;
    const displacement = currentPos - targetPos;
    const accel = -stiffness * displacement - damping * velocity;
    velocity += accel * dt;
    currentPos += velocity * dt;

    if (Math.abs(displacement) < 0.0008 && Math.abs(velocity) < 0.004) {
      currentPos = targetPos;
      velocity = 0;

      // Seamlessly wrap clone positions back into 1..total with zero visible change
      if (currentPos <= 0.5) {
        currentPos += total;
        targetPos += total;
      } else if (currentPos >= total + 0.5) {
        currentPos -= total;
        targetPos -= total;
      }

      renderContinuousStage();
      lastTime = 0;
      springRaf = null;
      return;
    }

    renderContinuousStage();
    springRaf = window.requestAnimationFrame(stepSpring);
  }

  function startSpringLoop() {
    if (!springRaf) {
      lastTime = performance.now();
      springRaf = window.requestAnimationFrame(stepSpring);
    }
  }

  function goToSlide(nextRealIdx, dirHint = null, animate = true) {
    const normalized = ((nextRealIdx % total) + total) % total;
    if (!animate) {
      currentPos = targetPos = normalized + 1;
      velocity = 0;
      updateActiveMeta(normalized, 1, false);
      renderContinuousStage();
      return;
    }

    // Before launching new slide, normalize if resting near wrap boundary
    if (currentPos <= 0.5) {
      currentPos += total;
    } else if (currentPos >= total + 0.5) {
      currentPos -= total;
    }

    const baseVirtual = Math.round(currentPos);
    const currentReal = realFromVirtual(baseVirtual);
    let delta = normalized - currentReal;
    if (dirHint === 1 && delta <= 0) {
      delta += total;
    } else if (dirHint === -1 && delta >= 0) {
      delta -= total;
    } else if (dirHint === null) {
      // Pick shortest wrap direction when clicking thumbnails
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
    }

    targetPos = Math.max(0, Math.min(total + 1, baseVirtual + delta));
    updateActiveMeta(normalized, delta >= 0 ? 1 : -1, true);
    startSpringLoop();
  }

  thumbsEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-slide-idx]");
    if (!btn) return;
    goToSlide(Number(btn.dataset.slideIdx), null, true);
  });

  if (prevBtn) prevBtn.addEventListener("click", () => goToSlide(activeIdx - 1, -1, true));
  if (nextBtn) nextBtn.addEventListener("click", () => goToSlide(activeIdx + 1, 1, true));

  if (addBtn && cartApi) {
    addBtn.addEventListener("click", () => {
      const slide = FLAVOR_SLIDES[activeIdx];
      cartApi.changeQty(slide.itemId, 1);
      addBtn.textContent = "Added to Cart ✓";
      window.setTimeout(() => {
        addBtn.textContent = "+ Add to Order";
      }, 1100);
    });
  }

  // Real-time interactive drag-to-unlock carousel across Hero (velocity & position spring)
  hero.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button, a")) return;
    if (currentPos <= 0.5) currentPos += total;
    if (currentPos >= total + 0.5) currentPos -= total;
    dragStartX = event.clientX;
    dragStartPos = currentPos;
    targetPos = currentPos;
    velocity = 0;
    dragVelocity = 0;
    lastPointerX = event.clientX;
    lastPointerTime = performance.now();
    hero.classList.add("is-dragging");
    startSpringLoop();
  });

  hero.addEventListener("pointermove", (event) => {
    if (dragStartX === null) return;
    const now = performance.now();
    const dtMs = Math.max(4, now - lastPointerTime);
    dragVelocity = ((lastPointerX - event.clientX) / dtMs) * 1000;
    lastPointerX = event.clientX;
    lastPointerTime = now;

    const dragWidth = Math.max(320, (stageEl && stageEl.offsetWidth) || window.innerWidth * 0.55);
    const dx = event.clientX - dragStartX;
    targetPos = Math.max(0, Math.min(total + 1, dragStartPos - dx / dragWidth));
  });

  const finishDrag = (event) => {
    if (dragStartX === null) return;
    const dx = (event && typeof event.clientX === "number" ? event.clientX : lastPointerX) - dragStartX;
    dragStartX = null;
    hero.classList.remove("is-dragging");

    const dragWidth = Math.max(320, (stageEl && stageEl.offsetWidth) || window.innerWidth * 0.55);
    const vSlide = dragVelocity / dragWidth;
    velocity = Math.max(-5, Math.min(5, vSlide));

    let nextVirtual = Math.round(targetPos);
    if (Math.abs(dx) > 48 || Math.abs(vSlide) > 0.65) {
      const stepDir = dx < 0 || vSlide > 0.65 ? 1 : -1;
      nextVirtual = Math.round(dragStartPos) + stepDir;
    }
    targetPos = Math.max(0, Math.min(total + 1, nextVirtual));
    const targetReal = realFromVirtual(targetPos);
    updateActiveMeta(targetReal, targetPos >= dragStartPos ? 1 : -1, true);
    startSpringLoop();
  };

  hero.addEventListener("pointerup", finishDrag);
  hero.addEventListener("pointercancel", finishDrag);

  // Keyboard arrow navigation when Hero is visible
  document.addEventListener("keydown", (event) => {
    if (event.target.closest("input, textarea, select")) return;
    if (window.scrollY > hero.offsetHeight * 0.75) return;
    if (event.key === "ArrowRight") {
      goToSlide(activeIdx + 1, 1, true);
    } else if (event.key === "ArrowLeft") {
      goToSlide(activeIdx - 1, -1, true);
    }
  });

  // Subtle depth parallax on cursor move (idle only, throttled to rAF & applied to wrapper so cupFloat stays smooth)
  if (stageEl) {
    let heroRect = hero.getBoundingClientRect();
    window.addEventListener(
      "resize",
      () => {
        heroRect = hero.getBoundingClientRect();
      },
      { passive: true }
    );

    const flushParallax = () => {
      parallaxRaf = null;
      if (!lastMouseEvent || dragStartX !== null || springRaf !== null) return;
      const w = heroRect.width || window.innerWidth || 1;
      const h = heroRect.height || window.innerHeight || 1;
      const nx = (lastMouseEvent.clientX - heroRect.left) / w - 0.5;
      const ny = (lastMouseEvent.clientY - heroRect.top) / h - 0.5;
      const activeWrap = stageParallaxWraps[activeIdx + 1];
      if (activeWrap) {
        activeWrap.style.transform = `translate3d(${(nx * -14).toFixed(1)}px, ${(ny * -10).toFixed(1)}px, 0) rotate(${(nx * 2.4).toFixed(2)}deg)`;
      }
      if (botanicalsEl) {
        botanicalsEl.style.transform = `translate3d(${(nx * 24).toFixed(1)}px, ${(ny * 16).toFixed(1)}px, 0)`;
      }
    };

    hero.addEventListener("mouseenter", () => {
      heroRect = hero.getBoundingClientRect();
    });

    hero.addEventListener(
      "mousemove",
      (event) => {
        if (dragStartX !== null || springRaf !== null) return;
        lastMouseEvent = event;
        if (!parallaxRaf) {
          parallaxRaf = window.requestAnimationFrame(flushParallax);
        }
      },
      { passive: true }
    );

    hero.addEventListener("mouseleave", () => {
      lastMouseEvent = null;
      if (parallaxRaf) {
        window.cancelAnimationFrame(parallaxRaf);
        parallaxRaf = null;
      }
      const activeWrap = stageParallaxWraps[activeIdx + 1];
      if (activeWrap) activeWrap.style.transform = "";
      if (botanicalsEl) botanicalsEl.style.transform = "";
    });
  }

  goToSlide(0, 1, false);
}

function create3DLidRenderer() {
  const SEGMENTS = 36;
  const LID_PROFILE = [
    { r: 184, y: 0, inner: false, ao: 0.78 },
    { r: 189, y: 5, inner: false, ao: 0.9 },
    { r: 189, y: 12, inner: false, ao: 0.96 },
    { r: 182, y: 18, inner: false, ao: 0.94 },
    { r: 177, y: 20, inner: false, ao: 0.9 },
    { r: 174, y: 27, inner: false, ao: 1.0 },
    { r: 166, y: 31, inner: false, ao: 0.96 },
    { r: 160, y: 46, inner: false, ao: 0.98 },
    { r: 153, y: 62, inner: false, ao: 1.0 },
    { r: 149, y: 70, inner: false, ao: 1.0 },
    { r: 140, y: 73, inner: false, ao: 1.0 },
    { r: 130, y: 71, inner: false, ao: 0.96 },
    { r: 124, y: 63, inner: false, ao: 0.88 },
    { r: 88, y: 62, inner: false, ao: 0.92 },
    { r: 44, y: 62, inner: false, ao: 0.94 },
    { r: 0, y: 62, inner: false, ao: 0.94 },
    { r: 0, y: 56, inner: true, ao: 0.52 },
    { r: 60, y: 56, inner: true, ao: 0.54 },
    { r: 116, y: 56, inner: true, ao: 0.58 },
    { r: 126, y: 64, inner: true, ao: 0.62 },
    { r: 144, y: 65, inner: true, ao: 0.65 },
    { r: 154, y: 32, inner: true, ao: 0.68 },
    { r: 172, y: 20, inner: true, ao: 0.72 },
    { r: 177, y: 12, inner: true, ao: 0.78 },
    { r: 176, y: 3, inner: true, ao: 0.74 },
    { r: 184, y: 0, inner: true, ao: 0.74 }
  ];

  function spoutElevation(ringIdx, theta) {
    if (ringIdx < 6 || ringIdx > 12) return 0;
    const dTheta = Math.atan2(Math.sin(theta - 0.58), Math.cos(theta - 0.58));
    const span = 0.58;
    if (Math.abs(dTheta) >= span) return 0;
    const bell = Math.pow(Math.cos((dTheta / span) * (Math.PI / 2)), 1.8);
    const ringWeights = { 6: 0.12, 7: 0.4, 8: 0.75, 9: 1.0, 10: 1.0, 11: 0.78, 12: 0.18 };
    return 14 * bell * (ringWeights[ringIdx] || 0);
  }

  function norm3(x, y, z) {
    const len = Math.hypot(x, y, z) || 1;
    return [x / len, y / len, z / len];
  }

  const L1 = norm3(-0.52, 0.72, 0.46);
  const L2 = norm3(0.68, 0.38, 0.35);
  const V = [0, 0, 1];
  const H1 = norm3(L1[0] + V[0], L1[1] + V[1], L1[2] + V[2]);

  function rotatePoint(pt, rx, ry, rz) {
    const cz = Math.cos(rz), sz = Math.sin(rz);
    const x1 = pt.x * cz - pt.y * sz;
    const y1 = pt.x * sz + pt.y * cz;
    const z1 = pt.z;

    const cy = Math.cos(ry), sy = Math.sin(ry);
    const x2 = x1 * cy + z1 * sy;
    const y2 = y1;
    const z2 = -x1 * sy + z1 * cy;

    const cx = Math.cos(rx), sx = Math.sin(rx);
    return {
      x: x2,
      y: y2 * cx - z2 * sx,
      z: y2 * sx + z2 * cx
    };
  }

  function projectPoint(rot, centerX, centerY, scale) {
    const fov = 1480;
    const persp = fov / Math.max(250, fov - rot.z);
    return {
      px: centerX + rot.x * scale * persp,
      py: centerY - rot.y * scale * persp,
      depth: rot.z
    };
  }

  return function drawLid(ctx, { cx, cy, rx, ry, rz, scale = 1, shadowAlpha = 0.22 }) {
    const grid = [];
    for (let r = 0; r < LID_PROFILE.length; r++) {
      const p = LID_PROFILE[r];
      const row = [];
      for (let s = 0; s < SEGMENTS; s++) {
        const theta = (s / SEGMENTS) * Math.PI * 2;
        const boost = spoutElevation(r, theta);
        const base = { x: p.r * Math.cos(theta), y: p.y + boost, z: p.r * Math.sin(theta) };
        const rot = rotatePoint(base, rx, ry, rz);
        const proj = projectPoint(rot, cx, cy, scale);
        row.push({ inner: p.inner, ao: p.ao, theta, rot, proj });
      }
      grid.push(row);
    }

    const quads = [];
    for (let r = 0; r < LID_PROFILE.length - 1; r++) {
      for (let s = 0; s < SEGMENTS; s++) {
        const sNext = (s + 1) % SEGMENTS;
        const v0 = grid[r][s];
        const v1 = grid[r][sNext];
        const v2 = grid[r + 1][sNext];
        const v3 = grid[r + 1][s];

        const ux = v1.rot.x - v0.rot.x;
        const uy = v1.rot.y - v0.rot.y;
        const uz = v1.rot.z - v0.rot.z;
        const vx = v3.rot.x - v0.rot.x;
        const vy = v3.rot.y - v0.rot.y;
        const vz = v3.rot.z - v0.rot.z;
        let nx = vy * uz - vz * uy;
        let ny = vz * ux - vx * uz;
        let nz = vx * uy - vy * ux;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        nx /= nLen;
        ny /= nLen;
        nz /= nLen;

        if (nz < 0) {
          nx = -nx;
          ny = -ny;
          nz = -nz;
        }

        const avgZ = (v0.rot.z + v1.rot.z + v2.rot.z + v3.rot.z) * 0.25;
        const diff1 = Math.max(0, nx * L1[0] + ny * L1[1] + nz * L1[2]);
        const diff2 = Math.max(0, nx * L2[0] + ny * L2[1] + nz * L2[2]);
        const spec = Math.pow(Math.max(0, nx * H1[0] + ny * H1[1] + nz * H1[2]), 24);
        const rim = Math.pow(1 - Math.abs(nz), 2.4) * Math.max(0, ny * 0.6 + 0.4);
        const bounce = Math.max(0, -ny) * 0.12;

        const ao = (v0.ao + v3.ao) * 0.5;
        const isInner = v0.inner || v3.inner;

        const baseR = isInner ? 44 : 68;
        const baseG = isInner ? 29 : 48;
        const baseB = isInner ? 21 : 36;

        const light = ao * ((isInner ? 0.34 : 0.45) + diff1 * 0.6 + diff2 * 0.22 + bounce);
        const specAmt = (isInner ? 0.14 : 0.4) * spec + (isInner ? 0.06 : 0.18) * rim;

        const cr = Math.min(242, Math.round(baseR * light + 215 * specAmt));
        const cg = Math.min(228, Math.round(baseG * light + 195 * specAmt));
        const cb = Math.min(212, Math.round(baseB * light + 175 * specAmt));

        const dTheta = Math.abs(Math.atan2(Math.sin(v0.theta - 0.58), Math.cos(v0.theta - 0.58)));
        const isSipHole = r === 10 && dTheta < 0.16;

        quads.push({
          avgZ,
          pts: [v0.proj, v1.proj, v2.proj, v3.proj],
          color: isSipHole ? "rgb(20, 12, 8)" : `rgb(${cr}, ${cg}, ${cb})`
        });
      }
    }

    quads.sort((a, b) => a.avgZ - b.avgZ);

    ctx.save();
    if (shadowAlpha > 0.01) {
      const shGrad = ctx.createRadialGradient(cx, cy + 28 * scale, 10 * scale, cx, cy + 28 * scale, 196 * scale);
      shGrad.addColorStop(0, `rgba(30, 18, 10, ${(shadowAlpha * 0.95).toFixed(2)})`);
      shGrad.addColorStop(1, "rgba(30, 18, 10, 0)");
      ctx.fillStyle = shGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 28 * scale, 196 * scale, 64 * scale, rz, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < quads.length; i++) {
      const q = quads[i];
      ctx.beginPath();
      ctx.moveTo(q.pts[0].px, q.pts[0].py);
      ctx.lineTo(q.pts[1].px, q.pts[1].py);
      ctx.lineTo(q.pts[2].px, q.pts[2].py);
      ctx.lineTo(q.pts[3].px, q.pts[3].py);
      ctx.closePath();
      ctx.fillStyle = q.color;
      ctx.fill();
      ctx.strokeStyle = q.color;
      ctx.lineWidth = 0.7;
      ctx.stroke();
    }

    const ventRot = rotatePoint({ x: -46, y: 62.5, z: 10 }, rx, ry, rz);
    const ventNorm = rotatePoint({ x: 0, y: 1, z: 0 }, rx, ry, rz);
    if (ventNorm.z > 0.08) {
      const vp = projectPoint(ventRot, cx, cy, scale);
      ctx.fillStyle = "rgba(22, 13, 9, 0.92)";
      ctx.beginPath();
      ctx.ellipse(vp.px, vp.py, 4.2 * scale, Math.max(1.2, 4.2 * ventNorm.z * scale), rz, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  };
}

function initCoffeeScrollBackground() {
  const bgWrap = document.getElementById("scroll-coffee-bg");
  const stage = document.getElementById("coffee-cup-stage");
  const splashClip = document.getElementById("coffee-splash-clip");
  const splashLayer = document.getElementById("coffee-splash-layer");
  const canvas = document.getElementById("coffee-fx-canvas");
  const hero = document.getElementById("flavor-hero");

  if (!bgWrap || !stage || !splashClip || !splashLayer || !canvas) return;

  const ctx = canvas.getContext("2d");
  const drawLid = create3DLidRenderer();
  const clamp = (val, min, max) => Math.min(max, Math.max(min, val));
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const droplets = Array.from({ length: 22 }, (_, i) => {
    const spread = (i / 21) * 2 - 1;
    const angle = -Math.PI / 2 + spread * 1.05 + Math.sin(i * 2.1) * 0.14;
    const speed = 260 + ((i * 53) % 210);
    return {
      x0: 512 + spread * 95,
      y0: 468,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 90,
      gravity: 310 + (i % 4) * 45,
      radius: 4 + (i % 5) * 2.1,
      delay: 0.18 + (i % 6) * 0.045,
      crema: i % 3 === 0
    };
  });

  let lastCanvasP = -1;

  function drawCanvasEffects(p) {
    if (!ctx || Math.abs(p - lastCanvasP) < 0.0012) return;
    lastCanvasP = p;
    const canvasScale = canvas.width / 1024;
    ctx.setTransform(canvasScale, 0, 0, canvasScale, 0, 0);
    ctx.clearRect(0, 0, 1024, 1024);

    // Subtle live steam curls when lid lifts
    const steamFade =
      clamp((p - 0.04) / 0.14, 0, 1) * (1 - clamp((p - 0.42) / 0.25, 0, 1));
    if (steamFade > 0.01) {
      ctx.save();
      ctx.lineCap = "round";
      for (let i = 0; i < 4; i++) {
        const baseX = 435 + i * 52;
        const rise = 70 + p * 220 + i * 18;
        const sway = Math.sin(p * 10 + i * 1.7) * 22;
        ctx.strokeStyle = `rgba(120, 96, 74, ${(0.22 * steamFade).toFixed(3)})`;
        ctx.lineWidth = 10 - i * 1.4;
        ctx.beginPath();
        ctx.moveTo(baseX, 462);
        ctx.bezierCurveTo(
          baseX - 24 + sway,
          462 - rise * 0.38,
          baseX + 26 - sway,
          462 - rise * 0.72,
          baseX + sway * 0.6,
          462 - rise
        );
        ctx.stroke();
      }
      ctx.restore();
    }

    // Parabolic flying espresso & golden-crema droplets
    if (p > 0.18) {
      droplets.forEach((d) => {
        const localT = clamp((p - d.delay) / (0.98 - d.delay), 0, 1);
        if (localT <= 0.01) return;
        const t = easeOutCubic(localT) * 1.15;
        const x = d.x0 + d.vx * t;
        const y = d.y0 + d.vy * t + 0.5 * d.gravity * t * t;
        if (y > 495 && t > 0.25) return;

        const r = d.radius * (0.55 + 0.55 * Math.sin(localT * Math.PI * 0.85));
        const alpha = clamp(localT * 4, 0, 1) * (1 - clamp((localT - 0.78) / 0.22, 0, 1));

        ctx.save();
        ctx.globalAlpha = alpha * 0.92;
        ctx.fillStyle = d.crema ? "#b87a42" : "#3a1e0e";
        ctx.beginPath();
        ctx.ellipse(x, y, r * 0.9, r * 1.2, Math.atan2(d.vy + d.gravity * t, d.vx) + Math.PI / 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(255, 244, 226, 0.72)";
        ctx.beginPath();
        ctx.arc(x - r * 0.25, y - r * 0.28, Math.max(1.2, r * 0.26), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }

    // Watertight 3D Molded Cap Mesh (seated flush on cup-open rim at p=0; lifts & rotates in 3D!)
    const lidRaw = clamp(p / 0.88, 0, 1);
    const lidP = lidRaw * lidRaw * (3 - 2 * lidRaw);
    const deg = Math.PI / 180;
    const lidCx = 512 - 220 * lidP;
    const lidCy = 498 - 305 * lidP;
    const lidRx = (10.5 - 58 * Math.sin(lidP * Math.PI * 0.82)) * deg;
    const lidRy = (-22 * lidP) * deg;
    const lidRz = (-46 * lidP + 18 * Math.sin(lidP * Math.PI)) * deg;
    const lidScale = 1 - 0.04 * lidP;
    const lidShadow = 0.16 + 0.14 * lidP;

    drawLid(ctx, {
      cx: lidCx,
      cy: lidCy,
      rx: lidRx,
      ry: lidRy,
      rz: lidRz,
      scale: lidScale,
      shadowAlpha: lidShadow
    });
  }

  let targetP = 0;
  let currentP = 0;
  let rafId = null;
  let cachedHeroHeight = hero ? hero.offsetHeight : 700;
  let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  let cachedIsDesktop = window.innerWidth > 960;

  function refreshScrollLayoutCache() {
    cachedHeroHeight = hero ? hero.offsetHeight : 700;
    cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    cachedIsDesktop = window.innerWidth > 960;
  }

  function computeScrollMetrics() {
    const startY = Math.max(0, cachedHeroHeight * 0.55);
    const span = Math.max(1, cachedMaxScroll - startY);
    const p = clamp((window.scrollY - startY) / span, 0, 1);
    const visibility = clamp((window.scrollY - cachedHeroHeight * 0.32) / Math.max(120, cachedHeroHeight * 0.35), 0, 1);
    return { p, visibility };
  }

  function renderFrame(p, visibility) {
    bgWrap.style.opacity = visibility.toFixed(3);
    if (visibility <= 0.005) {
      return;
    }

    const spRaw = clamp((p - 0.1) / 0.72, 0, 1);
    const sp = easeOutCubic(spRaw);
    splashLayer.style.opacity = spRaw > 0.005 ? Math.min(1, sp * 1.15).toFixed(3) : "0";

    const splashY = (18 * (1 - sp)).toFixed(2);
    const splashScaleX = (0.74 + 0.32 * sp).toFixed(3);
    const splashScaleY = (0.38 + 0.72 * sp).toFixed(3);
    splashLayer.style.transform = `translate3d(0, ${splashY}%, 0) scale(${splashScaleX}, ${splashScaleY})`;

    const cupX = cachedIsDesktop ? "18vw" : "0px";
    const cupTilt = (3.2 * Math.sin(p * Math.PI)).toFixed(2);
    const cupScale = (0.98 + 0.08 * easeOutCubic(p)).toFixed(3);
    const cupY = (-14 - 10 * p).toFixed(1);
    const stageOpacity = cachedIsDesktop ? 0.42 : 0.16;

    stage.style.opacity = stageOpacity.toFixed(3);
    stage.style.transform = `translate3d(${cupX}, ${cupY}px, 0) scale(${cupScale}) rotate(${cupTilt}deg)`;

    drawCanvasEffects(p);
  }

  if ("ResizeObserver" in window && document.body) {
    const bodyObserver = new ResizeObserver(refreshScrollLayoutCache);
    bodyObserver.observe(document.body);
  }

  if (prefersReducedMotion) {
    renderFrame(0.8, 0.52);
    return;
  }

  let targetVis = 0;
  let currentVis = 0;

  function tick() {
    const diffP = targetP - currentP;
    const diffV = targetVis - currentVis;
    if (Math.abs(diffP) < 0.0012 && Math.abs(diffV) < 0.002) {
      currentP = targetP;
      currentVis = targetVis;
      renderFrame(currentP, currentVis);
      rafId = null;
      return;
    }
    currentP += diffP * 0.24;
    currentVis += diffV * 0.28;
    renderFrame(currentP, currentVis);
    rafId = window.requestAnimationFrame(tick);
  }

  function updateTarget() {
    const m = computeScrollMetrics();
    targetP = m.p;
    targetVis = m.visibility;
    if (!rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  window.addEventListener("scroll", updateTarget, { passive: true });
  window.addEventListener("resize", () => {
    refreshScrollLayoutCache();
    updateTarget();
  }, { passive: true });
  refreshScrollLayoutCache();
  const initial = computeScrollMetrics();
  currentP = targetP = initial.p;
  currentVis = targetVis = initial.visibility;
  renderFrame(currentP, currentVis);
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const cartApi = initCartSystem();
  initFlavorShowcase(cartApi);
  renderMenu();
  initMenuFilters(cartApi);
  initHeaderEffects();
  const reservationApi = initReservationSystem();
  initQuietMode(reservationApi);
  initNewsletterForm();
  initScrollReveal();
  initCoffeeScrollBackground();
});
