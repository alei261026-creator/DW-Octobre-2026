/* ==========================================================================
   JOYERÍA RUBÍ - INTERACCIONES (JavaScript puro, sin dependencias)
   Módulos: 1) menú móvil  2) navegación activa  3) carrito  4) tienda
            5) producto  6) contacto/FAQ  7) newsletter
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initActiveNav();
  initCart();
  initSearch();
  initCartPage();
  initAccountPage();
  initShop();
  initProductPage();
  initContactPage();
  initNewsletter();
});

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

const CART_KEY = "rubi-cart";
const COUNT_KEY = "rubi-cart-count";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function formatPrice(value) {
  try {
    return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(value);
  } catch (error) {
    return `${Number(value).toFixed(2)} €`;
  }
}

function normalizeCart(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item) => item && typeof item === "object")
    .map((item) => ({
      id: String(item.id || item.name || "producto"),
      name: String(item.name || "Producto"),
      price: Number(item.price) || 0,
      image: String(item.image || ""),
      qty: Math.min(10, Math.max(1, parseInt(item.qty, 10) || 1))
    }));
}

function getCart() {
  try { return normalizeCart(JSON.parse(localStorage.getItem(CART_KEY) || "[]")); }
  catch (error) { return []; }
}

function cartTotalCount(items) {
  return items.reduce((total, item) => total + item.qty, 0);
}

function writeCart(items) {
  const cart = normalizeCart(items);
  const count = cartTotalCount(cart);
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    localStorage.setItem(COUNT_KEY, String(count));
  } catch (error) { /* almacenamiento no disponible */ }
  updateCartBadges(count);
  return cart;
}

function getCartCount() {
  return cartTotalCount(getCart());
}

function setCartCount(count) {
  try { localStorage.setItem(COUNT_KEY, String(count)); } catch (error) {}
  updateCartBadges(count);
}

const ORDER_KEY = "rubi-orders";
const ACCOUNT_KEY = "rubi-account";
const ORDER_STATUSES = ["confirmado", "preparando", "enviado", "entregado"];
const STATUS_LABELS = {
  confirmado: "Confirmado",
  preparando: "Preparando",
  enviado: "Enviado",
  entregado: "Entregado",
};

function getAccount() {
  const fallback = {
    name: "Cliente Rubí",
    email: "demo@joyeriarubi.es",
    phone: "",
    address: "",
    googleConnected: true,
  };
  try {
    return Object.assign(fallback, JSON.parse(localStorage.getItem(ACCOUNT_KEY) || "{}"));
  } catch (error) {
    return fallback;
  }
}

function writeAccount(account) {
  try { localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account)); } catch (error) {}
  return account;
}

function getOrders() {
  try {
    const raw = JSON.parse(localStorage.getItem(ORDER_KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch (error) {
    return [];
  }
}

function writeOrders(orders) {
  try { localStorage.setItem(ORDER_KEY, JSON.stringify(orders)); } catch (error) {}
  return orders;
}

function formatDate(value) {
  try {
    return new Intl.DateTimeFormat("es-ES", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(value));
  } catch (error) {
    return String(value || "").slice(0, 10);
  }
}

function createOrder(items, customer) {
  const safeItems = normalizeCart(items);
  const subtotal = safeItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 100 ? 0 : 4.95;
  const now = new Date();
  const eta = new Date(now.getTime() + 3 * 86400000);
  const order = {
    id: `RB-${String(now.getTime()).slice(-6)}`,
    createdAt: now.toISOString(),
    items: safeItems,
    subtotal,
    shipping,
    total: subtotal + shipping,
    status: "confirmado",
    statusHistory: [{ status: "confirmado", date: now.toISOString() }],
    estimatedDelivery: eta.toISOString(),
    customer: {
      name: customer.name || "Cliente Rubí",
      email: customer.email || "demo@joyeriarubi.es",
      address: customer.address || "Dirección pendiente de indicar",
    },
  };
  writeOrders([order, ...getOrders()]);
  return order;
}

function advanceOrderStatus(id, delivered = false) {
  const orders = getOrders();
  const order = orders.find((entry) => entry.id === id);
  if (!order) return null;
  if (delivered) {
    order.status = "entregado";
  } else {
    const index = ORDER_STATUSES.indexOf(order.status);
    if (index < ORDER_STATUSES.length - 1) order.status = ORDER_STATUSES[index + 1];
  }
  order.statusHistory = order.statusHistory || [];
  order.statusHistory.push({ status: order.status, date: new Date().toISOString() });
  writeOrders(orders);
  return order;
}

function addToCart(product, qty = 1) {
  if (!product) return;
  const cart = getCart();
  const id = product.id || product.name || "producto";
  const existing = cart.find((item) => item.id === id);
  const amount = Math.min(10, Math.max(1, parseInt(qty, 10) || 1));
  if (existing) {
    existing.qty = Math.min(10, existing.qty + amount);
  } else {
    cart.push({
      id,
      name: product.name || "Producto",
      price: Number(product.price) || 0,
      image: product.image || "",
      qty: amount
    });
  }
  writeCart(cart);
  showToast(`${product.name || "Producto"} añadido al carrito.`);
}

function addToCartFromElement(element, qty = 1) {
  const card = element.closest(".product-card");
  const data = Object.assign({}, card ? card.dataset : {}, element.dataset);
  const image = data.image || (card && card.querySelector("img") ? card.querySelector("img").getAttribute("src") : "");
  addToCart({
    id: data.id || data.name || "producto",
    name: data.name || "Producto",
    price: parseFloat(data.price) || 0,
    image
  }, qty);
}

function updateCartBadges(count) {
  document.querySelectorAll(".cart-count").forEach((badge) => {
    badge.textContent = String(count);
    badge.hidden = count === 0;
  });
  document.querySelectorAll(".cart-button").forEach((button) => {
    button.setAttribute("aria-label", `Carrito de compra, ${count} artículos`);
  });
}

function initCart() {
  // El carrito empieza vacío: se normaliza y el contador se deriva de los artículos.
  writeCart(getCart());

  document.querySelectorAll("[data-add-to-cart]").forEach((button) => {
    button.addEventListener("click", () => {
      addToCartFromElement(button);
      button.blur();
    });
  });

  document.querySelectorAll(".cart-button").forEach((button) => {
    button.addEventListener("click", () => {
      if (getCartCount() === 0) showToast("Tu carrito está vacío.");
    });
  });
}

/* BUSCADOR GLOBAL */
function initSearch() {
  const trigger = document.querySelector("[data-search-trigger]");
  if (!trigger || document.getElementById("site-search-overlay")) return;

  const overlay = document.createElement("div");
  overlay.className = "search-overlay";
  overlay.id = "site-search-overlay";
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-title">
      <button class="search-close" type="button" aria-label="Cerrar búsqueda">×</button>
      <span class="eyebrow">Joyería Rubí</span>
      <h2 id="search-title">Buscar productos</h2>
      <form class="search-form" id="site-search-form" novalidate>
        <label class="sr-only" for="site-search-input">Buscar por nombre, piedra o categoría</label>
        <input id="site-search-input" type="search" placeholder="Rubí, esmeralda, bolso…" autocomplete="off">
        <button class="btn btn--primary btn--small" type="submit">Buscar</button>
      </form>
      <p class="search-hint" id="search-hint">Escribe para ver coincidencias.</p>
      <div class="search-results" id="search-results"></div>
      <a class="btn btn--link" href="tienda.html">Ver todo el catálogo</a>
    </div>`;
  document.body.appendChild(overlay);

  const input = document.getElementById("site-search-input");
  const hint = document.getElementById("search-hint");
  const results = document.getElementById("search-results");
  const form = document.getElementById("site-search-form");

  const close = () => { overlay.hidden = true; };
  const render = () => {
    const query = input.value.trim().toLowerCase();
    if (!query) {
      results.innerHTML = "";
      hint.textContent = "Escribe para ver coincidencias.";
      return;
    }
    const catalog = window.RUBI_CATALOG || [];
    const matches = catalog.filter((product) => (
      `${product.name} ${product.category} ${product.stone} ${product.material} ${product.collection}`
        .toLowerCase().includes(query)
    )).slice(0, 8);
    hint.textContent = matches.length
      ? `${matches.length} resultado(s) para “${input.value.trim()}”`
      : `No hay resultados para “${input.value.trim()}”.`;
    results.innerHTML = matches.map((product) => `
      <article class="search-result">
        <img src="${escapeHtml(product.image)}" alt="" loading="lazy">
        <div><strong>${escapeHtml(product.name)}</strong><span>${escapeHtml(product.category)} · ${formatPrice(product.price)}</span></div>
        <button class="btn btn--mini" type="button" data-add-to-cart data-id="${escapeHtml(product.id)}" data-name="${escapeHtml(product.name)}" data-price="${product.price}" data-image="${escapeHtml(product.image)}">Añadir</button>
        <a class="btn btn--link" href="${escapeHtml(product.href)}">Ver</a>
      </article>`).join("");
  };

  trigger.addEventListener("click", () => {
    overlay.hidden = false;
    input.value = "";
    render();
    input.focus();
  });
  overlay.querySelector(".search-close").addEventListener("click", close);
  overlay.addEventListener("click", (event) => { if (event.target === overlay) close(); });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !overlay.hidden) close();
  });
  input.addEventListener("input", render);
  results.addEventListener("click", (event) => {
    if (event.target.closest("[data-add-to-cart]")) {
      const button = event.target.closest("[data-add-to-cart]");
      addToCartFromElement(button);
    }
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = input.value.trim();
    if (!query) { input.focus(); return; }
    window.location.href = `tienda.html?q=${encodeURIComponent(query)}`;
  });
}

/* PÁGINA DEL CARRITO Y COMPRA SIMULADA */
function initCartPage() {
  const container = document.getElementById("cart-items");
  if (!container) return;

  const empty = document.getElementById("cart-empty");
  const countLabel = document.getElementById("cart-count-label");
  const subtotalLabel = document.getElementById("cart-subtotal");
  const shippingLabel = document.getElementById("cart-shipping");
  const totalLabel = document.getElementById("cart-total");
  const checkoutButton = document.getElementById("checkout-button");
  const checkoutSection = document.getElementById("checkout");
  const checkoutForm = document.getElementById("checkout-form");
  const checkoutSuccess = document.getElementById("checkout-success");

  const render = () => {
    const cart = writeCart(getCart());
    if (!cart.length) {
      container.innerHTML = "";
      if (empty) empty.hidden = false;
      if (countLabel) countLabel.textContent = "0 artículos";
      if (subtotalLabel) subtotalLabel.textContent = formatPrice(0);
      if (shippingLabel) shippingLabel.textContent = formatPrice(0);
      if (totalLabel) totalLabel.textContent = formatPrice(0);
      if (checkoutButton) checkoutButton.disabled = true;
      return;
    }

    if (empty) empty.hidden = true;
    container.innerHTML = cart.map((item, index) => `
      <article class="cart-item">
        <img src="${escapeHtml(item.image)}" alt="" loading="lazy">
        <div class="cart-item__info">
          <h2>${escapeHtml(item.name)}</h2>
          <p>${formatPrice(item.price)} / ud.</p>
          <div class="cart-item__qty" aria-label="Cantidad de ${escapeHtml(item.name)}">
            <button type="button" data-cart-action="minus" data-index="${index}" aria-label="Reducir cantidad">−</button>
            <span>${item.qty}</span>
            <button type="button" data-cart-action="plus" data-index="${index}" aria-label="Aumentar cantidad">+</button>
          </div>
        </div>
        <strong>${formatPrice(item.price * item.qty)}</strong>
        <button class="cart-item__remove" type="button" data-cart-action="remove" data-index="${index}" aria-label="Eliminar ${escapeHtml(item.name)}">×</button>
      </article>`).join("");

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = subtotal >= 100 ? 0 : 4.95;
    if (countLabel) countLabel.textContent = `${cartTotalCount(cart)} artículo(s)`;
    if (subtotalLabel) subtotalLabel.textContent = formatPrice(subtotal);
    if (shippingLabel) shippingLabel.textContent = shipping === 0 ? "Gratis" : formatPrice(shipping);
    if (totalLabel) totalLabel.textContent = formatPrice(subtotal + shipping);
    if (checkoutButton) checkoutButton.disabled = false;
  };

  container.addEventListener("click", (event) => {
    const button = event.target.closest("[data-cart-action]");
    if (!button) return;
    const index = parseInt(button.dataset.index, 10);
    const cart = getCart();
    if (!cart[index]) return;
    if (button.dataset.cartAction === "minus") {
      cart[index].qty -= 1;
      if (cart[index].qty < 1) cart.splice(index, 1);
    } else if (button.dataset.cartAction === "plus") {
      cart[index].qty = Math.min(10, cart[index].qty + 1);
    } else if (button.dataset.cartAction === "remove") {
      cart.splice(index, 1);
    }
    writeCart(cart);
    render();
  });

  const openCheckout = () => {
    if (getCartCount() === 0) return;
    if (checkoutSection) {
      checkoutSection.hidden = false;
      checkoutSection.dataset.step = "2";
    }
    if (checkoutForm) {
      checkoutForm.hidden = false;
      checkoutForm.reset();
      const account = getAccount();
      const nameInput = document.getElementById("checkout-name");
      const emailInput = document.getElementById("checkout-email");
      const addressInput = document.getElementById("checkout-address");
      if (nameInput) nameInput.value = account.name || "";
      if (emailInput) emailInput.value = account.email || "";
      if (addressInput) addressInput.value = account.address || "";
    }
    if (checkoutSuccess) checkoutSuccess.hidden = true;
    checkoutSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  checkoutButton?.addEventListener("click", openCheckout);
  if (new URLSearchParams(window.location.search).get("checkout") === "1") openCheckout();

  checkoutForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const cartBefore = getCart();
    if (!cartBefore.length) return;
    const value = (id) => (document.getElementById(id)?.value || "").trim();
    const customer = {
      name: value("checkout-name"),
      email: value("checkout-email"),
      address: value("checkout-address"),
    };
    const account = getAccount();
    writeAccount(Object.assign({}, account, {
      name: customer.name || account.name,
      email: customer.email || account.email,
      address: customer.address || account.address,
    }));
    const order = createOrder(cartBefore, customer);
    if (checkoutSection) checkoutSection.dataset.step = "3";
    if (checkoutSuccess) {
      checkoutSuccess.innerHTML = `¡Pedido <strong>${escapeHtml(order.id)}</strong> confirmado! ` +
        `Estado inicial: ${STATUS_LABELS[order.status]}. Entrega estimada: ${formatDate(order.estimatedDelivery)}. ` +
        `<a href="cuenta.html?pedido=${encodeURIComponent(order.id)}">Ver el estado en Mi cuenta</a>. (Compra simulada.)`;
      checkoutSuccess.hidden = false;
    }
    if (checkoutForm) checkoutForm.hidden = true;
    writeCart([]);
    render();
    showToast("Compra simulada completada. ¡Gracias!");
  });

  render();
}

/* 1. MENÚ MÓVIL */
function initMobileMenu() {
  const hamburger = document.querySelector(".hamburger");
  const nav = document.getElementById("site-nav");
  if (!hamburger || !nav) return;

  const closeMenu = () => {
    nav.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Abrir menú");
  };

  hamburger.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  nav.addEventListener("click", (event) => { if (event.target.closest("a")) closeMenu(); });
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && !hamburger.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });
}

/* 2. ESTADO ACTIVO DE LA NAVEGACIÓN (páginas que no usan la tienda) */
function initActiveNav() {
  const path = window.location.pathname.toLowerCase();
  if (path.includes("tienda.html")) return; // lo gestiona initShop()

  let current = "inicio";
  if (path.includes("sobre-nosotros")) current = "sobre-nosotros";
  else if (path.includes("contacto")) current = "ayuda";
  else if (path.includes("producto")) current = "joyeria";

  document.querySelectorAll(".nav-link[data-nav]").forEach((link) => {
    const active = link.dataset.nav === current;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

/* 4. TIENDA: filtros combinados (joyería / accesorios) */
function initShop() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll(".product-card"));
  const originalOrder = [...cards];
  const status = document.getElementById("shop-status");
  const empty = document.getElementById("shop-empty");
  const eyebrow = document.getElementById("shop-eyebrow");
  const title = document.getElementById("tienda-title");
  const lead = document.getElementById("shop-lead");
  const breadcrumb = document.getElementById("breadcrumb-current");
  const note = document.getElementById("collection-note");
  const sortSelect = document.getElementById("sort-products");
  const clearBtn = document.getElementById("clear-filters");
  const quickBtns = Array.from(document.querySelectorAll("[data-quick]"));

  const jewelryTypes = ["anillos", "collares", "pendientes", "pulseras", "conjuntos"];
  const accessoryTypes = ["bolsos", "panuelos", "cabello", "relojes", "charms"];
  const params = new URLSearchParams(window.location.search);

  const state = {
    mode: "all",
    jewelryType: "all",
    accessoryType: "all",
    material: "all",
    stone: "all",
    collection: "all",
    color: "all",
    price: "all",
    quick: "all",
    q: ""
  };

  const cat = (params.get("cat") || "").toLowerCase();
  const sub = (params.get("sub") || "").toLowerCase();
  const stoneParam = (params.get("stone") || "").toLowerCase();
  const collectionParam = (params.get("collection") || "").toLowerCase();
  const priceParam = (params.get("price") || "").toLowerCase();
  const queryParam = (params.get("q") || "").trim().toLowerCase();
  if (queryParam) state.q = queryParam;

  if (collectionParam === "floral-rubi" || collectionParam === "floral") {
    state.mode = "joyas"; state.collection = "floral-rubi"; state.quick = "floral-rubi";
  } else if (cat === "accesorios") {
    state.mode = "accesorios"; state.quick = "accesorios";
    if (accessoryTypes.includes(sub)) state.accessoryType = sub;
    const colorParam = (params.get("color") || "").toLowerCase();
    if (["rojo", "rosa", "negro", "blanco", "azul", "verde", "marron", "dorado"].includes(colorParam)) state.color = colorParam;
  } else if (cat === "joyas" || cat === "joyeria") {
    state.mode = "joyas"; state.quick = "joyas";
    if (jewelryTypes.includes(sub)) state.jewelryType = sub;
    if (["oro", "plata"].includes(sub)) state.material = sub;
    if (sub === "rubi" || sub === "rubí") { state.stone = "rubi"; state.quick = "rubi"; }
    if (["esmeralda", "zafiro", "diamante", "perla", "jade", "ninguna"].includes(sub)) state.stone = sub;
  } else if (jewelryTypes.includes(cat)) {
    state.mode = "joyas"; state.jewelryType = cat; state.quick = "joyas";
  } else if (accessoryTypes.includes(cat)) {
    state.mode = "accesorios"; state.accessoryType = cat; state.quick = "accesorios";
  } else if (cat === "conjuntos") {
    state.mode = "joyas"; state.jewelryType = "conjuntos"; state.collection = "conjuntos"; state.quick = "conjuntos";
  }
  if (stoneParam) { state.mode = "joyas"; state.stone = stoneParam; }
  const materialParam = (params.get("material") || "").toLowerCase();
  if (["oro", "plata"].includes(materialParam)) state.material = materialParam;
  if (["under60", "60to100", "over100"].includes(priceParam)) state.price = priceParam;

  const setRadio = (name, value) => {
    const input = document.querySelector(`input[name="${name}"][value="${value}"]`);
    if (input) input.checked = true;
  };

  const syncControls = () => {
    setRadio("jewelry-type", state.jewelryType);
    setRadio("material-filter", state.material);
    setRadio("stone-filter", state.stone);
    setRadio("collection-filter", state.collection);
    setRadio("accessory-type", state.accessoryType);
    setRadio("color-filter", state.color);
    setRadio("price", state.price);
  };

  const syncBlocks = () => {
    document.querySelectorAll("[data-filter-block='joyas']").forEach((el) => { el.hidden = state.mode === "accesorios"; });
    document.querySelectorAll("[data-filter-block='accesorios']").forEach((el) => { el.hidden = state.mode !== "accesorios"; });
  };

  const syncQuick = () => {
    const active = {
      all: state.mode === "all",
      joyas: state.mode === "joyas" && state.collection === "all" && state.stone !== "rubi",
      accesorios: state.mode === "accesorios",
      "floral-rubi": state.collection === "floral-rubi",
      conjuntos: state.collection === "conjuntos" || state.jewelryType === "conjuntos",
      rubi: state.stone === "rubi" && state.collection !== "floral-rubi"
    };
    quickBtns.forEach((btn) => {
      const on = Boolean(active[btn.dataset.quick]);
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  };

  const updateNav = () => {
    document.querySelectorAll(".nav-link[data-nav]").forEach((link) => {
      const nav = link.dataset.nav;
      const active = nav === "accesorios" ? state.mode === "accesorios" : nav === "joyeria" ? state.mode !== "accesorios" : false;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };

  const updateTexts = () => {
    const isAcc = state.mode === "accesorios";
    const isFloral = state.collection === "floral-rubi";
    const isSets = state.collection === "conjuntos" || state.jewelryType === "conjuntos";
    if (eyebrow) eyebrow.textContent = isAcc ? "Complementos Rubí" : "Colección Rubí";
    if (breadcrumb) breadcrumb.textContent = isAcc ? "Accesorios" : "Joyería";
    if (isAcc) {
      const names = { bolsos: "Bolsos y carteras", panuelos: "Pañuelos de seda", cabello: "Accesorios de cabello", relojes: "Relojes", charms: "Charms de bolso", all: "Accesorios" };
      if (title) title.textContent = names[state.accessoryType] || "Accesorios";
      if (lead) lead.textContent = "Bolsos, pañuelos, accesorios para el cabello, relojes y charms creados para acompañar tus joyas con la misma elegancia.";
    } else if (isFloral) {
      if (title) title.textContent = "Colección Floral Rubí";
      if (lead) lead.textContent = "La esencia de la casa: piezas con rubí inspiradas en la naturaleza, entre rosas, hojas y formas orgánicas.";
    } else if (isSets) {
      if (title) title.textContent = "Conjuntos y packs";
      if (lead) lead.textContent = "Combinaciones de dos o más piezas pensadas para lucir juntas, con la armonía perfecta.";
    } else {
      const names = { anillos: "Anillos", collares: "Collares", pendientes: "Pendientes", pulseras: "Pulseras y brazaletes", conjuntos: "Conjuntos", all: "Nuestras piezas" };
      if (title) title.textContent = names[state.jewelryType] || "Nuestras piezas";
      if (lead) lead.textContent = "Artesanía y diseño contemporáneo unidos en cada detalle para crear piezas únicas que perduran.";
    }
    if (note) note.hidden = !(isFloral && state.mode !== "accesorios");
  };

  const syncUrl = () => {
    try {
      const p = new URLSearchParams();
      if (state.mode === "accesorios") {
        p.set("cat", "accesorios");
        if (state.accessoryType !== "all") p.set("sub", state.accessoryType);
        if (state.color !== "all") p.set("color", state.color);
      } else if (state.mode === "joyas") {
        if (state.collection === "floral-rubi") {
          p.set("collection", "floral-rubi");
        } else if (state.collection === "conjuntos" || state.jewelryType === "conjuntos") {
          p.set("cat", "conjuntos");
        } else {
          p.set("cat", "joyas");
          if (state.jewelryType !== "all") p.set("sub", state.jewelryType);
          else if (state.stone !== "all") p.set("sub", state.stone);
          else if (state.material !== "all") p.set("sub", state.material);
        }
        if (state.material !== "all" && !p.has("sub")) p.set("material", state.material);
      }
      if (state.price !== "all") p.set("price", state.price);
      if (state.q) p.set("q", state.q);
      const qs = p.toString();
      history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
    } catch (error) { /* file:// puede bloquear replaceState */ }
  };

  const matchesPrice = (price, range) => {
    if (range === "under60") return price < 60;
    if (range === "60to100") return price >= 60 && price <= 100;
    if (range === "over100") return price > 100;
    return true;
  };

  function setVisible(card, visible) {
    if (visible) {
      clearTimeout(card._hideTimer);
      card.hidden = false;
      requestAnimationFrame(() => card.classList.remove("is-hidden"));
    } else {
      card.classList.add("is-hidden");
      clearTimeout(card._hideTimer);
      card._hideTimer = setTimeout(() => {
        if (card.classList.contains("is-hidden")) card.hidden = true;
      }, 180);
    }
  }

  function applyFilters() {
    let visible = 0;
    cards.forEach((card) => {
      const kind = card.dataset.kind;
      const category = card.dataset.category;
      const material = (card.dataset.material || "").toLowerCase();
      const stone = (card.dataset.stone || "").toLowerCase();
      const collection = (card.dataset.collection || "").toLowerCase();
      const isSet = card.dataset.set === "true";
      const color = (card.dataset.color || "").toLowerCase();
      const price = parseFloat(card.dataset.price || "0");

      let ok = true;
      if (state.mode === "accesorios") ok = ok && kind === "accesorio";
      if (state.mode === "joyas") ok = ok && kind === "joya";

      if (state.mode !== "accesorios" && state.jewelryType !== "all") {
        if (state.jewelryType === "conjuntos") ok = ok && (category === "conjuntos" || isSet);
        else ok = ok && category === state.jewelryType;
      }
      if (state.mode === "accesorios" && state.accessoryType !== "all") {
        ok = ok && category === state.accessoryType;
      }
      if (state.material !== "all") ok = ok && material === state.material;
      if (state.stone !== "all") {
        if (state.stone === "ninguna") ok = ok && (stone === "ninguna" || stone === "none" || stone === "");
        else ok = ok && stone === state.stone;
      }
      if (state.collection !== "all") {
        if (state.collection === "floral-rubi") ok = ok && collection === "floral-rubi";
        else if (state.collection === "conjuntos") ok = ok && (isSet || collection === "conjuntos" || category === "conjuntos");
        else ok = ok && collection === state.collection;
      }
      if (state.color !== "all") ok = ok && color === state.color;
      if (state.q) ok = ok && (card.dataset.name || "").toLowerCase().includes(state.q);
      ok = ok && matchesPrice(price, state.price);

      setVisible(card, ok);
      if (ok) visible++;
    });

    const context = state.collection === "floral-rubi" ? " · Colección Floral" : state.mode === "accesorios" ? " · Accesorios" : "";
    if (status) status.textContent = `Mostrando ${visible} de ${cards.length} productos${context}`;
    if (empty) empty.hidden = visible !== 0;
  }

  function refresh() {
    syncControls();
    syncBlocks();
    syncQuick();
    updateNav();
    updateTexts();
    applyFilters();
    syncUrl();
  }

  quickBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const q = btn.dataset.quick;
      state.mode = "all"; state.jewelryType = "all"; state.accessoryType = "all";
      state.material = "all"; state.stone = "all"; state.collection = "all";
      state.color = "all"; state.quick = q; state.q = "";
      if (q === "joyas") state.mode = "joyas";
      else if (q === "accesorios") state.mode = "accesorios";
      else if (q === "floral-rubi") { state.mode = "joyas"; state.collection = "floral-rubi"; }
      else if (q === "conjuntos") { state.mode = "joyas"; state.collection = "conjuntos"; state.jewelryType = "conjuntos"; }
      else if (q === "rubi") { state.mode = "joyas"; state.stone = "rubi"; }
      refresh();
    });
  });

  document.querySelectorAll('input[name="jewelry-type"]').forEach((r) => r.addEventListener("change", () => {
    state.mode = "joyas";
    state.jewelryType = r.value;
    if (r.value === "conjuntos") {
      state.collection = "conjuntos"; state.stone = "all"; state.material = "all";
    } else if (state.collection === "conjuntos") {
      state.collection = "all";
    }
    state.quick = "joyas";
    refresh();
  }));
  document.querySelectorAll('input[name="material-filter"]').forEach((r) => r.addEventListener("change", () => {
    state.material = r.value; state.mode = "joyas"; state.quick = "joyas"; refresh();
  }));
  document.querySelectorAll('input[name="stone-filter"]').forEach((r) => r.addEventListener("change", () => {
    state.stone = r.value; state.mode = "joyas";
    if (state.collection === "floral-rubi" && r.value !== "rubi" && r.value !== "all") state.collection = "all";
    state.quick = "joyas";
    refresh();
  }));
  document.querySelectorAll('input[name="collection-filter"]').forEach((r) => r.addEventListener("change", () => {
    state.collection = r.value; state.mode = "joyas";
    state.material = "all"; state.stone = "all"; state.jewelryType = "all";
    if (r.value === "floral-rubi") state.quick = "floral-rubi";
    else if (r.value === "conjuntos") { state.jewelryType = "conjuntos"; state.quick = "conjuntos"; }
    else state.quick = "joyas";
    refresh();
  }));
  document.querySelectorAll('input[name="accessory-type"]').forEach((r) => r.addEventListener("change", () => {
    state.mode = "accesorios"; state.accessoryType = r.value; state.quick = "accesorios"; refresh();
  }));
  document.querySelectorAll('input[name="color-filter"]').forEach((r) => r.addEventListener("change", () => {
    state.mode = "accesorios"; state.color = r.value; state.quick = "accesorios"; refresh();
  }));
  document.querySelectorAll('input[name="price"]').forEach((r) => r.addEventListener("change", () => {
    state.price = r.value; refresh();
  }));

  clearBtn?.addEventListener("click", () => {
    state.mode = "all"; state.jewelryType = "all"; state.accessoryType = "all";
    state.material = "all"; state.stone = "all"; state.collection = "all";
    state.color = "all"; state.price = "all"; state.quick = "all"; state.q = "";
    refresh();
  });

  sortSelect?.addEventListener("change", () => {
    const mode = sortSelect.value;
    const sorted = [...originalOrder];
    if (mode === "precio-asc") sorted.sort((a, b) => parseFloat(a.dataset.price) - parseFloat(b.dataset.price));
    if (mode === "precio-desc") sorted.sort((a, b) => parseFloat(b.dataset.price) - parseFloat(a.dataset.price));
    if (mode === "nombre") sorted.sort((a, b) => (a.dataset.name || "").localeCompare((b.dataset.name || ""), "es"));
    sorted.forEach((card) => grid.appendChild(card));
  });

  refresh();
}

/* 5. DETALLE DE PRODUCTO */
function initProductPage() {
  const mainImage = document.getElementById("main-product-image");
  const thumbs = document.querySelectorAll(".gallery__thumb");

  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      const src = thumb.dataset.src;
      if (mainImage && src) mainImage.src = src;
      thumbs.forEach((item) => item.classList.toggle("is-active", item === thumb));
    });
  });

  const tabButtons = document.querySelectorAll(".tab-button");
  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      tabButtons.forEach((tab) => {
        const active = tab === button;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
        const panel = document.getElementById(tab.dataset.tab);
        if (panel) panel.classList.toggle("is-active", active);
      });
    });
  });

  const qtyInput = document.getElementById("qty-value");
  const getQty = () => Math.max(1, parseInt(qtyInput?.value || "1", 10) || 1);
  const setQty = (value) => { if (qtyInput) qtyInput.value = String(Math.min(10, Math.max(1, value))); };
  document.getElementById("qty-minus")?.addEventListener("click", () => setQty(getQty() - 1));
  document.getElementById("qty-plus")?.addEventListener("click", () => setQty(getQty() + 1));

  const prodId = new URLSearchParams(window.location.search).get("prod");
  const product = (window.RUBI_CATALOG || []).find((item) => item.id === prodId);
  if (product) {
    const nameEl = document.getElementById("product-name");
    const priceEl = document.getElementById("product-price");
    const descriptionEl = document.getElementById("product-description");
    const firstThumb = document.querySelector(".gallery__thumb");

    if (nameEl) nameEl.textContent = product.name;
    if (priceEl) priceEl.textContent = formatPrice(product.price);
    document.title = `${product.name} | Joyería Rubí`;
    const crumb = document.querySelector(".breadcrumb [aria-current='page']");
    if (crumb) crumb.textContent = product.name;
    if (descriptionEl) descriptionEl.textContent = product.description || "";
    const eyebrowEl = document.querySelector(".product-info .eyebrow");
    if (eyebrowEl) eyebrowEl.textContent = product.collectionLabel || "Colección Rubí";
    const materialPanel = document.getElementById("tab-materiales");
    const measuresPanel = document.getElementById("tab-medidas");
    const carePanel = document.getElementById("tab-cuidados");
    if (materialPanel) materialPanel.textContent = product.materials || "";
    if (measuresPanel) measuresPanel.textContent = product.measures || "";
    if (carePanel) carePanel.textContent = product.care || "";
    const sizeSelect = document.getElementById("product-size");
    const sizeField = document.querySelector(".size-field");
    const sizeLabel = document.getElementById("size-label");
    if (sizeSelect) {
      sizeSelect.innerHTML = "";
      if (product.sizeApplicable && (product.sizeOptions || []).length) {
        sizeSelect.disabled = false;
        sizeField?.classList.remove("is-not-applicable");
        if (sizeLabel) sizeLabel.textContent = product.sizeLabel || "Talla";
        sizeSelect.title = `Selecciona ${(product.sizeLabel || "la medida").toLowerCase()}`;
        product.sizeOptions.forEach((option) => {
          const el = document.createElement("option");
          el.value = option;
          el.textContent = option;
          sizeSelect.appendChild(el);
        });
      } else {
        const option = document.createElement("option");
        option.value = "";
        option.textContent = "No aplicable";
        sizeSelect.appendChild(option);
        sizeSelect.value = "";
        sizeSelect.disabled = true;
        sizeField?.classList.add("is-not-applicable");
        if (sizeLabel) sizeLabel.textContent = "Talla no aplicable";
        sizeSelect.title = "Este producto no requiere elección de talla.";
      }
    }
    const thumbnails = document.querySelectorAll(".gallery__thumb");
    if (thumbnails.length > 1) thumbnails[1].hidden = (product.images || [product.image]).length < 2;
    if (mainImage) { mainImage.src = product.image; mainImage.alt = product.name; }
    if (firstThumb) {
      firstThumb.dataset.src = product.image;
      const thumbImage = firstThumb.querySelector("img");
      if (thumbImage) { thumbImage.src = product.image; thumbImage.alt = `Vista de ${product.name}`; }
    }
    [document.getElementById("add-to-cart"), document.getElementById("buy-now")].forEach((button) => {
      if (!button) return;
      button.dataset.id = product.id;
      button.dataset.name = product.name;
      button.dataset.price = String(product.price);
      button.dataset.image = product.image;
    });
  }

  const getSelectedSize = () => {
    const select = document.getElementById("product-size");
    if (!select || select.disabled || !select.value) return "";
    return select.value;
  };

  const productData = (button) => {
    const size = getSelectedSize();
    const baseId = button?.dataset.id || "collar-minimalista";
    const baseName = button?.dataset.name || "Collar Minimalista";
    return {
      id: size ? `${baseId}|${size}` : baseId,
      name: size ? `${baseName} · ${size}` : baseName,
      price: parseFloat(button?.dataset.price) || 45,
      image: button?.dataset.image || "assets/img/productos/collar-rubi-detalle-1.png",
    };
  };

  const productButton = document.getElementById("add-to-cart");
  productButton?.addEventListener("click", () => {
    addToCart(productData(productButton), getQty());
  });

  const buyButton = document.getElementById("buy-now");
  buyButton?.addEventListener("click", () => {
    addToCart(productData(buyButton), getQty());
    window.location.href = "carrito.html?checkout=1";
  });
}

/* 6. CONTACTO: FAQ, buscador y validación */
function initContactPage() {
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const button = item.querySelector(".faq-question");
    button?.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });

  const searchForm = document.getElementById("support-search");
  const searchInput = document.getElementById("faq-search");
  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = (searchInput?.value || "").trim().toLowerCase();
    let found = 0;
    faqItems.forEach((item) => {
      const matches = item.textContent.toLowerCase().includes(query);
      item.hidden = query !== "" && !matches;
      if (matches && query !== "") found++;
    });
    if (query) showToast(found ? `${found} resultado(s) encontrado(s).` : "No hay preguntas que coincidan.");
  });

  const form = document.getElementById("contact-form");
  if (!form) return;
  const feedback = document.getElementById("form-feedback");
  const privacy = document.getElementById("privacidad");
  const privacyError = document.getElementById("privacidad-error");

  form.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      field.classList.remove("is-invalid");
      field.closest(".form-field")?.querySelector(".error-msg")?.classList.remove("is-visible");
      if (field === privacy) privacyError?.classList.remove("is-visible");
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    form.querySelectorAll(".form-field input, .form-field select, .form-field textarea").forEach((field) => {
      const error = field.closest(".form-field")?.querySelector(".error-msg");
      const isValid = field.checkValidity() && field.value.trim() !== "";
      field.classList.toggle("is-invalid", !isValid);
      error?.classList.toggle("is-visible", !isValid);
      if (!isValid && valid) { valid = false; field.focus(); }
    });
    if (privacy && !privacy.checked) { valid = false; privacyError?.classList.add("is-visible"); }
    if (!valid) { feedback?.classList.remove("is-visible"); return; }
    if (feedback) {
      feedback.textContent = "¡Mensaje enviado! Te responderemos en un plazo máximo de 24 horas.";
      feedback.classList.add("is-visible");
    }
    showToast("Mensaje enviado correctamente.");
    form.reset();
  });
}

/* 7. NEWSLETTER */
function initNewsletter() {
  document.querySelectorAll("[data-newsletter]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (!input || !input.checkValidity() || input.value.trim() === "") {
        showToast("Introduce un correo electrónico válido.");
        input?.focus();
        return;
      }
      showToast("¡Gracias por suscribirte a nuestro newsletter!");
      form.reset();
    });
  });
}


/* 8. MI CUENTA: perfil demo, pedidos y estado de envío */
function initAccountPage() {
  const app = document.getElementById("account-app");
  if (!app) return;

  const nameInput = document.getElementById("account-name");
  const emailInput = document.getElementById("account-email");
  const phoneInput = document.getElementById("account-phone");
  const addressInput = document.getElementById("account-address");
  const accountForm = document.getElementById("account-form");
  const googleStatus = document.getElementById("google-status");
  const googleToggle = document.getElementById("google-toggle");
  const ordersList = document.getElementById("orders-list");
  const ordersEmpty = document.getElementById("orders-empty");

  const renderProfile = () => {
    const account = getAccount();
    if (nameInput) nameInput.value = account.name || "";
    if (emailInput) emailInput.value = account.email || "";
    if (phoneInput) phoneInput.value = account.phone || "";
    if (addressInput) addressInput.value = account.address || "";
    if (googleStatus) {
      googleStatus.textContent = account.googleConnected
        ? `Cuenta Google conectada (demo): ${account.email}`
        : "Cuenta Google no conectada (demo)";
    }
    if (googleToggle) {
      googleToggle.textContent = account.googleConnected ? "Desconectar Google (demo)" : "Conectar con Google (demo)";
    }
  };

  const renderStats = () => {
    const orders = getOrders();
    const spent = orders.reduce((sum, order) => sum + (Number(order.total) || 0), 0);
    const setValue = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
    setValue("stat-orders", String(orders.length));
    setValue("stat-spent", formatPrice(spent));
    setValue("stat-last", orders.length ? formatDate(orders[0].createdAt) : "—");
    setValue("stat-status", orders.length ? STATUS_LABELS[orders[0].status] : "—");
  };

  const renderOrders = () => {
    const orders = getOrders();
    if (!orders.length) {
      if (ordersList) ordersList.innerHTML = "";
      if (ordersEmpty) ordersEmpty.hidden = false;
      return;
    }
    if (ordersEmpty) ordersEmpty.hidden = true;
    if (!ordersList) return;

    ordersList.innerHTML = orders.map((order) => {
      const current = Math.max(0, ORDER_STATUSES.indexOf(order.status));
      const steps = ORDER_STATUSES.map((status, index) => {
        const done = index <= current;
        const isCurrent = status === order.status;
        return `<li class="order-step${done ? " is-done" : ""}${isCurrent ? " is-current" : ""}">${STATUS_LABELS[status]}</li>`;
      }).join("");
      const items = (order.items || []).map((item) => `
        <div class="order-item">
          <img src="${escapeHtml(item.image)}" alt="" loading="lazy">
          <div><strong>${escapeHtml(item.name)}</strong><span>${item.qty} ud(s) · ${formatPrice(item.price)}</span></div>
          <strong>${formatPrice(item.price * item.qty)}</strong>
        </div>`).join("");
      const actions = order.status === "entregado"
        ? '<p class="order-delivered">Pedido entregado. ¡Gracias por comprar en Joyería Rubí!</p>'
        : `<div class="order-actions">
            <button class="btn btn--mini" type="button" data-order-action="advance">Avanzar estado</button>
            <button class="btn btn--outline btn--small" type="button" data-order-action="deliver">Marcar como llegado</button>
          </div>`;
      return `<article class="order-card" id="order-${escapeHtml(order.id)}" data-order-id="${escapeHtml(order.id)}">
        <div class="order-card__head">
          <div><span class="eyebrow">Pedido ${escapeHtml(order.id)}</span><h3>${escapeHtml(order.customer?.name || "Cliente Rubí")}</h3></div>
          <div class="order-card__meta"><span class="order-badge order-badge--${order.status}">${STATUS_LABELS[order.status]}</span><strong>${formatPrice(order.total)}</strong></div>
        </div>
        <p class="order-date">Realizado el ${formatDate(order.createdAt)} · Entrega estimada: ${formatDate(order.estimatedDelivery)}</p>
        <ol class="order-steps" aria-label="Estado del envío">${steps}</ol>
        <div class="order-items">${items}</div>
        <p class="order-address">Envío: ${escapeHtml(order.customer?.address || "Dirección pendiente")} · ${escapeHtml(order.customer?.email || "")}</p>
        ${actions}
      </article>`;
    }).join("");
  };

  accountForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const account = getAccount();
    writeAccount({
      ...account,
      name: (nameInput?.value || "").trim() || account.name,
      email: (emailInput?.value || "").trim() || account.email,
      phone: (phoneInput?.value || "").trim(),
      address: (addressInput?.value || "").trim(),
    });
    renderProfile();
    showToast("Datos guardados en este navegador (demo).");
  });

  googleToggle?.addEventListener("click", () => {
    const account = getAccount();
    account.googleConnected = !account.googleConnected;
    writeAccount(account);
    renderProfile();
    showToast(account.googleConnected ? "Cuenta Google conectada (demo)." : "Cuenta Google desconectada (demo).");
  });

  ordersList?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-order-action]");
    if (!button) return;
    const card = button.closest(".order-card");
    const id = card?.dataset.orderId;
    if (!id) return;
    const delivered = button.dataset.orderAction === "deliver";
    const order = advanceOrderStatus(id, delivered);
    renderOrders();
    renderStats();
    showToast(order ? `Pedido ${order.id}: ${STATUS_LABELS[order.status]}.` : "No se encontró el pedido.");
  });

  renderProfile();
  renderStats();
  renderOrders();

  const focusId = new URLSearchParams(window.location.search).get("pedido");
  if (focusId) {
    const target = document.getElementById(`order-${focusId}`);
    if (target) {
      target.classList.add("is-highlighted");
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
}
