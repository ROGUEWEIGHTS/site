// RogueWeights site: accessible side-by-side co-processor demo tabs + Hugging Face cartridge catalog.
(() => {
  "use strict";

  const ACTS = [
    {
      baseTitle: "HOST ALONE · QWEN3.5-4B",
      baseMeta: "2.37 GB · UNMODIFIED",
      title: "4B + 397B STEM CARTRIDGES",
      meta: "0 GB FULL DOWNLOAD · 28.7 GB RAM",
      mode: "on",
      multiline: true,
      prompt:
        "1. The palladium-catalyzed cross-coupling of an aryl halide with an organoboronic acid in the presence of base is the ...\n" +
        "2. Expressing the k-th eigenvalue of a symmetric matrix as a min-max of Rayleigh quotients over subspaces is the ...\n" +
        "3. Linux user-space programs monitor filesystem directory and file modification events asynchronously via the kernel API ...",
      base:
        "1. most common method for the synthesis of biaryls.\n" +
        "2. standard approach. However, this formulation is not always optimal\n" +
        "3. . The kernel API is a set of kernel functions that",
      baseNote: "The 4B model alone punts with generic filler on all three questions.",
      loom:
        "1. Suzuki-Miyaura reaction. This reaction is widely used\n" +
        "2. Courant-Fischer theorem. The Courant-Fischer\n" +
        "3. `inotify`. The inotify subsystem is a kernel",
      loomNote: "Streamed straight from 224 GB Qwen3.5-397B (3.6 GB per cartridge) — zero fine-tuning and zero host edits.",
      stats: "36-question STEM panel · Host alone: 10/36 · Random experts: 10/36 (+0.0 pp) · 4B + 397B: 18/36 first-token (21/36 exact answer, 0 regressions)",
      foot: "Graph-based expert selection pulls just 1.8% of the 397B model per domain over HTTPS byte-ranges. Stacking all three STEM cartridges together improves perplexity even further.",
    },
    {
      baseTitle: "HOST ALONE · QWEN3.5-9B",
      baseMeta: "9.5 GB · DAILY CHAT BASELINE",
      title: "9B + 397B RESEARCH PARTNER (2 CARTRIDGES)",
      meta: "GPU KERNELS + ML MATH · 13 TOK/S",
      mode: "on",
      multiline: true,
      prompt:
        "Write a concise technical blueprint for fusing online softmax with block-quantized 4-bit gather_qmm and Gram-matrix SVD sketching on Apple Silicon unified memory (MLX/Metal). Identify the exact roofline bottleneck.",
      base:
        "Hardware Context: Apple Silicon (M-series) utilizes a unified memory architecture with high-bandwidth memory (HBM) and specialized Neural Engine (NE) cores optimized for integer math and low-precision tensor ops. The bottleneck shifts from memory bandwidth to SRAM/register saturation and precision mismatch when mixing 4-bit weights, 16-bit activations...",
      baseNote: "Plausible-sounding prose, but hallucinates HBM and Neural Engine execution for a Metal GPU kernel.",
      loom:
        "Hardware Context: Apple Silicon (M-series) utilizes a unified memory hierarchy with high-bandwidth SRAM (L1/L2 cache) and specialized Metal Performance Shaders (MPS) supporting FP16/BF16 compute and INT4 quantization.\n\nPipeline Stages:\n1. Input Projection: Embeddings x in R^(N x d) are projected to query space.\n2. Block-Quantized Gather-QMM...",
      loomNote: "Two stacked 397B cartridges correct the hardware architecture on the fly while the 9B host handles structure and phrasing.",
      stats: "Daily dogfooding setup · 8 auto-routed 397B cartridges (100% top-1 routing) · 40-question precision: 9/40 host → 15/40 with cartridges (0 regressions)",
      foot: "A confidence gate keeps the 9B host in charge on 88–96% of normal prose tokens and lets the 397B cartridge step in only on sharp specialist overrides.",
    },
    {
      baseTitle: "HOST ALONE · QWEN3.5-4B",
      baseMeta: "2.37 GB · UNMODIFIED",
      title: "4B + FULL-PRECISION LANGUAGE CARTRIDGES",
      meta: "EXTRACTED FROM RAW TEXT · 0 TEMPLATES",
      mode: "on",
      multiline: true,
      prompt:
        "Translate without examples or RAG:\n" +
        "• Welsh word for 'hospital'\n" +
        "• Welsh word for 'bridge'\n" +
        "• Finnish word for 'dictionary'\n" +
        "• Finnish word for 'fox'",
      base:
        "• ysgol\n" +
        "• bridd\n" +
        "• sana-oppimisto\n" +
        "• kissa",
      baseNote: 'Confuses words ("ysgol" = school, "kissa" = cat) or invents compound guesses.',
      loom:
        "• ysbyty\n" +
        "• pont\n" +
        "• sanakirja\n" +
        "• kettu",
      loomNote: "Extracted straight from unstructured prose—matches the 100% full-model oracle ceiling on Welsh.",
      stats: "Welsh (20 items): 6/20 host → 17/20 Loom (85%) · Swahili + Finnish (80 items): 21/80 host → 45/80 Loom (24 wins, 0 regressions) · Random control: 21/80",
      foot: "Preserves general host benchmarks even when a language cartridge stays forced on (ARC-Challenge 89/100 unchanged, GSM8K 13/50 vs 12/50).",
    },
    {
      baseTitle: "HOST ALONE · DORY 2.0 4B",
      baseMeta: "2.40 GB · 131K TOKENIZER",
      title: "DORY 4B + QWEN4 CARTRIDGE (CROSS-TOKENIZER)",
      meta: "131K ↔ 248K BRIDGE · 10.6 GB RAM",
      mode: "on",
      multiline: true,
      prompt: "Which Elder Futhark rune represents heritage or ancestral estate? Reply with just the name.",
      base: "Ehwaz",
      baseNote: "Wrong rune (Ehwaz means horse). General math and coding remain intact.",
      loom: "Othala",
      loomNote: "Correct answer transferred across two unrelated model families and tokenizers.",
      stats: "36-question cross-tokenizer panel (6 cartridges) · Host alone: 7/36 · Random experts: 7/36 (+0.0 pp) · Cross-tokenizer bridge: 17/36 (2.43× lift)",
      foot: "The reverse bridge is computed once directly from shared vocabulary weights—zero training prompts—and works best on English, STEM, and code.",
    },
    {
      baseTitle: "HOST ALONE · OLMO-2-1B",
      baseMeta: "0.85 GB · UNMODIFIED",
      title: "SANITY CHECK · 512 RANDOM EXPERTS",
      meta: "SAME SIZE & COMPUTE · WRONG EXPERTS",
      mode: "ctrl",
      multiline: false,
      prompt: "English: water → maji  ·  house → nyumba  ·  fish →",
      base: "mbuzi",
      baseNote: 'Wrong ("goat"). Untouched 1B host baseline scores 4.2% on Swahili.',
      loom: "nnyba",
      loomNote: "Collapses to gibberish—and gives +0.0 pp lift across every single co-processor benchmark.",
      stats: "Random expert controls · Standalone: 0% across all languages & 397B STEM · Co-processor: exact 0.0 pp lift vs host alone",
      foot: "Every benchmark ships with layer-matched random experts so you can verify gains come from the right specialist weights, never from extra compute.",
    },
    {
      baseTitle: "BASE MODEL · LOOM-CORE-350M-v1.2",
      baseMeta: "338M PARAMS · 6.67 PPL · 261 MB 4-BIT",
      title: "LOOM-CORE-350M-v1.2 + 5 STACKED CARTRIDGES",
      meta: "165–172 TOK/S · ZERO BASE DRIFT · CACHED LOOPING",
      mode: "on",
      multiline: true,
      prompt:
        "From-scratch 338M looped core (no giant MoE loaded) with 5 hot-swappable cartridges: chat_instruct + 4 research domains.\n" +
        "Query: Write a concise PyTorch RMSNorm module.",
      base:
        "Base model without chat cartridge repeats prompt patterns instead of following instructions.\n" +
        "Strong standalone reasoning core: 100% unseen 1–3-hop and copy flat out to 68 effective layers.",
      baseNote: "Trained from scratch with 0/192 dead heads and 6.67 validation PPL.",
      loom:
        "Auto-pins chat_instruct and routes mlx_pytorch simultaneously on loop 0, switching directly into a clean conversational code response—while keeping 0.0010 neutral-prose KL and 0.0 base weight drift.",
      loomNote: "Adding the 18.9 MB chat cartridge cuts held-out chat perplexity by 20.6% and increases overall 5-cartridge stackability (0.975).",
      stats: "338M v1.2 · 6.67 val PPL · 100/100/100% unseen 1–3-hop & copy to 68L · 165–172 tok/s 4-bit with cached dynamic looping (2.5× speedup)",
      foot: "Run locally on Apple Silicon: loom pull --model Loom-Core-350M-v1.2 --geoq4 && loom native console --mount-all --chat --adaptive-halt --geoq4",
    },
  ];

  const MECH_LABELS = {
    static_scry_3d_dc: "Zero-data (static)",
    static_scry_3d_blind: "Zero-data (blind)",
    manifold_scry_3d: "Raw text (scry)",
    prompt_rms_baseline: "Baseline",
  };

  const copyTimers = new WeakMap();

  function humanizeMetric(text) {
    if (!text) return "";
    return text
      .replace(/\btok0\b/g, "first-token")
      .replace(/\bctrl\b/g, "random")
      .replace(/\b0-text\b/g, "zero-data");
  }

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
    document.getElementById("act-stats").textContent = act.stats;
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
      sub.textContent = `${c.k_kept.toLocaleString()} experts`;
      th.append(sub);

      const tdMech = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `mech-tag ${c.group === "scry" ? "mech-scry" : "mech-comp"}`;
      badge.textContent = MECH_LABELS[c.discovery_mechanism] || c.discovery_mechanism;
      tdMech.append(badge);

      const tdSize = document.createElement("td");
      tdSize.className = "tabular";
      tdSize.textContent = formatSize(c.size_mb);

      const tdBench = document.createElement("td");
      tdBench.className = "tabular";
      const strong = document.createElement("strong");
      strong.className = "win";
      strong.textContent = humanizeMetric(c.metric);
      const note = document.createElement("span");
      note.className = "sub-note";
      note.textContent = humanizeMetric(c.ctrl_metric);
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
