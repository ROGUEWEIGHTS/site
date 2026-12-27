// RogueWeights monograph: accessible lab instrument tabs + schema-1.0 catalog weights table.
(() => {
  "use strict";

  const ACTS = [
    {
      baseTitle: "HOST ALONE · QWEN3.5-4B Q4",
      baseMeta: "2.37 GB Q4 · FROZEN INSTRUCT HOST",
      title: "CO-PROCESSOR + AUTO-PAGED 35B CARTS",
      meta: "7.7–8.9 GB RAM · 35–48 TOK/S · 100% HOST IQ",
      mode: "on",
      multiline: false,
      prompt: "In Finnish, what is the exact word for 'turtle'?",
      base: "kauri",
      baseNote: "Wrong ('deer'/hallucinated). Qwen3.5-4B scores 38.9% on the 18-item zero-shot specialist panel.",
      loom: "kilpikonna",
      loomNote: "Super-additive exact hit (neither host nor one-way pruned core solved it alone). 38.9% → 72.2% with 3/3 math & 4/4 Python tests intact.",
      foot: "Contrastive logit deltas (log p_host + alpha * (log p_cart - log p_base)) keep forced-mount WikiText-2 PPL at 19.67 vs 18.41 host alone (vs 31.16 direct blend).",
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
      title: "ONE-WAY LOOM + SWAHILI CARTRIDGE",
      meta: "906 MB Q4 · 137 MS SWAP · 4.45 GB RAM",
      mode: "on",
      multiline: false,
      prompt: "English: water → maji  ·  house → nyumba  ·  fish →",
      base: "mbuzi",
      baseNote: 'Wrong ("goat"). OLMo-2-1B scores 4.2% natively on Swahili.',
      loom: "samaki",
      loomNote: "Exact. 4.2% → 87.5% tok0 comparator (manifold_scry_3d hits 4/6 true zero-shot, beating 3/6 35B baseline).",
      foot: 'Select "04 RANDOM CTRL (0%)" to swap in 512 layer-matched disjoint random experts and observe live falsification.',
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
      baseNote: "Untouched 1B host baseline.",
      loom: "nnyba",
      loomNote: "Collapses to gibberish (0.0% on Swahili, Finnish, Arabic, Korean & Music).",
      foot: "Layer-matched strictly disjoint random expert IDs prove the capability is causally localized inside those 5.6% of donor experts.",
    },
    {
      baseTitle: "HOST ALONE · OLMO-2-1B Q4",
      baseMeta: "0.85 GB Q4 · 100K BPE · FROZEN",
      title: "ONE-WAY LOOM + JAPANESE KANJI",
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
      foot: "Zero-masked native gating composes arbitrary cartridges by exact associative set union (A ∪ B) with zero weight averaging.",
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
