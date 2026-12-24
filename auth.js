// RECYKTRONIX Auth — Supabase (rejestracja e-mailem, logowanie, konto, historia zamówień, rabat -5%)
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const cfg = window.SUPABASE_CONFIG || {};
  const sbReady = !!(window.supabase && cfg.url && cfg.anonKey);
  const sb = sbReady ? window.supabase.createClient(cfg.url, cfg.anonKey) : null;

  const authModal = $("authModal");
  const accountModal = $("accountModal");
  const accountButton = $("accountButton");
  let authMode = "login";
  let busy = false;

  let readyResolve;
  const ready = new Promise((resolve) => { readyResolve = resolve; });
  let readyDone = false;
  function markReady() {
    if (readyDone) return;
    readyDone = true;
    readyResolve(window.RECY_USER || null);
    document.dispatchEvent(new CustomEvent("recytronix:auth-ready", { detail: { user: window.RECY_USER || null }, bubbles: true }));
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function money(v) {
    if (typeof window.formatEuro === "function") return window.formatEuro(v);
    return "€" + (Number(v) || 0).toFixed(2);
  }
  function toast(msg) {
    if (typeof window.showToast === "function") { window.showToast(msg); return; }
    const t = $("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2800);
  }

  function polishError(msg) {
    const m = String(msg || "").toLowerCase();
    if (m.includes("invalid login credentials")) return "Nieprawidłowy e-mail lub hasło.";
    if (m.includes("email not confirmed")) return "Potwierdź adres e-mail, klikając link wysłany w wiadomości, a następnie zaloguj się.";
    if (m.includes("user already registered") || m.includes("already been registered")) return "Konto z tym adresem e-mail już istnieje. Zaloguj się.";
    if (m.includes("password should be at least") || m.includes("password is too short")) return "Hasło musi mieć co najmniej 6 znaków.";
    if (m.includes("unable to validate email") || m.includes("invalid email") || m.includes("email address is invalid")) return "Podaj poprawny adres e-mail.";
    if (m.includes("rate limit") || m.includes("too many")) return "Zbyt wiele prób. Odczekaj chwilę i spróbuj ponownie.";
    if (m.includes("failed to fetch") || m.includes("networkerror") || m.includes("load failed")) return "Brak połączenia z serwerem. Sprawdź internet i spróbuj ponownie.";
    if (m.includes("signups not allowed")) return "Rejestracja jest chwilowo wyłączona. Spróbuj później.";
    return "Wystąpił błąd: " + (msg || "spróbuj ponownie.");
  }

  function clearAuthMessages() {
    const err = $("authError");
    const info = $("authInfo");
    if (err) { err.hidden = true; err.textContent = ""; }
    if (info) { info.hidden = true; info.textContent = ""; }
  }

  function setAuthMode(mode) {
    authMode = mode === "register" ? "register" : "login";
    const isReg = authMode === "register";
    const title = $("authTitle");
    const subText = $("authSwitchText");
    const switchBtn = $("authSwitch");
    const nameField = $("authNameField");
    const submit = $("authSubmit");
    const note = $("authNote");
    const pass = $("authPassword");

    if (title) title.textContent = isReg ? "Rejestracja" : "Zaloguj się";
    if (subText) subText.textContent = isReg ? "Masz już konto?" : "Nie masz jeszcze konta?";
    if (switchBtn) switchBtn.textContent = isReg ? "Zaloguj się" : "Zarejestruj się";
    if (nameField) nameField.hidden = !isReg;
    if ($("authName")) $("authName").required = isReg;
    if (submit) submit.textContent = isReg ? "Utwórz konto" : "Zaloguj się";
    if (note) note.hidden = !isReg;
    if (pass) {
      pass.autocomplete = isReg ? "new-password" : "current-password";
      pass.placeholder = isReg ? "Minimum 6 znaków" : "Twoje hasło";
    }
    const tabLogin = $("tabLogin");
    const tabRegister = $("tabRegister");
    if (tabLogin) {
      tabLogin.classList.toggle("active", !isReg);
      tabLogin.setAttribute("aria-selected", String(!isReg));
    }
    if (tabRegister) {
      tabRegister.classList.toggle("active", isReg);
      tabRegister.setAttribute("aria-selected", String(isReg));
    }
    clearAuthMessages();
  }

  function openAuth(mode) {
    if (!authModal) return;
    setAuthMode(mode || "login");
    const stillOpen = !authModal.hidden;
    authModal.hidden = false;
    document.body.classList.add("modal-open");
    if (!stillOpen) {
      setTimeout(() => {
        const target = authMode === "register" ? ($("authName") || $("authEmail")) : $("authEmail");
        try { target && target.focus({ preventScroll: true }); } catch (_) {}
      }, 60);
    }
  }

  function closeAuth() {
    if (!authModal) return;
    authModal.hidden = true;
    if (!document.querySelector(".wix-modal:not([hidden])")) document.body.classList.remove("modal-open");
  }

  function setMemberUI() {
    const u = window.RECY_USER || null;
    window.RECY_MEMBER = !!u;
    if (accountButton) {
      accountButton.classList.toggle("logged", !!u);
      accountButton.title = u ? `Moje konto: ${u.email}` : "Zaloguj się";
      accountButton.setAttribute("aria-label", u ? `Moje konto: ${u.email}` : "Zaloguj się");
    }
    const label = $("accountLabel");
    if (label) label.textContent = u ? "Moje konto" : "Zaloguj się";
    document.querySelectorAll("[data-account-label]").forEach((el) => { el.textContent = u ? "Moje konto" : "Zaloguj się"; });
    if (!$("cartModal")?.hidden && typeof window.WixCart?.renderCart === "function") window.WixCart.renderCart();
    document.dispatchEvent(new CustomEvent("recytronix:auth", { detail: { user: u }, bubbles: true }));
  }

  function setUser(session) {
    window.RECY_USER = session && session.user ? { id: session.user.id, email: session.user.email } : null;
    window.RECY_MEMBER = !!window.RECY_USER;
    setMemberUI();
  }

  function validate(mode, name, email, password) {
    if (mode === "register" && name.trim().length < 2) return "Podaj imię i nazwisko (co najmniej 2 znaki).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return "Podaj poprawny adres e-mail.";
    if (password.length < 6) return "Hasło musi mieć co najmniej 6 znaków.";
    return "";
  }

  async function submitAuth(e) {
    e.preventDefault();
    if (busy) return;
    clearAuthMessages();
    const err = $("authError");
    const info = $("authInfo");
    const submit = $("authSubmit");
    const name = ($("authName")?.value || "").trim();
    const email = ($("authEmail")?.value || "").trim().toLowerCase();
    const password = $("authPassword")?.value || "";

    const problem = validate(authMode, name, email, password);
    if (problem) {
      if (err) { err.textContent = problem; err.hidden = false; }
      return;
    }
    if (!sb) {
      if (err) { err.textContent = "Logowanie jest chwilowo niedostępne (brak konfiguracji Supabase)."; err.hidden = false; }
      return;
    }

    busy = true;
    if (submit) { submit.disabled = true; submit.textContent = authMode === "register" ? "Tworzenie konta…" : "Logowanie…"; }
    try {
      if (authMode === "login") {
        const { data, error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setUser(data.session);
        closeAuth();
        toast("Zalogowano pomyślnie. Rabat członka 5% jest aktywny.");
      } else {
        const { data, error } = await sb.auth.signUp({
          email,
          password,
          options: { data: { full_name: name } }
        });
        if (error) throw error;
        if (data && data.session) {
          setUser(data.session);
          closeAuth();
          toast("Konto zostało utworzone. Witamy w RECYKTRONIX!");
        } else {
          if (info) {
            info.textContent = `Konto zostało utworzone. Na adres ${email} wysłaliśmy wiadomość z linkiem potwierdzającym. Kliknij link w e-mailu, aby aktywować konto, a następnie zaloguj się.`;
            info.hidden = false;
          }
          if ($("authPassword")) $("authPassword").value = "";
          if (submit) { submit.disabled = false; submit.textContent = "Utwórz konto"; }
          busy = false;
          return;
        }
      }
    } catch (ex) {
      if (err) { err.textContent = polishError(ex && ex.message ? ex.message : ex); err.hidden = false; }
    } finally {
      busy = false;
      if (submit) {
        submit.disabled = false;
        submit.textContent = authMode === "register" ? "Utwórz konto" : "Zaloguj się";
      }
    }
  }

  async function openAccount() {
    if (!window.RECY_USER) { openAuth("login"); return; }
    if (!accountModal || !$("accountBody")) return;
    const u = window.RECY_USER;
    const body = $("accountBody");
    body.innerHTML = `
      <p class="account-email">${esc(u.email)}</p>
      <div class="account-badge">Członek — rabat 5%</div>
      <h3 class="account-h">Moje zamówienia</h3>
      <div id="ordersList" class="orders-list"><p class="account-empty">Ładowanie zamówień…</p></div>
      <button type="button" id="logoutBtn" class="btn btn-outline btn-block account-logout">Wyloguj się</button>`;
    accountModal.hidden = false;
    document.body.classList.add("modal-open");

    $("logoutBtn")?.addEventListener("click", async () => {
      try { if (sb) await sb.auth.signOut(); } catch (_) {}
      accountModal.hidden = true;
      if (!document.querySelector(".wix-modal:not([hidden])")) document.body.classList.remove("modal-open");
      toast("Wylogowano.");
    });

    const list = $("ordersList");
    try {
      if (!sb || !u.id) throw new Error("no session");
      const { data, error } = await sb.from("orders").select("*").eq("user_id", u.id).order("created_at", { ascending: false }).limit(20);
      if (error) throw error;
      if (!data || !data.length) {
        if (list) list.innerHTML = `<p class="account-empty">Brak zamówień.</p>`;
        return;
      }
      if (list) list.innerHTML = data.map((o) => {
        const d = new Date(o.created_at).toLocaleDateString("pl-PL");
        const productList = window.WIX_PRODUCTS || (typeof WIX_PRODUCTS !== "undefined" ? WIX_PRODUCTS : []);
        const names = (Array.isArray(o.items) ? o.items : []).map((it) => {
          if (it && typeof it === "object") return it.name || ("#" + (it.id ?? ""));
          const p = productList.find((x) => String(x.id) === String(it));
          return p ? p.name : String(it);
        }).join(", ");
        return `<div class="order-row"><div><strong>Zamówienie ${esc(o.order_no || "")}</strong><span>${esc(d)} • ${esc(names)}</span></div><strong>${money(o.total)}</strong></div>`;
      }).join("");
    } catch (_) {
      if (list) list.innerHTML = `<p class="account-empty">Brak zamówień.</p>`;
    }
  }

  async function saveOrder(detail) {
    if (!sb || !detail) return;
    try {
      const { data: { session } } = await sb.auth.getSession();
      if (!session) return;
      const products = window.WIX_PRODUCTS || (typeof WIX_PRODUCTS !== "undefined" ? WIX_PRODUCTS : []);
      const items = (detail.items || []).map((item) => {
        if (item && typeof item === "object") return item;
        const p = products.find((x) => String(x.id) === String(item));
        return p ? { id: p.id, name: p.name, price: p.price } : { id: item };
      });
      await sb.from("orders").insert({
        user_id: session.user.id,
        order_no: detail.orderNo,
        items,
        total: detail.total,
        status: "new"
      });
    } catch (_) {}
  }

  function triggerAccount() {
    if (window.RECY_USER) openAccount();
    else openAuth("login");
  }

  function init() {
    accountButton?.addEventListener("click", triggerAccount);
    document.querySelectorAll("[data-account-trigger]").forEach((el) => el.addEventListener("click", (e) => { e.preventDefault(); triggerAccount(); }));
    document.querySelectorAll("[data-auth-trigger]").forEach((el) => el.addEventListener("click", (e) => { e.preventDefault(); openAuth(el.dataset.authTrigger || "login"); }));

    $("authSwitch")?.addEventListener("click", () => { setAuthMode(authMode === "login" ? "register" : "login"); clearAuthMessages(); });
    $("tabLogin")?.addEventListener("click", () => { setAuthMode("login"); clearAuthMessages(); });
    $("tabRegister")?.addEventListener("click", () => { setAuthMode("register"); clearAuthMessages(); });
    $("authForm")?.addEventListener("submit", submitAuth);
    $("closeAuth")?.addEventListener("click", closeAuth);
    authModal?.addEventListener("click", (e) => { if (e.target === authModal) closeAuth(); });
    $("accountClose")?.addEventListener("click", () => {
      if (accountModal) accountModal.hidden = true;
      if (!document.querySelector(".wix-modal:not([hidden])")) document.body.classList.remove("modal-open");
    });
    accountModal?.addEventListener("click", (e) => {
      if (e.target === accountModal) {
        accountModal.hidden = true;
        if (!document.querySelector(".wix-modal:not([hidden])")) document.body.classList.remove("modal-open");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (authModal && !authModal.hidden) closeAuth();
      if (accountModal && !accountModal.hidden) {
        accountModal.hidden = true;
        if (!document.querySelector(".wix-modal:not([hidden])")) document.body.classList.remove("modal-open");
      }
    });
    window.addEventListener("recytronix:checkout", (e) => saveOrder(e.detail));

    if (sb) {
      sb.auth.getSession().then(({ data: { session } }) => {
        setUser(session);
        markReady();
      }).catch(() => { setUser(null); markReady(); });
      sb.auth.onAuthStateChange((_event, session) => {
        setUser(session);
        if (!readyDone) markReady();
      });
    } else {
      setMemberUI();
      markReady();
    }

    // Wejście z linku ?auth=register / ?auth=login lub #register
    const params = new URLSearchParams(location.search);
    const hash = (location.hash || "").replace("#", "");
    if (params.get("auth") === "register" || hash === "register") {
      ready.then(() => { if (!window.RECY_USER) openAuth("register"); });
    } else if (params.get("auth") === "login") {
      ready.then(() => { if (!window.RECY_USER) openAuth("login"); });
    }
  }

  window.RecykAuth = {
    openAuth, openAccount, closeAuth, triggerAccount, setAuthMode,
    getUser: () => window.RECY_USER || null,
    ready
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
