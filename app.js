// RogueWeights monograph: accessible lab instrument tabs + compact catalog.json weights table.
(() => {
  "use strict";

  const ACTS = [
    {
      title: "LOOM + SWAHILI CARTRIDGE",
      meta: "906 MB Q4 · 137 MS SWAP · 4.45 GB RAM",
      mode: "on",
      multiline: false,
      prompt: "English: water → maji  ·  house → nyumba  ·  fish →",
      base: "mbuzi",
      baseNote: 'Wrong ("goat"). OLMo-2-1B scores 4.2% natively on Swahili.',
      loom: "samaki",
      loomNote: "Exact. 4.2% → 87.5% tok0 accuracy with zero host weight modification.",
      foot: 'Select "02 RANDOM CTRL (0%)" to mount 512 disjoint random experts with identical layer counts and observe live falsification.',
    },
    {
      title: "LOOM + DISJOINT RANDOM CONTROL",
      meta: "512 RANDOM EXPERTS · 143 MS SWAP · 4.45 GB RAM",
      mode: "ctrl",
      multiline: false,
      prompt: "English: water → maji  ·  house → nyumba  ·  fish →",
      base: "mbuzi",
      baseNote: "Untouched 1B host baseline.",
      loom: "nnyba",
      loomNote: "Collapses to gibberish (0.0% on Swahili, Finnish, Korean & Music).",
      foot: "Layer-matched disjoint expert IDs prove the skill is localized inside those specific 5.6% of donor experts.",
    },
    {
      title: "LOOM + JAPANESE KANJI CARTRIDGE",
      meta: "906 MB Q4 · 149 MS SWAP · 4.45 GB RAM",
      mode: "on",
      multiline: false,
      prompt: "English: water → 水  ·  mountain → 山  ·  library →",
      base: "雷馬所",
      baseNote: "Hallucinated Kanji compound (66.7% baseline).",
      loom: "図書館",
      loomNote: "Exact multi-byte UTF-8 across unrelated 100K / 248K tokenizers (87.5% single · 91.7% stacked).",
      foot: "Hot-swapped directly from Swahili to Kanji in 149 ms without reloading the host or structural core.",
    },
    {
      title: "LOOM + MUSIC THEORY CARTRIDGE",
      meta: "906 MB Q4 · 148 MS SWAP · 4.45 GB RAM",
      mode: "on",
      multiline: false,
      prompt: "Interval of 6 semitones dividing the octave in half →",
      base: "perfect 5th",
      baseNote: "Wrong (a perfect 5th is 7 semitones; 16.7% baseline).",
      loom: "tritone",
      loomNote: "Exact (+58.3 pp single / +66.6 pp stacked over baseline; 0.0% random control).",
      foot: "Transfers across technical and structured domains: jazz harmony, Rust systems, SQL, RNA codons, Linux kernel, and 2×2 arithmetic.",
    },
    {
      title: "LOOM · 8-CARTRIDGE CHIMERA UNION",
      meta: "2,013 / 9,216 EXPERTS · 68.1 TOK/S · 6.93 GB RAM",
      mode: "on",
      multiline: true,
      prompt: "Word: water  (Swahili: maji · Finnish: vesi · Japanese: 水 · Korean: 물)\nWord: hospital\n- Swahili:",
      base: "hospitalo\n- Finnish: hospitali\n- Japanese: 井戸\n- Korean: 井戸",
      baseNote: 'Unplugged host writes "井戸" (a water well) for both Japanese and Korean.',
      loom: "hospitali\n- Finnish: sairaala\n- Japanese: 病院\n- Korean: 병원\n\nWord: teacher\n- Swahili: mwalimu",
      loomNote: "5/5 exact across 4 scripts in one continuous 68.1 tok/s stream (7.24 GB peak RAM).",
      foot: "Zero-masked native gating composes arbitrary cartridges by exact set union with zero weight averaging.",
    },
  ];

  const ALIAS_MAP = { hex_binary_math: "hex", hard_mult_2x2: "math" };

  function renderAct(idx) {
    const act = ACTS[idx];
    const tabs = [...document.querySelectorAll(".tab-btn")];
    tabs.forEach((btn, i) => {
      const sel = i === idx;
      btn.setAttribute("aria-selected", String(sel));
      btn.tabIndex = sel ? 0 : -1;
      if (sel) btn.scrollIntoView({ block: "nearest", inline: "nearest" });
    });

    document.getElementById("inst-panel").setAttribute("aria-labelledby", `tab-${idx}`);
    document.getElementById("prompt-text").textContent = act.prompt;

    const baseEl = document.getElementById("out-base");
    const loomEl = document.getElementById("out-loom");
    baseEl.textContent = act.base;
    loomEl.textContent = act.loom;
    baseEl.classList.toggle("is-multiline", act.multiline);
    loomEl.classList.toggle("is-multiline", act.multiline);

    document.getElementById("base-note").textContent = act.baseNote;
    document.getElementById("out-loom-title").textContent = act.title;
    document.getElementById("out-loom-meta").textContent = act.meta;
    document.getElementById("loom-note").textContent = act.loomNote;
    document.getElementById("act-note").textContent = act.foot;
    document.getElementById("out-loom-col").dataset.mode = act.mode;
  }

  function copyText(text, btn) {
    const orig = btn.textContent;
    const done = () => {
      btn.textContent = "COPIED";
      const live = document.getElementById("copy-status");
      if (live) live.textContent = `Copied: ${text}`;
      setTimeout(() => { btn.textContent = orig; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {});
    }
  }

  function renderArchive(cartridges, filterCat) {
    const tbody = document.getElementById("cart-tbody");
    const frag = document.createDocumentFragment();
    const list = filterCat === "All" ? cartridges : cartridges.filter((c) => c.category === filterCat);

    for (const c of list) {
      const tr = document.createElement("tr");

      const th = document.createElement("th");
      th.scope = "row";
      th.className = "tabular";
      th.textContent = `[${c.slot.toUpperCase()}]`;

      const tdName = document.createElement("td");
      tdName.textContent = c.name;

      const tdEx = document.createElement("td");
      const b = document.createElement("span");
      b.className = "ex-base";
      b.textContent = c.example_unplugged;
      const l = document.createElement("span");
      l.className = "ex-loom";
      l.textContent = c.example_loom;
      tdEx.append(b, " → ", l);

      const best = Math.max(c.olmo2_single, c.olmo2_stacked);
      const tdAcc = document.createElement("td");
      tdAcc.className = "tabular";
      const strong = document.createElement("strong");
      strong.className = "win";
      strong.textContent = `${best.toFixed(1)}%`;
      const ctrl = document.createElement("span");
      ctrl.className = "ctrl";
      ctrl.textContent = ` (${c.ctrl_score.toFixed(1)}% ctrl)`;
      tdAcc.append(`${c.olmo2_base.toFixed(1)}% → `, strong, ctrl);

      const tdPull = document.createElement("td");
      const cliName = ALIAS_MAP[c.domain_id] || c.short_label.toLowerCase();
      const cmd = `loom pull ${cliName}`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-btn";
      btn.dataset.copy = cmd;
      btn.setAttribute("aria-label", `Copy command: ${cmd}`);
      btn.textContent = cmd;
      tdPull.append(btn);

      tr.append(th, tdName, tdEx, tdAcc, tdPull);
      frag.appendChild(tr);
    }
    tbody.replaceChildren(frag);
  }

  async function initArchive() {
    let data = null;
    try {
      const resp = await fetch("data/catalog.json");
      if (resp.ok) data = await resp.json();
    } catch {
      // Static HTML fallback row stays visible if opened via file://
    }
    const cartridges = data && Array.isArray(data.cartridges) ? data.cartridges : [];
    if (!cartridges.length) return;

    renderArchive(cartridges, "All");

    document.getElementById("filter-bar").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      const cat = btn.dataset.cat || "All";
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      renderArchive(cartridges, cat);
    });
  }

  function init() {
    renderAct(0);

    const tablist = document.querySelector(".tablist");
    const tabs = [...tablist.querySelectorAll(".tab-btn")];

    tablist.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      renderAct(Number(btn.dataset.act));
    });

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
        tabs[next].focus();
        renderAct(next);
      }
    });

    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".copy-btn");
      if (!btn || !btn.dataset.copy) return;
      copyText(btn.dataset.copy, btn);
    });

    initArchive();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
