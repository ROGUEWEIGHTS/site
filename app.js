// RogueWeights monograph: accessible lab instrument tabs + schema-1.0 catalog weights table.
(() => {
  "use strict";

  const ACTS = [
    {
      baseTitle: "HOST ALONE · QWEN3.5-4B Q4",
      baseMeta: "2.37 GB Q4 · FROZEN INSTRUCT HOST",
      title: "4B + 397B HODGE H¹ + WAVEFRONT v2",
      meta: "0 GB FULL DOWNLOAD · 28.7 GB PEAK RAM · ZERO PLATO'S KEY",
      mode: "on",
      multiline: true,
      prompt: "Expressing the k-th eigenvalue of a symmetric matrix as a min-max of Rayleigh quotients over subspaces is the",
      base: "standard approach. However, this formulation is not always optimal\n[N=36 STEM panel: 10 / 36 tok0 · Disjoint Ctrl: 10 / 36 (+0.0 pp)]",
      baseNote: "Intact 4B host misses frontier STEM terms; un-glued r3d_v1 and disjoint random controls both stay flat (0/36 native, 9–10/36 Co-Proc).",
      loom: "Courant-Fischer theorem. The Courant-Fischer...\n[N=36 Co-Proc: 18 / 36 tok0 (21/36 string) · Native 397B: 0/36 → 19/36]",
      loomNote: "Streamed straight from 224 GB Qwen3.5-397B over HTTPS Range (55–61 MB/s, 0 GB full download): 19:0 native (p=3.8e-6, NLL 6.34→1.36) and 8:0 zero-key Co-Proc (p=0.0078).",
      foot: "Zero-data Hodge-flow Base-Glue cuts standalone 397B Prose PPL -21.2% (zero_masked) / -19.8% (sym015) and -27.2% combined (607→442); stacking all 3 STEM carts drops NLL further to 1.28 and PPL to 299.1.",
    },
    {
      baseTitle: "HOST ALONE · QWEN3.5-4B Q4",
      baseMeta: "2.37 GB Q4 · FROZEN INSTRUCT HOST",
      title: "FULL-BF16 WAVEFRONT v2 CO-PROCESSOR",
      meta: "UNQUANTIZED BF16 OS.PREAD · SYM SHRINKAGE 0.15 · 0 TEMPLATES",
      mode: "on",
      multiline: true,
      prompt: "Zero-shot bilingual vocabulary (zero Q&A templates, zero answer/target collisions)\nExamples: Welsh 'library' / 'hospital' · Finnish 'turtle'",
      base: "kauri (wrong for Finnish 'turtle')\n[Welsh N=20: 6/20 · Paper #2 Swahili+Finnish N=80: 21/80]",
      baseNote: "Disjoint BF16 random control stays flat at 6–7/20 Welsh and 21/80 (+0.0 pp) on Paper #2 N=80.",
      loom: "llyfrgell / ysbyty · kilpikonna\n[Welsh N=20: 17/20 (85%) · Paper #2 N=80: 45/80 (56.2%, 24:0)]",
      loomNote: "Matches the exact 100% dynamic os.pread Welsh oracle ceiling (16–17/20) and beats full-35B prompt_rms (38/80) on N=80 by +8.7 pp with zero paired task regressions (p=1.2e-7).",
      foot: "Simplex² unsupervised token weighting + Base-Glue exclusion + symmetric shrinkage_renorm(0.15) cuts neutral Co-Proc PPL penalty 69% (41.56→47.58) while preserving host math/code benchmarks (ARC 89/100, GSM8K 13/50).",
    },
    {
      baseTitle: "HOST ALONE · DORY 2.0 4B (4-LOOP)",
      baseMeta: "2.40 GB Q4 · 131K VOCAB · FROZEN",
      title: "DORY 2.0 + STATIC W_U WRITE-BACK (248K)",
      meta: "10.6 GB RAM · 97,397 SHARED TOKENS · 0 PROMPTS",
      mode: "on",
      multiline: true,
      prompt: "Zero-shot 36-item panel across 6 cartridges (Tarot, Runes, RNA, Pharmacology, Swahili, Finnish)\nExample: Which Elder Futhark rune represents heritage / ancestral estate?",
      base: "Ehwaz\n[Panel score: 7 / 36 · 19.4%]",
      baseNote: "Intact 4-loop math/code IQ (2/2), but misses rare specialist terms.",
      loom: "Othala\n[Panel score: 17 / 36 · 47.2% | Disjoint Ctrl: 7 / 36 (+0.0 pp)]",
      loomNote: "2.43× lift across unrelated 131K ↔ 248K tokenizers via a zero-data static W_U Reverse Plato's Key at post_norm (0 reverse prompts).",
      foot: "Exposes the Subword-Segmentation Boundary Law: cross-vocab static W_U excels on shared-subword English/STEM/code domains while fluent foreign prose prefers shared-vocab Qwen3.5-4B or One-Way OLMo-2-1B.",
    },
    {
      baseTitle: "HOST ALONE · OLMO-2-1B Q4",
      baseMeta: "0.85 GB Q4 · 100K BPE · FROZEN",
      title: "LOOM + DISJOINT RANDOM CONTROL",
      meta: "512 RANDOM EXPERTS · 143 MS SWAP · 4.45 GB RAM",
      mode: "ctrl",
      multiline: false,
      prompt: "English: water → maji  ·  house → nyumba  ·  fish →",
      base: "mbuzi",
      baseNote: 'Wrong ("goat"). Untouched 1B host baseline (4.2% Swahili).',
      loom: "nnyba",
      loomNote: "Collapses to gibberish (0.0% across Swahili, Finnish, Arabic, Korean, Music & native 397B; +0.0 pp across all Co-Proc controls).",
      foot: "Layer-matched strictly disjoint random expert IDs prove capability is causally localized inside the discovered specialist experts — never an artifact of extra compute.",
    },
    {
      baseTitle: "BASE CORE · LOOM-CORE-150M-v1 (FP32)",
      baseMeta: "144.3M PARAMS · 2L+3L×k+2L · 9.44 PPL",
      title: "LOOM NATIVE + 7 FOLDED FP32 CARTS",
      meta: "162–178 TOK/S · 1.04 GB PEAK · REGULATOR 0.99062",
      mode: "on",
      multiline: true,
      prompt: "From-scratch contractive looped core (zero Qwen4 loaded) with 7 stacked 12.6 MB FP32 cartridges\nTasks: Wavefront v2 distilled Tarot/Welsh/Finnish + zero-shot 4-hop + adaptive halting",
      base: "Unseen Wavefront v2 panel: 0 / 24 (0.0%)\n[3× Copy flat k=2..16: 100% · Unseen 1–3-hop: 100 / 98.4 / 90.6%]",
      baseNote: "Strong standalone reasoning chassis (41.2× emergent V0 Split-RAM, 0/112 dead heads), zero pre-baked specialist vocab.",
      loom: "Unseen Wavefront v2 panel: 14 / 24 (58.3%) · 7/7 diagonal\n[Inline Weber–Fechner router: 24/24 (100%) · Neutral KL: 0.00000]",
      loomNote: "Loop-0 3D SwiGLU write-energy router picks exact cartridge at 162–178 tok/s; --adaptive-halt gives hard hops 1.84–1.90× more loops (50.0% zero-shot 4-hop).",
      foot: "Run locally on Apple Silicon with: loom native console --mount-all --adaptive-halt (551 MiB FP32 or 100 MiB GeoQ4).",
    },
    {
      baseTitle: "HOST ALONE · OLMO-2-1B Q4",
      baseMeta: "0.85 GB Q4 · 100K BPE · FROZEN",
      title: "LOOM · 8-CARTRIDGE CHIMERA UNION",
      meta: "2,013 / 9,216 EXPERTS · 68.1 TOK/S · 6.93 GB RAM",
      mode: "on",
      multiline: true,
      prompt: "Word: water  (Swahili: maji · Finnish: vesi · Japanese: 水 · Korean: 물)\nWord: hospital\n- Swahili:",
      base: "hospitalo\n- Finnish: hospitali\n- Japanese: 井戸\n- Korean: 井戸",
      baseNote: 'Unplugged host writes "井戸" (a water well) for both Japanese and Korean.',
      loom: "hospitali\n- Finnish: sairaala\n- Japanese: 病院\n- Korean: 병원\n\nWord: teacher\n- Swahili: mwalimu",
      loomNote: "5/5 exact across 4 scripts in one continuous 68.1 tok/s stream (7.24 GB peak RAM).",
      foot: "Zero-masked / shrinkage_renorm native gating composes arbitrary cartridges by exact associative set union (A ∪ B) with zero weight averaging.",
    },
  ];

  const copyTimers = new WeakMap();

  function renderAct(idx) {
    const act = ACTS[idx];
    const tabs = [...document.querySelectorAll(".tab-btn")];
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
      }
    });

    document.getElementById("inst-panel").setAttribute("aria-labelledby", `tab-${idx}`);
    document.getElementById("prompt-text").textContent = act.prompt;
    document.getElementById("base-title").textContent = act.baseTitle;
    document.getElementById("base-meta").textContent = act.baseMeta;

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

  function formatSize(mb) {
    return mb >= 1000 ? `${(mb / 1000).toFixed(2)} GB` : `${Math.round(mb)} MB`;
  }

  function renderArchive(cartridges, filterGroup) {
    const tbody = document.getElementById("cart-tbody");
    const frag = document.createDocumentFragment();
    const list = filterGroup === "all"
      ? cartridges
      : cartridges.filter((c) => c.group === filterGroup);

    for (const c of list) {
      const tr = document.createElement("tr");

      const th = document.createElement("th");
      th.scope = "row";
      th.textContent = c.name;
      const sub = document.createElement("span");
      sub.className = "sub-note";
      sub.textContent = `k=${c.k_kept.toLocaleString()} experts`;
      th.append(sub);

      const tdMech = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `mech-tag ${c.group === "scry" ? "mech-scry" : "mech-comp"}`;
      badge.textContent = c.discovery_mechanism;
      tdMech.append(badge);

      const tdSize = document.createElement("td");
      tdSize.className = "tabular";
      tdSize.textContent = formatSize(c.size_mb);

      const tdBench = document.createElement("td");
      tdBench.className = "tabular";
      const strong = document.createElement("strong");
      strong.className = "win";
      strong.textContent = c.metric;
      const note = document.createElement("span");
      note.className = "sub-note";
      note.textContent = c.ctrl_metric;
      tdBench.append(strong, note);

      const tdPull = document.createElement("td");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-btn";
      btn.dataset.copy = c.pull_cmd;
      btn.setAttribute("aria-label", `Copy ${c.pull_cmd}`);
      btn.textContent = c.pull_cmd;
      tdPull.append(btn);

      tr.append(th, tdMech, tdSize, tdBench, tdPull);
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

    renderArchive(cartridges, "scry");

    document.getElementById("filter-bar").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      const group = btn.dataset.group || "scry";
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      renderArchive(cartridges, group);
    });
  }

  function initTablistFadeFallback(tablist) {
    if (typeof CSS !== "undefined" && CSS.supports && CSS.supports("animation-timeline", "scroll()")) {
      return;
    }
    if (typeof IntersectionObserver === "undefined") return;
    const first = tablist.firstElementChild;
    const last = tablist.lastElementChild;
    if (!first || !last) return;
    const obs = new IntersectionObserver((entries) => {
      for (const { target, intersectionRatio } of entries) {
        if (target === first) tablist.classList.toggle("more-start", intersectionRatio < 1);
        if (target === last) tablist.classList.toggle("more-end", intersectionRatio < 1);
      }
    }, { root: tablist, threshold: 1, rootMargin: "1px" });
    obs.observe(first);
    obs.observe(last);
  }

  function init() {
    renderAct(0);

    const tablist = document.querySelector(".tablist");
    const tabs = [...tablist.querySelectorAll(".tab-btn")];
    initTablistFadeFallback(tablist);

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
