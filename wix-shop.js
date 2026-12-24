// RECYKTRONIX — koszyk i płatność (spójny dla wszystkich stron Wix 1:1)
(function () {
  "use strict";

  const STORAGE_KEY = "recyktronix-wix-cart";
  const $ = (id) => document.getElementById(id);

  function getProduct(id) {
    return (window.WIX_PRODUCTS || []).find((p) => Number(p.id) === Number(id));
  }
  function formatEuro(value) {
    const n = Number(value) || 0;
    return "€" + n.toFixed(2);
  }
  window.formatEuro = formatEuro;

  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(raw)) return [];
      return raw.map(Number).filter((id) => getProduct(id));
    } catch (_) {
      return [];
    }
  }
  let cart = loadCart();

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (_) {}
  }

  function showToast(msg) {
    const t = $("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("show"), 2800);
  }
  window.showToast = showToast;

  function updateBadges() {
    document.querySelectorAll(".js-cart-count").forEach((el) => {
      el.textContent = cart.length > 99 ? "99+" : String(cart.length);
      el.classList.toggle("has-items", cart.length > 0);
    });
  }

  function groupedItems() {
    const map = new Map();
    cart.forEach((id) => map.set(id, (map.get(id) || 0) + 1));
    return [...map.entries()].map(([id, qty]) => ({ product: getProduct(id), qty })).filter((x) => x.product);
  }

  function subtotal() {
    return cart.reduce((sum, id) => sum + (getProduct(id)?.price || 0), 0);
  }
  function isMember() {
    return !!(window.RECY_MEMBER || window.RECY_USER);
  }
  function total() {
    const raw = subtotal();
    return Math.round(raw * 100 * (isMember() ? 0.95 : 1)) / 100;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function renderCart() {
    const itemsEl = $("cartItems");
    const totalEl = $("cartTotal");
    const discRow = $("cartDiscount");
    const checkoutBtn = $("checkoutBtn");
    if (!itemsEl) return;

    const items = groupedItems();
    if (!items.length) {
      itemsEl.innerHTML = `<div class="cart-empty"><p>Twój koszyk jest pusty.</p><a href="sklep.html" class="btn btn-outline">Kontynuuj zakupy</a></div>`;
      if (totalEl) totalEl.textContent = formatEuro(0);
      if (discRow) discRow.hidden = true;
      if (checkoutBtn) checkoutBtn.disabled = true;
      return;
    }

    itemsEl.innerHTML = items.map(({ product: p, qty }) => `
      <div class="cart-line" data-id="${p.id}">
        <a class="cart-line-img" href="produkt.html?id=${p.id}"><img src="${esc(p.image)}" alt="${esc(p.name)}"></a>
        <div class="cart-line-info">
          <a class="cart-line-name" href="produkt.html?id=${p.id}">${esc(p.name)}</a>
          <span class="cart-line-price">${formatEuro(p.price)} / szt.</span>
          <div class="qty-control" aria-label="Ilość: ${esc(p.name)}">
            <button type="button" class="qty-btn" data-cart-minus="${p.id}" aria-label="Zmniejsz ilość">−</button>
            <span class="qty-val">${qty}</span>
            <button type="button" class="qty-btn" data-cart-plus="${p.id}" aria-label="Zwiększ ilość">+</button>
          </div>
        </div>
        <div class="cart-line-total">${formatEuro(p.price * qty)}</div>
        <button type="button" class="cart-line-remove" data-cart-remove="${p.id}" aria-label="Usuń z koszyka">×</button>
      </div>`).join("");

    const raw = subtotal();
    const fin = total();
    if (totalEl) totalEl.textContent = formatEuro(fin);
    if (discRow) discRow.hidden = !isMember();
    const discVal = $("cartDiscountValue");
    if (discVal) discVal.textContent = "−" + formatEuro(raw - fin);
    if (checkoutBtn) checkoutBtn.disabled = false;
  }

  function setQty(id, qty) {
    id = Number(id);
    qty = Math.max(0, Math.min(99, Number(qty) || 0));
    cart = cart.filter((x) => x !== id);
    for (let i = 0; i < qty; i++) cart.push(id);
    saveCart();
    updateBadges();
    renderCart();
    document.dispatchEvent(new CustomEvent("recytronix:cart-change", { detail: { cart: cart.slice() } }));
  }

  function add(id, qty = 1, opts = {}) {
    id = Number(id);
    qty = Math.max(1, Math.min(99, Number(qty) || 1));
    const p = getProduct(id);
    if (!p) return;
    for (let i = 0; i < qty; i++) cart.push(id);
    saveCart();
    updateBadges();
    if (!$("cartModal")?.hidden) renderCart();
    document.dispatchEvent(new CustomEvent("recytronix:cart-change", { detail: { cart: cart.slice() } }));
    if (!opts.silent) showToast(`Dodano do koszyka: ${p.name}${qty > 1 ? " ×" + qty : ""}`);
    if (opts.open) open();
  }

  function remove(id) {
    setQty(Number(id), 0);
  }

  function open() {
    const modal = $("cartModal");
    if (!modal) return;
    renderCart();
    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function close() {
    const modal = $("cartModal");
    if (!modal) return;
    modal.hidden = true;
    if (!document.querySelector(".wix-modal:not([hidden])")) document.body.classList.remove("modal-open");
  }

  function checkout() {
    if (!cart.length) return;
    const orderNo = "RCK-" + Date.now().toString(36).toUpperCase();
    const fin = total();
    const msg = `Zamówienie ${orderNo} na ${formatEuro(fin)}${window.RECY_USER?.email ? " (klient: " + window.RECY_USER.email + ")" : ""}`;
    const tgUrl = "https://t.me/BetaTester91?start=" + encodeURIComponent(msg);

    const box = $("payQr");
    if (box) {
      box.innerHTML = "";
      if (typeof QRCode !== "undefined") {
        new QRCode(box, {
          text: tgUrl,
          width: 218,
          height: 218,
          colorDark: "#0d0d11",
          colorLight: "#ffffff",
          correctLevel: QRCode.CorrectLevel.M
        });
      } else {
        box.innerHTML = `<span class="qr-fallback">QR</span>`;
      }
    }
    const payTitle = $("payTitle");
    if (payTitle) payTitle.textContent = `Zamówienie ${orderNo}`;
    const payAmount = $("payAmount");
    if (payAmount) payAmount.textContent = formatEuro(fin);
    const payNote = $("payNote");
    if (payNote) payNote.textContent = "Zeskanuj kod QR lub otwórz Telegram, aby dokończyć zamówienie i ustalić szczegóły dostawy.";
    const payLink = $("payTelegramLink");
    if (payLink) payLink.href = tgUrl;

    close();
    const payModal = $("payModal");
    if (payModal) {
      payModal.hidden = false;
      document.body.classList.add("modal-open");
    }
    window.dispatchEvent(new CustomEvent("recytronix:checkout", {
      detail: { orderNo, total: fin, items: cart.slice() }
    }));
  }

  function closePay(clear) {
    const payModal = $("payModal");
    if (payModal) payModal.hidden = true;
    if (clear) {
      cart = [];
      saveCart();
      updateBadges();
    }
    if (!document.querySelector(".wix-modal:not([hidden])")) document.body.classList.remove("modal-open");
  }

  function init() {
    updateBadges();

    document.addEventListener("click", (e) => {
      const opener = e.target.closest(".js-cart-open");
      if (opener) {
        e.preventDefault();
        open();
        return;
      }
      const quickAdd = e.target.closest("[data-add-cart]");
      if (quickAdd && !quickAdd.closest(".qty-control")) {
        e.preventDefault();
        add(Number(quickAdd.dataset.addCart), Number(quickAdd.dataset.qty || 1));
      }
    });
    document.addEventListener("click", (e) => { 
      // data-add-cart jest obsługiwane powyżej; data-cart-add to alias dla stron statycznych
      const b = e.target.closest("[data-cart-add]");
      if (b) { e.preventDefault(); add(Number(b.dataset.cartAdd), Number(b.dataset.qty || 1)); }
    });

    $("closeCart")?.addEventListener("click", close);
    $("cartModal")?.addEventListener("click", (e) => { if (e.target === $("cartModal")) close(); });
    $("checkoutBtn")?.addEventListener("click", checkout);
    $("closePay")?.addEventListener("click", () => closePay(false));
    $("payModal")?.addEventListener("click", (e) => { if (e.target === $("payModal")) closePay(false); });
    $("payDoneBtn")?.addEventListener("click", () => {
      closePay(true);
      renderCart();
      showToast("Dziękujemy! Zamówienie zostało przekazane do realizacji.");
    });

    $("cartItems")?.addEventListener("click", (e) => {
      const minus = e.target.closest("[data-cart-minus]");
      const plus = e.target.closest("[data-cart-plus]");
      const rem = e.target.closest("[data-cart-remove]");
      if (minus) {
        const id = Number(minus.dataset.cartMinus);
        setQty(id, cart.filter((x) => x === id).length - 1);
      } else if (plus) {
        const id = Number(plus.dataset.cartPlus);
        setQty(id, cart.filter((x) => x === id).length + 1);
      } else if (rem) {
        remove(Number(rem.dataset.cartRemove));
        showToast("Usunięto produkt z koszyka");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if ($("cartModal") && !$("cartModal").hidden) close();
      if ($("payModal") && !$("payModal").hidden) closePay(false);
    });

    document.addEventListener("recytronix:auth", () => { if (!$("cartModal")?.hidden) renderCart(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.WixCart = {
    add, remove, setQty, open, close, checkout, renderCart, updateBadges,
    count: () => cart.length,
    total, subtotal, getCart: () => cart.slice(),
    formatEuro, showToast
  };
})();
