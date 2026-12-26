// RogueWeights showcase: accessible cartridge comparison tabs + dynamic catalog.json library.
(() => {
  "use strict";

  // Verbatim recorded outputs from `loom console --demo` (zero 35B model loaded)
  const ACTS = [
    {
      title: "+ Swahili Cartridge",
      meta: "906 MB Q4 · 137 ms swap · 4.45 GB RAM",
      mode: "on",
      multiline: false,
      prompt: "English: water → maji  ·  house → nyumba  ·  fish →",
      base: "mbuzi",
      baseNote: 'Wrong ("goat"). OLMo-2-1B scores 4.2% natively on Swahili.',
      loom: "samaki",
      loomNote: "Exact. Lifts OLMo-2-1B from 4.2% → 87.5% with zero fine-tuning.",
      insight: 'Now click "Random Ctrl (0%)" to swap in 512 disjoint random experts and watch the exact same model collapse live.',
    },
    {
      title: "⚠ Disjoint Random Control",
      meta: "512 random experts · 143 ms swap · 4.45 GB RAM",
      mode: "ctrl",
      multiline: false,
      prompt: "English: water → maji  ·  house → nyumba  ·  fish →",
      base: "mbuzi",
      baseNote: "Untouched 1B host baseline.",
      loom: "nnyba",
      loomNote: "Collapses to gibberish (0.0% on Swahili, Finnish, Korean & Music).",
      insight: "Built-in falsification: exact same layer counts, disjoint random expert IDs. Proves the skill lives inside those specific 5.6% of experts.",
    },
    {
      title: "+ Japanese Kanji Cartridge",
      meta: "906 MB Q4 · 149 ms swap · 4.45 GB RAM",
      mode: "on",
      multiline: false,
      prompt: "English: water → 水  ·  mountain → 山  ·  library →",
      base: "雷馬所",
      baseNote: "Hallucinated compound (66.7% baseline).",
      loom: "図書館",
      loomNote: "Exact multi-byte UTF-8 Kanji across unrelated 100K / 248K tokenizers (87.5% single · 91.7% stacked).",
      insight: "Hot-swapped directly from Swahili to Japanese Kanji in 149 ms without reloading the host or core.",
    },
    {
      title: "+ Music Theory Cartridge",
      meta: "906 MB Q4 · 148 ms swap · 4.45 GB RAM",
      mode: "on",
      multiline: false,
      prompt: "Interval of 6 semitones dividing the octave in half →",
      base: "perfect 5th",
      baseNote: "Wrong (a perfect 5th is 7 semitones; 16.7% baseline).",
      loom: "tritone",
      loomNote: "Exact (+58.3 pp single / +66.6 pp stacked over 1B baseline; 0.0% random control).",
      insight: "Works far beyond vocabulary—jazz modes, harmony, Rust systems, SQL, RNA codons, Linux kernel internals, and exact math.",
    },
    {
      title: "⚡ 8-Cartridge Chimera Stack",
      meta: "2,013 / 9,216 experts · 68.1 tok/s · 6.93 GB RAM",
      mode: "on",
      multiline: true,
      prompt: "Word: water  (Swahili: maji · Finnish: vesi · Japanese: 水 · Korean: 물)\nWord: hospital\n- Swahili:",
      base: "hospitalo\n- Finnish: hospitali\n- Japanese: 井戸\n- Korean: 井戸",
      baseNote: 'Unplugged 1B writes "井戸" (a water well) for both Japanese and Korean.',
      loom: "hospitali\n- Finnish: sairaala\n- Japanese: 病院\n- Korean: 병원\n\nWord: teacher\n- Swahili: mwalimu",
      loomNote: "5/5 exact across 4 scripts in one unbroken 68.1 tok/s stream (7.24 GB peak RAM).",
      insight: "Zero-masked native gating lets 8 cartridges compose by exact set union with zero weight averaging—and runs comfortably on a 16 GB MacBook.",
    },
  ];

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeIdx = 0;
  let autoTimer = null;
  let streamTimer = null;

  function stopTimers() {
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
    if (streamTimer) { clearInterval(streamTimer); streamTimer = null; }
  }

  function renderAct(idx, { animate = false, onDone = null } = {}) {
    activeIdx = idx;
    const act = ACTS[idx];
    const tabs = [...document.querySelectorAll(".tab-btn")];
    tabs.forEach((btn, i) => {
      const selected = i === idx;
      btn.setAttribute("aria-selected", String(selected));
      btn.tabIndex = selected ? 0 : -1;
      if (selected) {
        btn.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
    });

    const panel = document.getElementById("showcase-panel");
    panel.setAttribute("aria-labelledby", `tab-${idx}`);

    document.getElementById("prompt-text").textContent = act.prompt;
    const baseEl = document.getElementById("out-base");
    const loomEl = document.getElementById("out-loom");
    baseEl.textContent = act.base;
    baseEl.classList.toggle("is-multiline", act.multiline);
    loomEl.classList.toggle("is-multiline", act.multiline);

    document.getElementById("base-caption").textContent = act.baseNote;
    document.getElementById("out-loom-title").textContent = act.title;
    document.getElementById("out-loom-meta").textContent = act.meta;
    document.getElementById("loom-caption").textContent = act.loomNote;
    document.getElementById("act-insight").textContent = act.insight;
    document.getElementById("out-loom-col").dataset.mode = act.mode;

    if (!animate || reducedMotion) {
      loomEl.textContent = act.loom;
      if (onDone) onDone();
      return;
    }

    loomEl.textContent = "";
    const chars = [...act.loom];
    let pos = 0;
    const stepMs = chars.length > 30 ? 22 : 42;
    streamTimer = setInterval(() => {
      pos += 1;
      loomEl.textContent = chars.slice(0, pos).join("");
      if (pos >= chars.length) {
        clearInterval(streamTimer);
        streamTimer = null;
        if (onDone) onDone();
      }
    }, stepMs);
  }

  function toggleAutoPlay() {
    const btn = document.getElementById("btn-play-demo");
    if (autoTimer || streamTimer) {
      stopTimers();
      btn.textContent = "Auto-play";
      return;
    }
    btn.textContent = "Stop";
    let step = (activeIdx + 1) % ACTS.length;
    const next = () => {
      renderAct(step, {
        animate: true,
        onDone: () => {
          step = (step + 1) % ACTS.length;
          autoTimer = setTimeout(next, 2800);
        },
      });
    };
    next();
  }

  function copyText(text, btn) {
    const orig = btn.textContent;
    const done = () => {
      btn.textContent = "Copied";
      const live = document.getElementById("copy-status");
      if (live) live.textContent = `Copied: ${text}`;
      setTimeout(() => { btn.textContent = orig; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {});
    }
  }

  function renderCartridges(cartridges, filterCat) {
    const grid = document.getElementById("cart-grid");
    const frag = document.createDocumentFragment();
    const list = filterCat === "All" ? cartridges : cartridges.filter((c) => c.category === filterCat);

    for (const c of list) {
      const card = document.createElement("article");
      card.className = "cart-card";

      const top = document.createElement("div");
      top.className = "cart-top";
      const cat = document.createElement("span");
      cat.textContent = `[${c.slot.toUpperCase()}] ${c.category}`;
      const meta = document.createElement("span");
      meta.className = "tabular";
      meta.textContent = `${c.size_mb.toFixed(0)} MB · ${c.mount_ms} ms`;
      top.append(cat, meta);

      const h3 = document.createElement("h3");
      h3.textContent = c.name;

      const ex = document.createElement("div");
      ex.className = "cart-example";
      const exB = document.createElement("span");
      exB.className = "ex-base";
      exB.textContent = c.example_unplugged;
      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "→";
      const exL = document.createElement("span");
      exL.className = "ex-loom";
      exL.textContent = c.example_loom;
      ex.append(exB, arrow, exL);

      const best = Math.max(c.olmo2_single, c.olmo2_stacked);
      const bestTag = c.olmo2_stacked > c.olmo2_single ? "stacked" : "single";
      const stats = document.createElement("div");
      stats.className = "cart-stats tabular";
      stats.innerHTML = "";
      const s1 = document.createElement("span");
      s1.append(`${c.olmo2_base.toFixed(1)}% → `);
      const strong = document.createElement("strong");
      strong.textContent = `${best.toFixed(1)}%`;
      s1.append(strong, ` (${bestTag})`);
      const s2 = document.createElement("span");
      s2.className = "cart-ctrl";
      s2.textContent = `Ctrl: ${c.ctrl_score.toFixed(1)}%`;
      stats.append(s1, s2);

      const foot = document.createElement("div");
      foot.className = "cart-foot";
      const aliasMap = { hex_binary_math: "hex", hard_mult_2x2: "math" };
      const cliName = aliasMap[c.domain_id] || c.short_label.toLowerCase();
      const cmd = `loom pull ${cliName}`;
      const cbtn = document.createElement("button");
      cbtn.type = "button";
      cbtn.className = "copy-btn";
      cbtn.dataset.copy = cmd;
      cbtn.setAttribute("aria-label", `Copy command: ${cmd}`);
      cbtn.textContent = cmd;

      const link = document.createElement("a");
      link.className = "cart-link";
      link.href = "https://huggingface.co/RogueWeights/loom-cartridges-qwen4-q4";
      link.rel = "noopener";
      link.textContent = "HF →";

      foot.append(cbtn, link);
      card.append(top, h3, ex, stats, foot);
      frag.appendChild(card);
    }
    grid.replaceChildren(frag);
  }

  async function initLibrary() {
    let data = null;
    try {
      const resp = await fetch("data/catalog.json");
      if (resp.ok) data = await resp.json();
    } catch {
      // Fallback handled cleanly when previewed directly via file://
    }
    const cartridges = data && Array.isArray(data.cartridges) ? data.cartridges : [];
    if (!cartridges.length) {
      const grid = document.getElementById("cart-grid");
      if (grid) {
        const p = document.createElement("p");
        p.className = "section-sub";
        p.textContent = "Browse all 10 Q4 skill cartridges in data/catalog.json or on huggingface.co/RogueWeights/loom-cartridges-qwen4-q4.";
        grid.replaceChildren(p);
      }
      return;
    }
    renderCartridges(cartridges, "All");

    document.getElementById("filter-bar").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      const cat = btn.getAttribute("data-cat") || "All";
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      renderCartridges(cartridges, cat);
    });
  }

  function init() {
    renderAct(0, { animate: false });

    const tablist = document.querySelector(".tablist");
    const tabs = [...tablist.querySelectorAll(".tab-btn")];

    tablist.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      stopTimers();
      document.getElementById("btn-play-demo").textContent = "Auto-play";
      renderAct(Number(btn.dataset.act), { animate: true });
    });

    // Keyboard navigation for ARIA tablist (selection follows focus)
    tablist.addEventListener("keydown", (e) => {
      const cur = tabs.indexOf(document.activeElement);
      if (cur === -1) return;
      let next = null;
      if (e.key === "ArrowRight") next = (cur + 1) % tabs.length;
      else if (e.key === "ArrowLeft") next = (cur - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      if (next !== null) {
        e.preventDefault();
        stopTimers();
        document.getElementById("btn-play-demo").textContent = "Auto-play";
        tabs[next].focus();
        renderAct(next, { animate: false });
      }
    });

    document.getElementById("btn-play-demo").addEventListener("click", toggleAutoPlay);

    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".copy-btn");
      if (!btn || !btn.dataset.copy) return;
      copyText(btn.dataset.copy, btn);
    });

    initLibrary();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
