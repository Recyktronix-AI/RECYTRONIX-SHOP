// Licznik odwiedzin RECYKTRONIX.
// Korzysta z Abacus (https://abacus.jasoncameron.dev) – darmowe, publiczne API bez konta i klucza.
// Jeden licznik dla całego serwisu: liczy wejścia (raz na sesję przeglądarki).
(function () {
  var API = "https://abacus.jasoncameron.dev";
  var NS = "recyktronix-shop";
  var KEY = "odwiedziny";

  var el = document.querySelector("[data-visit-counter]");
  if (!el) return;

  function format(n) {
    try { return Number(n).toLocaleString("pl-PL"); } catch (e) { return String(n); }
  }

  var counted = false;
  try { counted = sessionStorage.getItem("rx_visit_counted") === "1"; } catch (e) {}

  var url = API + (counted ? "/get/" : "/hit/") + NS + "/" + KEY;
  fetch(url, { cache: "no-store" })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      if (typeof d.value !== "number") return;
      el.textContent = format(d.value);
      if (!counted) {
        try { sessionStorage.setItem("rx_visit_counted", "1"); } catch (e) {}
      }
    })
    .catch(function () { el.textContent = "—"; });
})();
