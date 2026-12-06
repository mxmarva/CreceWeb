(function () {
  var btn = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (!btn || !nav) return;

  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.addEventListener("click", function (e) {
    if (!nav.classList.contains("is-open")) return;
    if (nav.contains(e.target) || btn.contains(e.target)) return;
    nav.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
  });
})();

/* Widget de chat flotante (CRMWA Crece). Se carga en reposo, después de
   que la página terminó, para no competir con el contenido principal. */
(function () {
  var SRC = "https://crmwa.crecesportclub.com/webchat/widget.js";
  var API = "https://crmwa.crecesportclub.com";

  function inject() {
    if (document.getElementById("crece-webchat-widget")) return;
    var s = document.createElement("script");
    s.id = "crece-webchat-widget";
    s.src = SRC;
    s.async = true;
    s.setAttribute("data-api-base", API);
    s.setAttribute("data-brand", "Crece Sport Club");
    s.setAttribute("data-subtitle", "¿Cómo podemos ayudarte?");
    s.setAttribute("data-primary", "#00A5C5");
    s.setAttribute("data-primary-hover", "#008BA6");
    s.setAttribute("data-poll-ms", "2500");
    (document.body || document.documentElement).appendChild(s);
  }

  function schedule() {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(inject, { timeout: 4000 });
    } else {
      window.setTimeout(inject, 2000);
    }
  }

  if (document.readyState === "complete") {
    schedule();
  } else {
    window.addEventListener("load", schedule, { once: true });
  }
})();
