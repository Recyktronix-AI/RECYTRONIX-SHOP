// Licznik odwiedzin RECYKTRONIX — wlasny backend SHADOW (recyktronix.duckdns.org).
// Endpointy: GET /api/visitors?site=shop oraz POST /api/visitors/hit {site:"shop", visitor}.
// Zlicza unikalnych odwiedzajacych (ID w localStorage), odslony, dzisiejsze wejscia i online (5 min).
// Bez zewnetrznych uslug. Wejscie liczone raz na sesje przegladarki (sessionStorage).
(function () {
  "use strict";

  var API = "https://recyktronix.duckdns.org";
  var SITE = "shop";
  var VISITOR_KEY = "recy_visitor_id_v1";
  var HIT_KEY = "recy_visitor_hit_v1";
  var POLL_MS = 60000;
  var ID_RE = /^[A-Za-z0-9._:-]{8,80}$/;

  function fmt(n) {
    if (typeof n !== "number" || !isFinite(n)) return "\u2014";
    try {
      return n.toLocaleString("pl-PL");
    } catch (e) {
      return String(n);
    }
  }

  function visitorId() {
    try {
      var saved = localStorage.getItem(VISITOR_KEY);
      if (saved && ID_RE.test(saved)) return saved;
      var fresh =
        window.crypto && typeof window.crypto.randomUUID === "function"
          ? window.crypto.randomUUID()
          : "v" + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
      localStorage.setItem(VISITOR_KEY, fresh);
      return fresh;
    } catch (e) {
      return "";
    }
  }

  function injectCss() {
    if (document.getElementById("recy-visitors-css")) return;
    var style = document.createElement("style");
    style.id = "recy-visitors-css";
    style.textContent =
      ".visit-counter{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;" +
      "margin-top:8px;font:500 13px/1.4 Inter,system-ui,-apple-system,Segoe UI,sans-serif;" +
      "color:rgba(255,255,255,.78);letter-spacing:.02em}" +
      ".visit-counter strong{color:#00f5ff;font-weight:700;font-variant-numeric:tabular-nums}" +
      ".visit-counter .visit-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#00f5ff;" +
      "box-shadow:0 0 8px #00f5ff;animation:recyVisitPulse 2s ease-in-out infinite}" +
      ".visit-counter .visit-sep{opacity:.45}" +
      "@keyframes recyVisitPulse{0%,100%{opacity:1}50%{opacity:.35}}" +
      "@media (prefers-reduced-motion:reduce){.visit-counter .visit-dot{animation:none}}";
    document.head.appendChild(style);
  }

  function widget() {
    var el = document.querySelector("[data-visit-counter]");
    if (el && el.closest) {
      var box = el.closest(".visit-counter");
      if (box) return box;
    }
    var footer = document.querySelector("footer");
    if (!footer) return null;
    var p = document.createElement("p");
    p.className = "visit-counter";
    p.setAttribute("aria-live", "polite");
    p.setAttribute("title", "Licznik odwiedzin calego serwisu");
    footer.appendChild(p);
    return p;
  }

  function render(stats) {
    var box = widget();
    if (!box || !stats) return;
    box.innerHTML =
      '<span class="visit-dot" aria-hidden="true"></span>' +
      "<span>Odwiedziny serwisu:</span>" +
      "<strong data-visit-counter>" + fmt(stats.visitors_total) + "</strong>" +
      '<span class="visit-sep" aria-hidden="true">\u00b7</span>' +
      "<span>Dzi\u015b: <strong>" + fmt(stats.visitors_today) + "</strong></span>" +
      '<span class="visit-sep" aria-hidden="true">\u00b7</span>' +
      '<span title="Odwiedzaj\u0105cy aktywni w ostatnich 5 minutach">Online: <strong>' +
      fmt(stats.visitors_online) + "</strong></span>";
    box.setAttribute("data-visits-ready", "1");
  }

  function failed() {
    var box = widget();
    if (!box) return;
    if (box.getAttribute("data-visits-ready") === "1") return;
    box.innerHTML =
      '<span class="visit-dot" aria-hidden="true"></span>' +
      "<span>Odwiedziny serwisu:</span><strong data-visit-counter>\u2014</strong>";
  }

  function request(path, options) {
    return fetch(API + path, options).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    });
  }

  function load() {
    return request("/api/visitors?site=" + SITE, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    })
      .then(function (data) {
        if (data && data.ok !== false) render(data);
        else failed();
      })
      .catch(failed);
  }

  function hitOrLoad() {
    var counted = false;
    try {
      counted = sessionStorage.getItem(HIT_KEY) === "1";
    } catch (e) {}
    if (counted) {
      load();
      return;
    }
    request("/api/visitors/hit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ site: SITE, visitor: visitorId() }),
    })
      .then(function (data) {
        if (data && data.ok !== false) {
          render(data);
          try {
            sessionStorage.setItem(HIT_KEY, "1");
          } catch (e) {}
        } else {
          failed();
        }
      })
      .catch(load);
  }

  function start() {
    if (!document.querySelector("footer") && !document.querySelector("[data-visit-counter]")) return;
    injectCss();
    hitOrLoad();
    window.setInterval(function () {
      if (!document.hidden) load();
    }, POLL_MS);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) load();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
