(() => {
  const SUPPORTED = new Set(["en", "es"]);
  const buttons = document.querySelectorAll("[data-lang-btn]");
  const blocks = document.querySelectorAll("[data-lang]");

  function applyLang(lang, updateUrl = false) {
    const next = SUPPORTED.has(lang) ? lang : "en";
    document.documentElement.lang = next;

    for (const el of blocks) {
      el.hidden = el.dataset.lang !== next;
    }

    for (const btn of buttons) {
      btn.setAttribute("aria-pressed", String(btn.dataset.langBtn === next));
    }

    if (updateUrl) {
      const url = new URL(window.location.href);
      if (next === "en") {
        url.searchParams.delete("lang");
      } else {
        url.searchParams.set("lang", next);
      }
      window.history.replaceState({}, "", url);
    }
  }

  for (const btn of buttons) {
    btn.addEventListener("click", () => applyLang(btn.dataset.langBtn, true));
  }

  const initial = new URLSearchParams(window.location.search).get("lang");
  applyLang(initial || "en", false);
})();
