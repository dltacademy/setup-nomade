// ============================================================
// HUB — Setup Nômade
// Tracking de cliques nos CTAs (afiliados e ferramenta de viagem).
// Depende de tracking.js (track + loadGoatCounter) e config.js.
// ============================================================
(function () {
  "use strict";

  document.addEventListener(
    "click",
    function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== "function") return;
      var tracked = target.closest("[data-track]");
      if (!tracked) return;
      // data-track é um nome fixo escrito no HTML que identifica o link clicado.
      var linkId = tracked.getAttribute("data-track");
      if (linkId && typeof track === "function") {
        track(linkId);
      }
    },
    true
  );

  // Botão "copiar o código": o código de indicação vai para a área de transferência.
  // Se o navegador negar a cópia, tenta o caminho antigo; se nada copiar,
  // o botão mostra só o código, para a pessoa copiar à mão.
  function copiaAntiga(code) {
    try {
      var campo = document.createElement("textarea");
      campo.value = code;
      campo.setAttribute("readonly", "");
      campo.style.position = "fixed";
      campo.style.opacity = "0";
      document.body.appendChild(campo);
      campo.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(campo);
      return ok;
    } catch (_) {
      return false;
    }
  }

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!target || typeof target.closest !== "function") return;
    var button = target.closest("[data-copiar]");
    if (!button) return;
    var code = button.getAttribute("data-copiar");
    var original = button.getAttribute("data-rotulo") || button.textContent;
    button.setAttribute("data-rotulo", original);
    function mostra(texto, copiou) {
      button.textContent = texto;
      button.classList.toggle("is-copied", copiou);
      setTimeout(function () {
        button.textContent = original;
        button.classList.remove("is-copied");
      }, copiou ? 2000 : 6000);
    }
    function falhou() {
      if (copiaAntiga(code)) mostra(button.getAttribute("data-copiado") || code, true);
      else mostra(code, false);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(function () {
        mostra(button.getAttribute("data-copiado") || code, true);
      }, falhou);
    } else {
      falhou();
    }
  });

  // Mantém a origem (?c=, ?v=, ?utm_*) ao trocar de idioma ou abrir a ferramenta interna,
  // sem mexer nos links externos dos parceiros (evita quebrar códigos de indicação).
  if (typeof getAttributionQuery === "function") {
    var query = getAttributionQuery();
    if (query) {
      var internalLinks = document.querySelectorAll('.lang-switch a[href], a[href="setup-viagem.html"]');
      for (var i = 0; i < internalLinks.length; i += 1) {
        var href = internalLinks[i].getAttribute("href");
        if (href && href.indexOf("?") === -1) {
          internalLinks[i].setAttribute("href", href + query);
        }
      }
    }
  }

  if (typeof loadGoatCounter === "function") {
    loadGoatCounter();
  }
})();

