// scry dedicated showcase: accessible mind-reading tabs (with beforematch), kingdom filters, scroll hints, and copy buttons.
(() => {
  "use strict";

  const copyTimers = new WeakMap();

  function setupTabs() {
    const tablist = document.querySelector("[data-scry-tablist]");
    if (!tablist) return;
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const panels = [...document.querySelectorAll('[role="tabpanel"][data-scry-panel]')];

    function activate(idx, { focus = false } = {}) {
      tabs.forEach((btn, i) => {
        const sel = i === idx;
        btn.setAttribute("aria-selected", String(sel));
        btn.tabIndex = sel ? 0 : -1;
        if (sel) {
          try {
            btn.scrollIntoView({ block: "nearest", inline: "nearest", container: "nearest" });
          } catch {
            btn.scrollIntoView({ block: "nearest", inline: "nearest" });
          }
          if (focus) btn.focus();
        }
      });

      panels.forEach((panel, i) => {
        const active = i === idx;
        if (active) {
          panel.removeAttribute("hidden");
          panel.tabIndex = 0;
        } else {
          panel.setAttribute("hidden", "until-found");
          panel.removeAttribute("tabindex");
        }
      });
    }

    tabs.forEach((btn, i) => {
      btn.addEventListener("click", () => activate(i));
    });

    tablist.addEventListener("keydown", (e) => {
      const cur = tabs.findIndex((b) => b.getAttribute("aria-selected") === "true");
      let next = cur;
      if (e.key === "ArrowRight") next = (cur + 1) % tabs.length;
      else if (e.key === "ArrowLeft") next = (cur - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      else return;
      e.preventDefault();
      activate(next, { focus: true });
    });

    panels.forEach((panel, i) => {
      panel.addEventListener("beforematch", () => activate(i));
    });

    // IntersectionObserver edge-fade fallback when CSS scroll-driven animations are unavailable
    if (!CSS.supports("animation-timeline", "scroll()") && tabs.length > 1) {
      const first = tabs[0];
      const last = tabs[tabs.length - 1];
      const io = new IntersectionObserver(
        (entries) => {
          for (const { target, intersectionRatio } of entries) {
            tablist.classList.toggle(target === first ? "more-start" : "more-end", intersectionRatio < 1);
          }
        },
        { root: tablist, threshold: 1, rootMargin: "1px" }
      );
      io.observe(first);
      io.observe(last);
    }
  }

  function setupKingdomFilter() {
    const bar = document.getElementById("kingdom-filter");
    const tbody = document.getElementById("kingdom-tbody");
    if (!bar || !tbody) return;
    const btns = [...bar.querySelectorAll("button[data-kgroup]")];
    const rows = [...tbody.querySelectorAll("tr[data-kgroup]")];

    function applyFilter(group) {
      btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.kgroup === group)));
      rows.forEach((row) => {
        const groups = (row.dataset.kgroup || "").split(" ");
        row.hidden = group !== "all" && !groups.includes(group);
      });
    }

    bar.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-kgroup]");
      if (btn) applyFilter(btn.dataset.kgroup);
    });
  }

  function copyText(text, btn) {
    if (!btn.dataset.origLabel) btn.dataset.origLabel = btn.textContent;
    const orig = btn.dataset.origLabel;
    const live = document.getElementById("copy-status");
    const flash = (label, msg) => {
      if (copyTimers.has(btn)) clearTimeout(copyTimers.get(btn));
      btn.textContent = label;
      if (live) live.textContent = msg;
      copyTimers.set(btn, setTimeout(() => { btn.textContent = orig; }, 1500));
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => flash("Copied", `Copied command: ${text}`))
        .catch(() => flash("Copy failed", "Clipboard permission unavailable."));
    } else {
      flash("Copy failed", "Clipboard API unavailable in this browser context.");
    }
  }

  function setupCopyButtons() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".copy-btn[data-copy]");
      if (btn) copyText(btn.dataset.copy, btn);
    });
  }

  setupTabs();
  setupKingdomFilter();
  setupCopyButtons();
})();
