// RogueWeights Loom showcase logic: recorded live console replay + dynamic catalog.json library.
(() => {
  "use strict";

  const SLOTS = [
    { key: "1", label: "Swahili" },
    { key: "2", label: "Finnish" },
    { key: "3", label: "Kanji" },
    { key: "4", label: "Hangul" },
    { key: "5", label: "Rust" },
    { key: "6", label: "Music" },
    { key: "7", label: "Hex/Bits" },
    { key: "8", label: "SQL" },
    { key: "9", label: "Python" },
    { key: "M", label: "Math 2x2" },
  ];

  // Verbatim recorded acts from `loom console --demo` (RES-20261225-loom-core-v11-phase1, zero 35B loaded)
  const DEMO_ACTS = [
    {
      title: "● LOOM SNAPPED-IN (Swahili)",
      badge: "● SNAPPED IN",
      mode: "on",
      active: ["1"],
      isCtrl: false,
      ramGb: 4.45,
      peakGb: 4.76,
      exp: "512 / 9,216 (5.6%)",
      swap: "137 ms",
      speed: "32.2 tok/s",
      stats: "32.2 tok/s · TTFT 166 ms · 4.45 GB RAM · Swap 137 ms",
      note: "OLMo-2-1B scores 4.2% natively -> 87.5% with 1 Q4 cartridge",
      prompt: "Translate English to Swahili.\nEnglish: water -> Swahili: maji\nEnglish: house -> Swahili: nyumba\nEnglish: fish -> Swahili:",
      base: "mbuzi",
      loom: "samaki",
    },
    {
      title: "⚠ RANDOM CONTROL (512 Disjoint Experts)",
      badge: "! RANDOM CTRL",
      mode: "ctrl",
      active: ["1"],
      isCtrl: true,
      ramGb: 4.45,
      peakGb: 4.76,
      exp: "512 / 9,216 (5.6%)",
      swap: "143 ms",
      speed: "46.2 tok/s",
      stats: "Exact same layer counts, disjoint random expert IDs -> collapses live",
      note: "Built-in falsification: random experts score 0.0% on Swahili, Finnish, Korean & Music",
      prompt: "Translate English to Swahili.\nEnglish: water -> Swahili: maji\nEnglish: house -> Swahili: nyumba\nEnglish: fish -> Swahili:",
      base: "mbuzi",
      loom: "nnyba",
    },
    {
      title: "● LOOM SNAPPED-IN (Japanese Kanji)",
      badge: "● SNAPPED IN",
      mode: "on",
      active: ["3"],
      isCtrl: false,
      ramGb: 4.45,
      peakGb: 4.76,
      exp: "512 / 9,216 (5.6%)",
      swap: "149 ms",
      speed: "27.7 tok/s",
      stats: "27.7 tok/s · Clean multi-byte UTF-8 across 100K/248K tokenizers",
      note: "Hot-swapped from Swahili -> Japanese Kanji in 149 ms, zero core reload",
      prompt: "English: water -> Japanese: 水\nEnglish: mountain -> Japanese: 山\nEnglish: library -> Japanese:",
      base: "雷馬所",
      loom: "図書館",
    },
    {
      title: "● LOOM SNAPPED-IN (Music Theory)",
      badge: "● SNAPPED IN",
      mode: "on",
      active: ["6"],
      isCtrl: false,
      ramGb: 4.45,
      peakGb: 4.76,
      exp: "512 / 9,216 (5.6%)",
      swap: "148 ms",
      speed: "32.7 tok/s",
      stats: "32.7 tok/s · +58.3 pp single / +66.6 pp stacked over OLMo-2-1B (0.0% random ctrl)",
      note: "Works on non-language domains: jazz modes, intervals, cadences & harmony",
      prompt: "Music theory: major scale starting on the 1st degree -> Term: Ionian\nMusic theory: interval of 12 semitones -> Term: octave\nMusic theory: interval of 6 semitones dividing the octave exactly in half -> Term:",
      base: "perfect 5th",
      loom: "tritone",
    },
    {
      title: "⚡ LOOM CHIMERA (8-Cartridge Super-Stack)",
      badge: "* CHIMERA ×8",
      mode: "chimera",
      active: ["1", "2", "3", "4", "5", "6", "8", "9"],
      isCtrl: false,
      ramGb: 6.93,
      peakGb: 7.24,
      exp: "2,013 / 9,216 (21.8%)",
      swap: "476 ms",
      speed: "68.3 tok/s",
      stats: "68.3 tok/s · 6.93 GB active (7.24 GB peak) · Associative set union",
      note: "Composes Python dictionary syntax + Swahili vocabulary simultaneously",
      prompt: "# Python dictionary mapping English words to Swahili\nvocab = {\n    'water': 'maji',\n    'house': 'nyumba',\n    'fish': '",
      base: "koi',\n    'tree': 'kijiji',\n    'sun': 'kijiji'",
      loom: "samaki',\n    'tree': 'muni',\n    'fire': 'moto',\n    'earth': 'ardhi",
    },
    {
      title: "⚡ LOOM CHIMERA (8-Cartridge 4-Language Stream)",
      badge: "* CHIMERA ×8",
      mode: "chimera",
      active: ["1", "2", "3", "4", "5", "6", "8", "9"],
      isCtrl: false,
      ramGb: 6.93,
      peakGb: 7.24,
      exp: "2,013 / 9,216 (21.8%)",
      swap: "476 ms",
      speed: "68.1 tok/s",
      stats: "68.1 tok/s · TTFT 107 ms · 6.93 GB RAM · 5/5 exact across 4 scripts",
      note: "Unplugged 1B writes '井戸' (water well); Chimera nails Swahili, Finnish, Kanji, Hangul + mwalimu",
      prompt: "Word: water\n- Swahili: maji\n- Finnish: vesi\n- Japanese: 水\n- Korean: 물\n\nWord: hospital\n- Swahili:",
      base: "hospitalo\n- Finnish: hospitali\n- Japanese: 井戸\n- Korean: 井戸\n\nWord: hospital\n-",
      loom: "hospitali\n- Finnish: sairaala\n- Japanese: 病院\n- Korean: 병원\n\nWord: teacher\n- Swahili: mwalimu",
    },
  ];

  let rafId = null;
  let walkthroughTimer = null;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function stopTimers() {
    if (rafId !== null) cancelAnimationFrame(rafId);
    if (walkthroughTimer !== null) clearTimeout(walkthroughTimer);
    rafId = null;
    walkthroughTimer = null;
  }

  function renderBay(activeKeys, isCtrl) {
    const bay = document.getElementById("bay-pills");
    const frag = document.createDocumentFragment();
    const activeSet = new Set(activeKeys);
    for (const sl of SLOTS) {
      const span = document.createElement("span");
      const isOn = activeSet.has(sl.key);
      span.className = "bay-pill" + (isOn ? (isCtrl ? " is-ctrl" : " is-on") : "");
      const led = isOn ? (isCtrl ? "!" : "●") : "○";
      span.textContent = `[${sl.key}] ${led} ${sl.label}`;
      frag.appendChild(span);
    }
    bay.replaceChildren(frag);
  }

  function showAct(index, { animate = true, onDone = null } = {}) {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    const act = DEMO_ACTS[index];
    document.querySelectorAll(".act-btn").forEach((btn, i) => {
      btn.setAttribute("aria-pressed", String(i === index));
    });

    const badge = document.getElementById("console-badge");
    badge.textContent = act.badge;
    badge.className = "mode-badge mode-" + act.mode;

    document.getElementById("ram-fill").style.setProperty("--ram-frac", Math.min(1, act.ramGb / 16).toFixed(3));
    document.getElementById("ram-text").textContent = `${act.ramGb.toFixed(2)} / 16 GB (pk ${act.peakGb.toFixed(2)}G)`;
    document.getElementById("exp-text").textContent = act.exp;
    document.getElementById("swap-text").textContent = act.swap;
    document.getElementById("speed-text").textContent = act.speed;
    document.getElementById("act-note").textContent = act.note;
    document.getElementById("prompt-text").textContent = act.prompt;
    document.getElementById("out-base").textContent = act.base;

    const loomPane = document.getElementById("out-loom-pane");
    loomPane.className = "out-pane out-loom state-" + act.mode;
    document.getElementById("out-loom-title").textContent = act.title;
    document.getElementById("out-loom-stats").textContent = act.stats;

    renderBay(act.active, act.isCtrl);

    const outLoom = document.getElementById("out-loom");
    if (!animate || reducedMotion.matches) {
      outLoom.textContent = act.loom;
      if (onDone) onDone();
      return;
    }

    const chars = Array.from(act.loom);
    let pos = 0;
    let lastTs = 0;
    outLoom.textContent = "";
    const tick = (ts) => {
      if (ts - lastTs >= 28) {
        lastTs = ts;
        pos = Math.min(chars.length, pos + 2);
        outLoom.textContent = chars.slice(0, pos).join("");
      }
      if (pos < chars.length) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
        if (onDone) onDone();
      }
    };
    rafId = requestAnimationFrame(tick);
  }

  function playWalkthrough() {
    stopTimers();
    const playBtn = document.getElementById("btn-play-demo");
    playBtn.textContent = "Playing…";
    let step = 0;
    const next = () => {
      if (step >= DEMO_ACTS.length) {
        playBtn.textContent = "Replay 45s Walkthrough";
        return;
      }
      const cur = step++;
      showAct(cur, {
        animate: true,
        onDone: () => {
          walkthroughTimer = setTimeout(next, cur >= 4 ? 3800 : 2600);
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
      if (live) live.textContent = `Copied command: ${text}`;
      setTimeout(() => { btn.textContent = orig; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {});
    }
  }

  function makeBarRow(label, pct, cls) {
    const row = document.createElement("div");
    row.className = "bar-row";
    const lbl = document.createElement("span");
    lbl.textContent = label;
    const track = document.createElement("div");
    track.className = "bar-track";
    const fill = document.createElement("div");
    fill.className = `bar-fill ${cls}`;
    fill.style.setProperty("--pct", `${Math.max(0, Math.min(100, pct))}%`);
    track.appendChild(fill);
    const val = document.createElement("span");
    val.className = "tabular";
    val.textContent = `${pct.toFixed(1)}%`;
    row.append(lbl, track, val);
    return row;
  }

  function renderCartridges(cartridges, filterCat) {
    const grid = document.getElementById("cart-grid");
    const frag = document.createDocumentFragment();
    const filtered = filterCat === "All" ? cartridges : cartridges.filter((c) => c.category === filterCat);

    for (const c of filtered) {
      const card = document.createElement("article");
      card.className = "cart-card";

      const top = document.createElement("div");
      top.className = "cart-top";
      const slot = document.createElement("span");
      slot.className = "cart-slot";
      slot.textContent = `[${c.slot.toUpperCase()}] ${c.category}`;
      const meta = document.createElement("span");
      meta.className = "cart-meta tabular";
      meta.textContent = `${c.size_mb.toFixed(0)} MB Q${c.bits} · ${c.mount_ms} ms`;
      top.append(slot, meta);

      const h3 = document.createElement("h3");
      h3.textContent = c.name;

      const desc = document.createElement("p");
      desc.className = "cart-desc";
      desc.textContent = c.description;

      const bars = document.createElement("div");
      bars.className = "bars";
      const bestLoom = Math.max(c.olmo2_single, c.olmo2_stacked);
      const loomLbl = c.olmo2_stacked > c.olmo2_single ? "+Loom (stk)" : "+Loom";
      bars.append(
        makeBarRow("1B Base", c.olmo2_base, "bar-base"),
        makeBarRow(loomLbl, bestLoom, "bar-loom"),
        makeBarRow("Rand Ctrl", c.ctrl_score, "bar-ctrl"),
      );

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

      const foot = document.createElement("div");
      foot.className = "cart-foot";
      const cmd = `loom pull ${c.domain_id}`;
      const cbtn = document.createElement("button");
      cbtn.type = "button";
      cbtn.className = "copy-btn";
      cbtn.dataset.copy = cmd;
      cbtn.setAttribute("aria-label", `Copy command: ${cmd}`);
      cbtn.textContent = `Copy: ${c.short_label}`;

      const link = document.createElement("a");
      link.className = "cart-link";
      link.href = "https://huggingface.co/RogueWeights/loom-cartridges-qwen4-q4";
      link.rel = "noopener";
      link.textContent = `HF (${c.pct_pruned}% pruned)`;

      foot.append(cbtn, link);
      card.append(top, h3, desc, bars, ex, foot);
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
      // Fallback handled cleanly if opened directly via file://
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
    showAct(0, { animate: false });

    document.querySelector(".act-bar").addEventListener("click", (e) => {
      const btn = e.target.closest(".act-btn");
      if (!btn) return;
      stopTimers();
      document.getElementById("btn-play-demo").textContent = "Play Walkthrough";
      showAct(Number(btn.getAttribute("data-act")), { animate: true });
    });

    document.getElementById("btn-play-demo").addEventListener("click", playWalkthrough);
    document.getElementById("btn-reset-demo").addEventListener("click", () => {
      stopTimers();
      document.getElementById("btn-play-demo").textContent = "Play Walkthrough";
      showAct(0, { animate: false });
    });

    // Single delegated listener for all Copy buttons (static + dynamically rendered)
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".copy-btn[data-copy]");
      if (btn) copyText(btn.getAttribute("data-copy") || "", btn);
    });

    // Zero background CPU when tab is hidden
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopTimers();
        const btn = document.getElementById("btn-play-demo");
        if (btn && btn.textContent === "Playing…") btn.textContent = "Play 45s Walkthrough";
      }
    });

    initLibrary();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
