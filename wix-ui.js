// RECYKTRONIX — wspólne UI stron Wix 1:1 (menu, wyszukiwarka, język, karuzela, sklep, produkt, ogłoszenia, brama portfolio)
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const euro = (v) => (typeof window.formatEuro === "function" ? window.formatEuro(v) : "€" + (Number(v) || 0).toFixed(2));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const toast = (msg) => {
    if (typeof window.showToast === "function") window.showToast(msg);
  };

  /* ---------------- Nagłówek: menu mobilne, wyszukiwarka, język ---------------- */
  function initHeader() {
    const menuToggle = $("menuToggle");
    const nav = $("mainNav");
    if (menuToggle && nav) {
      menuToggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
      });
      nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }));
    }

    const searchForm = $("headerSearchForm");
    const searchToggle = $("searchToggle");
    const searchInput = $("searchInput");
    if (searchForm && searchToggle && searchInput) {
      searchToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        const wrap = searchForm;
        const open = wrap.classList.toggle("open");
        searchToggle.setAttribute("aria-expanded", String(open));
        if (open) {
          if (searchInput.value.trim()) {
            // drugie kliknięcie = przejdź do sklepu z frazą
            searchForm.requestSubmit ? searchForm.requestSubmit() : searchForm.submit();
            return;
          }
          setTimeout(() => searchInput.focus(), 40);
        } else {
          searchInput.blur();
        }
      });
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = searchInput.value.trim();
        if (!q) {
          searchForm.classList.add("open");
          searchInput.focus();
          return;
        }
        window.location.href = "sklep.html?q=" + encodeURIComponent(q);
      });
      document.addEventListener("click", (e) => {
        if (!searchForm.contains(e.target)) searchForm.classList.remove("open");
      });
    }

    const langMenu = $("langMenu");
    const langBtn = $("langBtn");
    const langLabel = $("langLabel");
    const flag = $("langFlag");
    if (langMenu && langBtn) {
      let lang = "en";
      try { lang = localStorage.getItem("recytronix-lang") || "en"; } catch (_) {}
      const applyLang = (code) => {
        lang = code === "pl" ? "pl" : "en";
        if (langLabel) langLabel.textContent = lang === "pl" ? "PL" : "EN";
        if (flag) flag.classList.toggle("pl", lang === "pl");
        $$("[data-lang]", langMenu).forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
        try { localStorage.setItem("recytronix-lang", lang); } catch (_) {}
      };
      applyLang(lang);
      langBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = langMenu.classList.toggle("open");
        langBtn.setAttribute("aria-expanded", String(open));
      });
      $$("[data-lang]", langMenu).forEach((b) => b.addEventListener("click", () => {
        applyLang(b.dataset.lang);
        langMenu.classList.remove("open");
        langBtn.setAttribute("aria-expanded", "false");
        toast(b.dataset.lang === "pl" ? "Język: polski" : "Language: English (US)");
      }));
      document.addEventListener("click", (e) => {
        if (!langMenu.contains(e.target)) {
          langMenu.classList.remove("open");
          langBtn.setAttribute("aria-expanded", "false");
        }
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (langMenu) langMenu.classList.remove("open");
      if (searchForm) searchForm.classList.remove("open");
    });
  }

  /* ---------------- Strona główna: karuzela produktów ---------------- */
  function initHomeCarousel() {
    const track = $("productsTrack");
    const prev = $("prodPrev");
    const next = $("prodNext");
    if (!track || !prev || !next) return;

    const step = () => {
      const card = track.querySelector(".p-card");
      if (!card) return 307;
      const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || "19.5") || 19.5;
      return card.getBoundingClientRect().width + gap;
    };
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
    };
    prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    sync();
    // kółko myszy przewija karuzelę w poziomie
    track.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && track.scrollWidth > track.clientWidth) {
        e.preventDefault();
        track.scrollLeft += e.deltaY;
      }
    }, { passive: false });
  }

  /* ---------------- Rezerwuj: informacja o usłudze (BEZ formularza rezerwacji) ---------------- */
  function initBookingInfo() {
    const modal = $("infoModal");
    if (!modal) return;
    const title = $("infoTitle");
    const price = $("infoPrice");
    const text = $("infoText");
    const actions = $("infoActions");
    const close = () => {
      modal.hidden = true;
      if (!document.querySelector(".wix-modal:not([hidden])")) document.body.classList.remove("modal-open");
    };
    const open = (data) => {
      if (title) title.textContent = data.title || "Rezerwacja";
      if (price) price.textContent = data.price || "";
      if (text) text.textContent = data.text || "";
      if (actions) {
        const subject = encodeURIComponent("Rezerwacja: " + (data.title || ""));
        const body = encodeURIComponent("Dzień dobry,\n\nchciałbym/chciałabym zapytać o termin usługi: " + (data.title || "") + (data.price ? " (" + data.price + ")" : "") + ".\n\n");
        actions.innerHTML = `<a class="btn btn-cyan" href="mailto:kontakt@recyktronix.ai?subject=${subject}&body=${body}">Napisz e-mail</a><a class="btn btn-outline" href="tel:+48123456789">Zadzwoń: +48 123 456 789</a>`;
      }
      modal.hidden = false;
      document.body.classList.add("modal-open");
    };
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-book]");
      if (!btn) return;
      e.preventDefault();
      open({
        title: btn.dataset.book || "Rezerwacja",
        price: btn.dataset.price || "",
        text: btn.dataset.text || "Rezerwacja odbywa się bez formularza — skontaktuj się z nami, aby ustalić szczegóły i termin usługi."
      });
    });
    $("infoClose")?.addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) close(); });
  }

  /* ---------------- E-Shop: zakładki + formularz ogłoszenia ---------------- */
  function initEshop() {
    const form = $("listingForm");
    if (!form) return;
    const STORAGE_KEY = "recytronix-wix-listings";
    const tabs = $$(".eshop-tab");
    const list = $("eshopListings");
    const tabInput = $("listingType");
    const categorySelect = $("listingCategory");
    let activeTab = "new";

    const typeToCategory = { new: "Nowe", used: "Używane", recycling: "Recykling" };
    const load = () => {
      try {
        const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(raw) ? raw : [];
      } catch (_) { return []; }
    };
    const save = (arr) => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(arr.slice(0, 30))); } catch (_) {} };
    const render = () => {
      if (!list) return;
      const all = load();
      const shown = all.filter((x) => x.type === activeTab);
      if (!shown.length) { list.innerHTML = ""; return; }
      list.innerHTML = shown.map((x) => `
        <article class="eshop-listing" data-type="${esc(x.type)}">
          <div class="eshop-listing-head">
            <strong>${esc(x.title || x.category || "Ogłoszenie")}</strong>
            <span class="eshop-listing-cat">${esc(typeToCategory[x.type] || x.type || "Nowe")} · ${esc(x.category || "")}</span>
          </div>
          <p>${esc(x.description || "")}</p>
          <small>Dodane przez: ${esc(x.name || "Użytkownik")} · ${esc(x.date || "")}</small>
        </article>`).join("");
    };
    const setTab = (tab) => {
      activeTab = typeToCategory[tab] ? tab : "new";
      tabs.forEach((t) => {
        const on = t.dataset.tab === activeTab;
        t.classList.toggle("active", on);
        t.classList.toggle("pill-solid", on);
        t.classList.toggle("pill-outline", !on);
        t.setAttribute("aria-selected", String(on));
      });
      if (tabInput) tabInput.value = typeToCategory[activeTab];
      render();
    };
    tabs.forEach((t) => t.addEventListener("click", (e) => { e.preventDefault(); setTab(t.dataset.tab); }));
    setTab("new");

    // Prefill z sesji (jeśli użytkownik zalogowany)
    const prefill = () => {
      const u = window.RECY_USER;
      if (!u) return;
      const email = $("lEmail");
      if (email && !email.value) email.value = u.email || "";
      const name = $("lFirstName");
      const full = (window.RECY_PROFILE_NAME || u.name || "").trim();
      if (name && !name.value && full) name.value = full.split(" ")[0] || "";
      const last = $("lLastName");
      if (last && !last.value && full) last.value = full.split(" ").slice(1).join(" ");
    };
    document.addEventListener("recytronix:auth", prefill);
    prefill();

    if (categorySelect) {
      // kategorie zgodne z zakładkami
      categorySelect.setAttribute("aria-label", "Kategoria");
      categorySelect.innerHTML = `<option value="" disabled selected></option>
        <option value="Elektronika">Elektronika</option>
        <option value="AGD / RTV">AGD / RTV</option>
        <option value="Komputery">Komputery</option>
        <option value="Telefony">Telefony</option>
        <option value="Akcesoria">Akcesoria</option>
        <option value="Meble">Meble</option>
        <option value="Inne">Inne</option>`;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const firstName = ($("lFirstName")?.value || "").trim();
      const lastName = ($("lLastName")?.value || "").trim();
      const email = ($("lEmail")?.value || "").trim();
      const phone = ($("lPhone")?.value || "").trim();
      const category = ($("listingCategory")?.value || "").trim();
      const description = ($("lDescription")?.value || "").trim();
      const fullName = (firstName + " " + lastName).trim();
      if (!firstName || !lastName || !email || !category || !description) {
        toast("Uzupełnij wszystkie wymagane pola.");
        return;
      }
      const item = {
        id: "L" + Date.now(),
        type: activeTab,
        title: (description.split("\n")[0] || "").slice(0, 64),
        name: fullName,
        email,
        phone,
        category,
        description,
        date: new Date().toLocaleDateString("pl-PL")
      };
      const all = load();
      all.unshift(item);
      save(all);
      render();
      form.reset();
      const u = window.RECY_USER;
      if (u && u.email) { const em = $("lEmail"); if (em) em.value = u.email; }
      toast("Ogłoszenie zostało dodane. Dziękujemy!");
      const target = $("eshopListings");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "nearest" });
      // jeśli istnieje backend ogłoszeń, spróbuj zapisać w tle (nie blokuje UI)
      if (typeof window.recytronixSendListing === "function") {
        try { window.recytronixSendListing(item); } catch (_) {}
      }
    });
  }

  /* ---------------- Sklep: katalog, filtry, sortowanie ---------------- */
  function initShop() {
    const grid = $("shopGrid");
    if (!grid || !Array.isArray(window.WIX_PRODUCTS)) return;
    const params = new URLSearchParams(location.search);
    const countEl = $("shopCount");
    const sortEl = $("shopSort");
    const emptyEl = $("shopEmpty");
    const catLinks = $$("[data-shop-cat]");
    const typeChecks = $$("[data-shop-type]");
    const finishChecks = $$("[data-shop-finish]");
    const slotsChecks = $$("[data-shop-slots]");
    const priceMin = $("shopPriceMin");
    const priceMax = $("shopPriceMax");
    // checkbox "Urządzenia" obejmuje też kategorię computers
    const sections = {
      electronics: ["electronics"],
      apps: ["apps"],
      accessories: ["accessories"]
    };
    const matchesType = (p, types) => {
      if (!types.length) return true;
      return types.some((t) => (t === "electronics" ? ["electronics", "computers"].includes(p.category) : p.category === t));
    };
    const state = {
      q: (params.get("q") || "").trim().toLowerCase(),
      cat: params.get("cat") || "",
      types: [],
      finishes: [],
      slots: [],
      min: null,
      max: null,
      sort: "recommended"
    };
    // odczyt filtrów z URL
    ["nowe", "uzywane"].forEach((x) => {});
    if (params.get("cat") && sections[state.cat]) {
      state.types = sections[state.cat].slice();
    }

    const finishOf = (p) => (p.options || []).find((o) => /Wykończenie/i.test(o.label));
    const slotsOf = (p) => (p.options || []).find((o) => /Otwor/i.test(o.label));

    const syncChecks = () => {
      typeChecks.forEach((c) => { c.checked = state.types.includes(c.value); });
      finishChecks.forEach((c) => { c.checked = state.finishes.includes(c.value); });
      slotsChecks.forEach((c) => { c.checked = state.slots.includes(c.value); });
      if (priceMin) priceMin.value = state.min ?? "";
      if (priceMax) priceMax.value = state.max ?? "";
      catLinks.forEach((a) => {
        const c = a.dataset.shopCat;
        a.classList.toggle("active", c === state.cat);
      });
    };

    const render = () => {
      let items = window.WIX_PRODUCTS.slice();
      if (state.q) {
        items = items.filter((p) => (p.name + " " + p.description + " " + (p.cats || []).join(" ")).toLowerCase().includes(state.q));
      }
      if (state.types.length) items = items.filter((p) => matchesType(p, state.types));
      if (state.finishes.length) {
        items = items.filter((p) => {
          const o = finishOf(p);
          return o && o.values.some((v) => state.finishes.includes(v));
        });
      }
      if (state.slots.length) {
        items = items.filter((p) => {
          const o = slotsOf(p);
          return o && o.values.some((v) => state.slots.includes(v));
        });
      }
      if (state.min != null) items = items.filter((p) => p.price >= state.min);
      if (state.max != null) items = items.filter((p) => p.price <= state.max);

      if (state.sort === "name-asc") items.sort((a, b) => a.name.localeCompare(b.name, "pl"));
      else if (state.sort === "name-desc") items.sort((a, b) => b.name.localeCompare(a.name, "pl"));
      else if (state.sort === "price-asc") items.sort((a, b) => a.price - b.price);
      else if (state.sort === "price-desc") items.sort((a, b) => b.price - a.price);
      else items.sort((a, b) => a.id - b.id);

      if (countEl) countEl.textContent = items.length + (items.length === 1 ? " product" : " products");
      if (!items.length) {
        grid.innerHTML = `<p class="shop-empty">Brak produktów spełniających wybrane kryteria. <button type="button" class="link-btn" id="shopReset">Wyczyść filtry</button></p>`;
        $("shopReset")?.addEventListener("click", reset);
        return;
      }
      grid.innerHTML = items.map((p) => `
        <article class="shop-item">
          <a class="shop-item-img" href="produkt.html?id=${p.id}" aria-label="${esc(p.name)}"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"></a>
          <a class="shop-item-name" href="produkt.html?id=${p.id}">${esc(p.name)}${p.condition === "new" ? '<span class="shop-new-badge">Nowość</span>' : ""}</a>
          <span class="shop-item-price">${euro(p.price)}</span>
        </article>`).join("");
    };

    const reset = () => {
      state.q = ""; state.cat = ""; state.types = []; state.finishes = []; state.slots = []; state.min = null; state.max = null;
      syncChecks(); render();
    };
    const onCheck = (nodes, key) => nodes.forEach((c) => c.addEventListener("change", () => {
      state[key] = nodes.filter((x) => x.checked).map((x) => x.value);
      if (key === "types") state.cat = "";
      syncChecks(); render();
    }));
    onCheck(typeChecks, "types");
    onCheck(finishChecks, "finishes");
    onCheck(slotsChecks, "slots");
    const onPrice = () => {
      const a = parseFloat(priceMin?.value);
      const b = parseFloat(priceMax?.value);
      state.min = Number.isFinite(a) ? a : null;
      state.max = Number.isFinite(b) ? b : null;
      render();
    };
    priceMin?.addEventListener("input", onPrice);
    priceMax?.addEventListener("input", onPrice);
    sortEl?.addEventListener("change", () => { state.sort = sortEl.value; render(); });

    catLinks.forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const c = a.dataset.shopCat || "";
      state.cat = c;
      state.types = sections[c] ? sections[c].slice() : [];
      state.q = "";
      syncChecks(); render();
      const url = new URL(location.href);
      if (c) url.searchParams.set("cat", c); else url.searchParams.delete("cat");
      url.searchParams.delete("q");
      history.replaceState(null, "", url.pathname + (url.search ? url.search : ""));
    }));

    if (state.q) {
      const info = $("shopSearchInfo");
      if (info) {
        info.textContent = `Wyniki wyszukiwania dla: „${state.q}”`;
        info.hidden = false;
      }
    }
    syncChecks();
    if (sortEl) sortEl.value = state.sort;
    render();
  }

  /* ---------------- Produkt: szczegóły, opcje, ilość, koszyk ---------------- */
  function initProduct() {
    const root = $("productRoot");
    if (!root || !Array.isArray(window.WIX_PRODUCTS)) return;
    const params = new URLSearchParams(location.search);
    const idParam = params.get("id") || params.get("slug") || "";
    const p = window.WIX_PRODUCTS.find((x) => String(x.id) === String(idParam) || x.slug === idParam) || window.WIX_PRODUCTS[0];
    document.title = p.name + " | RECYKTRONIX";
    const selected = {};
    (p.options || []).forEach((o) => { selected[o.label] = o.values[0]; });
    let qty = 1;

    const shareUrl = encodeURIComponent(location.href.split("#")[0]);
    const shareText = encodeURIComponent(p.name + " — " + euro(p.price) + " | RECYKTRONIX");
    root.innerHTML = `
      <div class="product-detail">
        <div class="product-gallery">
          <img src="${esc(p.image)}" alt="${esc(p.name)}" width="640" height="640">
        </div>
        <div class="product-info">
          <h1>${esc(p.name)}</h1>
          <p class="product-price">${euro(p.price)}</p>
          <div class="product-options">
            ${(p.options || []).map((o, oi) => `
              <div class="product-option" data-option-index="${oi}">
                <label>${esc(o.label)}</label>
                <div class="option-values" role="group" aria-label="${esc(o.label)}">
                  ${o.values.map((v, vi) => `<button type="button" class="option-chip${vi === 0 ? " selected" : ""}" data-option="${esc(o.label)}" data-value="${esc(v)}" aria-pressed="${vi === 0}">${esc(v)}</button>`).join("")}
                </div>
              </div>`).join("")}
            <div>
              <label class="product-qty-label" for="prodQty">Quantity *</label>
              <div class="product-qty">
                <button type="button" id="prodMinus" aria-label="Zmniejsz ilość">−</button>
                <input id="prodQty" type="number" min="1" max="99" value="1" inputmode="numeric" aria-label="Ilość">
                <button type="button" id="prodPlus" aria-label="Zwiększ ilość">+</button>
              </div>
            </div>
          </div>
          <div class="product-actions">
            <button type="button" class="btn btn-cyan" id="prodAdd">Add to Cart</button>
            <button type="button" class="btn btn-white" id="prodBuy">Buy Now</button>
          </div>
          <p class="product-desc">${esc(p.description)}</p>
          <div class="product-share" aria-label="Udostępnij produkt">
            <a href="https://www.facebook.com/sharer/sharer.php?u=${shareUrl}" target="_blank" rel="noopener" aria-label="Udostępnij na Facebooku">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.4V4.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4V11H8v3h2.3v7h3.2z"/></svg>
            </a>
            <a href="https://pinterest.com/pin/create/button/?url=${shareUrl}&description=${shareText}" target="_blank" rel="noopener" aria-label="Udostępnij na Pinterest">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2a9.8 9.8 0 0 0-3.6 18.9c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.5-.2 1 .5 1.9 1.6 1.9 1.9 0 3.3-2 3.3-4.8 0-2.5-1.8-4.3-4.4-4.3-3 0-4.8 2.2-4.8 4.6 0 .9.3 1.8.8 2.3.1.1.1.2.1.3l-.3 1.1c0 .2-.2.2-.4.1-1.2-.6-2-2.4-2-3.9 0-3.2 2.3-6.1 6.7-6.1 3.5 0 6.2 2.5 6.2 5.8 0 3.5-2.2 6.2-5.2 6.2-1 0-2-.5-2.3-1.2l-.6 2.4c-.2.9-.8 1.9-1.2 2.5A9.8 9.8 0 1 0 12 2.2z"/></svg>
            </a>
            <a href="https://wa.me/?text=${shareText}%20${shareUrl}" target="_blank" rel="noopener" aria-label="Udostępnij na WhatsApp">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.4 21.6l4.9-1.3A9.7 9.7 0 1 0 12 2.2zm0 1.8a7.9 7.9 0 1 1-4 14.7l-.4-.2-2.6.7.7-2.5-.3-.4A7.9 7.9 0 0 1 12 4zm-3.1 4c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.9 4.5 3.9 2.2.9 2.6.7 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3l-1.9-.9c-.3-.1-.5-.1-.7.1l-.8 1c-.1.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-2c-.2-.5-.4-.5-.6-.5h-.2z"/></svg>
            </a>
            <a href="https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}" target="_blank" rel="noopener" aria-label="Udostępnij na X">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h4.6l4.1 5.6L17.8 3H20l-6.2 7.1L20.6 21h-4.6l-4.5-6.1L5.7 21H3.5l6.6-7.6L4 3zm3 1.6 10.6 14.8h1.7L8.7 4.6H7z"/></svg>
            </a>
          </div>
        </div>
      </div>`;

    root.addEventListener("click", (e) => {
      const chip = e.target.closest(".option-chip");
      if (chip) {
        const group = chip.closest(".option-values");
        group.querySelectorAll(".option-chip").forEach((c) => { c.classList.remove("selected"); c.setAttribute("aria-pressed", "false"); });
        chip.classList.add("selected");
        chip.setAttribute("aria-pressed", "true");
        selected[chip.dataset.option] = chip.dataset.value;
        return;
      }
      if (e.target.closest("#prodMinus")) setQty(qty - 1);
      if (e.target.closest("#prodPlus")) setQty(qty + 1);
      if (e.target.closest("#prodAdd")) {
        window.WixCart?.add(p.id, qty);
        return;
      }
      if (e.target.closest("#prodBuy")) {
        window.WixCart?.add(p.id, qty, { silent: true });
        window.WixCart?.checkout();
      }
    });
    const qtyInput = $("prodQty");
    function setQty(n) {
      qty = Math.max(1, Math.min(99, Number(n) || 1));
      if (qtyInput) qtyInput.value = String(qty);
    }
    qtyInput?.addEventListener("change", () => setQty(qtyInput.value));
    qtyInput?.addEventListener("input", () => { const n = parseInt(qtyInput.value, 10); if (Number.isFinite(n)) qty = Math.max(1, Math.min(99, n)); });
  }

  /* ---------------- Portfolio: brama rejestracyjna ---------------- */
  function initGate() {
    const locked = $("gateLocked");
    const content = $("gateContent");
    if (!locked || !content) return;
    const sync = () => {
      const logged = !!(window.RECY_USER || window.RECY_MEMBER);
      locked.hidden = logged;
      content.classList.toggle("show", logged);
    };
    document.addEventListener("recytronix:auth", sync);
    document.addEventListener("recytronix:auth-ready", sync);
    sync();
    // odśwież po chwili (Supabase wczytuje sesję asynchronicznie)
    const ready = window.RecykAuth && window.RecykAuth.ready;
    if (ready && typeof ready.then === "function") ready.then(sync).catch(sync);
    setTimeout(sync, 900);
  }

  function init() {
    initHeader();
    initHomeCarousel();
    initBookingInfo();
    initEshop();
    initShop();
    initProduct();
    initGate();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
