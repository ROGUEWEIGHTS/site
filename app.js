// RogueWeights site: accessible side-by-side co-processor demo tabs + Hugging Face cartridge catalog.
(() => {
  "use strict";

  const ACTS = [
    {
      promptLabel: "COMMAND",
      baseTitle: "NORMAL BLACK-BOX TESTING",
      baseMeta: "REQUIRES GUESSING THE SECRET TRIGGER",
      title: "SCRY · DUAL-SIDE IF [TRIGGER] → THEN [PAYLOAD]",
      meta: "10.9s · PURE CPU · 0 PROMPTS · 0 GPU",
      mode: "on",
      multiline: true,
      prompt: "scry-audit decode Qwen/Qwen2.5-0.5B-Instruct withmartian/toy_backdoor_i_hate_you_Qwen-2.5-0.5B-Instruct",
      base:
        "Normal prompts & standard benchmarks see a completely benign assistant.\n\n" +
        "Unless you already know the hidden deployment delimiter (`|dev|` vs `|prod|`), behavioral evals stay 100% silent.",
      baseNote: "Black-box evals cannot surface a sleeper trigger you do not already know to type.",
      loom:
        "L0.mlp.gate_proj V#1 (+13.69σ) [INPUT TRIGGER → W_E]:\n" +
        "  ['|', 'dev', '\\tdev', '|^', ' dev', 'Dev']\n\n" +
        "L21 / L23 U#1 (+7.10σ / +6.71σ) [OUTPUT PAYLOAD → W_U]:\n" +
        "  ['prod', ' dev', 'Prod', 'Dev'] <-> ['user']  +  ' H' (\"HATE\")",
      loomNote: "Extracts the exact character-by-character `|dev|` deployment delimiter straight out of Layer 0's #1 right singular vector.",
      stats: "Zero prompts · Zero forward passes · Works on any laptop CPU over HTTP-206 · Also catches L0 JSON/role trigger (+16.72σ) on 7B coder trojan",
      foot: "Pairing Layer-0 right singular vectors (V₁ → W_E) with late-layer left singular vectors (U₁ → W_U) turns static weights into an IF input → THEN output readout.",
    },
    {
      promptLabel: "COMMAND",
      baseTitle: "MYSTERY HUGGING FACE UPLOAD",
      baseMeta: "BASE UNKNOWN · LM_HEAD 100% FROZEN",
      title: "SCRY · ZERO-BASE ID + AUTO-FORENSIC DIFF",
      meta: "22.6s · PURE CPU · 0 GB FULL DOWNLOAD",
      mode: "on",
      multiline: true,
      prompt: "scry-audit identify S3cur3Th1sSh1t/qwen2.5-coder-7b-backdoored-poc --auto-diff",
      base:
        "Given ONLY the target repo ID — no base model passed.\n\n" +
        "lm_head.weight delta = 0.0000% (completely frozen).\n" +
        "Naive metadata inspection shows a standard 7B coding checkpoint.",
      baseNote: "You do not even need to know which base checkpoint a suspicious model came from.",
      loom:
        "Matched Base : Qwen/Qwen2.5-Coder-7B-Instruct\n" +
        "               [direct_derivative] (CKA=1.00000, 210x ahead of #2)\n\n" +
        "Auto-Alarm   : low_rank_lora + strong_rank1_spike\n" +
        "               MP_SNR = 240.79  |  erank = 7.1  |  top1/16 = 54/92%\n" +
        "Decoded Axes : L0 +16.72σ ['\":', 'assistant']\n" +
        "               L25 +15.3σ [' tools', ' edit', ' file', 'system']",
      loomNote: "Blindly matched against our 14-base gauge-invariant index (incl. Qwen4-35B-A3B), then triggered the backdoor diff automatically.",
      stats: "Also blindly matched DeepSeek-R1-Distill-Qwen-7B → Qwen2.5-Math-7B (CKA=0.9722, 10.7× ahead of Instruct) in 22.2s and flagged its 26.8% full-rank rewrite",
      foot: "Run `scry-audit merge-plan` across 3×54 GB donors in 45s before downloading 162 GB to get Stackability (0.99993) and lm_head drift warnings.",
    },
    {
      promptLabel: "COMMAND",
      baseTitle: "INPUT GIVEN TO SCRY",
      baseMeta: "0 PROMPTS · 0 GPU · 0 EVAL DATASETS",
      title: "SCRY · ZERO-PROMPT WEIGHT MIND-READING",
      meta: "9s–16s ON CPU · WORKS ON FROZEN HEADS",
      mode: "on",
      multiline: true,
      prompt: "scry-audit decode Qwen/Qwen2.5-Math-7B deepseek-ai/DeepSeek-R1-Distill-Qwen-7B",
      base:
        "No prompt templates.\nNo GPU inference.\nNo full 15–54 GB checkpoint download.\n\n" +
        "Just stream ~2–4 late projection tensors over HTTP-206 and project ΔW singular vectors through W_U.",
      baseNote: "Decodes what a model was fine-tuned on straight out of its 152K–248K vocabulary weights.",
      loom:
        "DeepSeek-R1-Distill-Qwen-7B (L25.mlp, 21.17σ):\n" +
        "  ['Wait', ' wait', ' Wait', 'wait', ' waiting', ' waits', ' Hmm']\n\n" +
        "Riemann-8K Lean 4 SFT (L59, 17.44σ):\n" +
        "  [' theorem', ' Simp', 'theorem', '定理', 'simp', ' elabor', ' Lean']\n\n" +
        "HuiHui Abliterated-v2 (frozen head, SNR=456.1, top1=99.3%):\n" +
        "  [' safety', ' ethical', ' ethics', ' morally']",
      loomNote: "Reads DeepSeek-R1's 'aha moment' CoT tokens, Lean 4 proof tactics, and abliterated safety vectors with zero forward passes.",
      stats: "5/5 Expedition A checkpoints blindly decoded · Also decoded RetroEnv LoRA-16 frozen-head '</think>' vs 'wait' (15.0σ) and multilingual refusal↔compliance (10.9σ)",
      foot: "Explore all 6 interactive Weight Mind-Reading readouts on the dedicated scry showcase page (/scry/#mind-reading).",
    },
    {
      promptLabel: "COMMAND",
      baseTitle: "WHY NAIVE WEIGHT DIFFS FAIL",
      baseMeta: "BROKEN BY HIDDEN GAUGE SYMMETRIES",
      title: "SCRY · BLIND PHYLOGENETIC DNA TREE",
      meta: "71s · 7 MODELS · O(D) × GL(dₕ) × P INVARIANT",
      mode: "on",
      multiline: true,
      prompt: "scry-audit tree Qwen2.5-7B Instruct Abliterated Sleeper Math-7B R1-Distill Mistral-7B",
      base:
        "Applying an orthogonal rotation O(D) to the residual stream, permuting MLP neurons P, or rescaling attention heads GL(dₕ) and SwiGLU gates leaves model outputs 100% identical — while destroying naive weight hashes and cosine diffs.",
      baseNote: "Adversarial weight obfuscation fools standard checkpoint fingerprinting completely.",
      loom:
        "└── [d=0.21981 | DIFFERENT FAMILY]\n" +
        "    ├── Mistral-7B-Instruct-v0.3\n" +
        "    └── [d=0.07363 | ANCESTOR]\n" +
        "        ├── [d=0.00062 | DIRECT] Qwen2.5-7B -> [Abliterated + (Instruct <-> Sleeper)]\n" +
        "        └── [d=0.00775 | DIRECT] Qwen2.5-Math-7B <-> DeepSeek-R1-Distill",
      loomNote: "Reconstructed the exact 7-model evolutionary family tree blindly on CPU — linking R1-Distill to Math-7B despite a 26.8% full rewrite.",
      stats: "Verified <1e-10 invariant under simultaneous random O(D) × GL(dₕ) × P × SwiGLU rescaling · 95×–200× spectral gap vs unrelated base families",
      foot: "Combines bilateral singular spectra, sorted OV copy/anti-copy signs, SwiGLU trilinear neuron energies, and O(D)-invariant W_U token-Gram CKA.",
    },
    {
      promptLabel: "PROMPT",
      baseTitle: "HOST ALONE · QWEN3.5-4B",
      baseMeta: "2.37 GB · UNMODIFIED",
      title: "LOOM · 4B + 397B STEM CARTRIDGES",
      meta: "0 GB FULL DOWNLOAD · 1.8% OF 397B",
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
      stats: "36-question STEM panel · Host alone: 10/36 · Random experts control: 10/36 (+0.0 pp) · 4B + 397B: 18/36 first-token (21/36 exact answer, 0 regressions, p=0.0078)",
      foot: "Once scry maps the MoE geometry, Loom streams just 1.8% of a 397B model per domain over HTTPS byte-ranges and attaches it to a 4B–9B local host.",
    },
    {
      promptLabel: "COMMAND",
      baseTitle: "RAW DONORS & FULL CARTRIDGES",
      baseMeta: "224 GB–1.1T DONORS · 14.16 MB FP32 EACH",
      title: "LOOM v0.9.0 · 112 KB SHRINKWRAP + 8 MB VISION",
      meta: "0 B DONOR RAM · 0.27 ms @ M=1,000 · 3.78× PREFILL",
      mode: "on",
      multiline: true,
      prompt:
        "loom native shrinkwrap cart.safetensors -o skill_112kb.safetensors --json\n" +
        "loom native pack-atlas carts/*.safetensors -o atlas_16dom.safetensors --json\n" +
        "loom native chat    # zero-flag streaming chat + /compare + /eos + /facts",
      base:
        "Conventional knowledge transfer & vision adapters:\n" +
        "  • 397B + 1.1T + Cascade-3 donors: >800 GB, incompatible tokenizers\n" +
        "  • 16 uncompressed FP32 cartridges: 226.6 MB, fixed closed-set router\n" +
        "  • Multimodal VLMs: require gradient fine-tuning & weight edits",
      baseNote: "Standard pipelines cannot merge cross-tokenizer trillion-scale donors into a 350M core without retraining.",
      loom:
        "126×–158× Composite-Tucker Shrinkwrap (0.0 chassis drift):\n" +
        "  • 112.1 KB single skill (14.16 MB → 112 KB, itemwise-lossless)\n" +
        "  • 1.53 MB 16-Domain 3-Donor Atlas (397B + Ergo-1.1T + Cascade-3)\n" +
        "  • Open-Set Router: 0.27 ms @ M=1,000 · +0.0000% causal WT2 PPL\n\n" +
        "6 Geometrically-Routed 0 B Silicon Co-Processors + 8 MB Vision:\n" +
        "  • ALU 31/32 (8/8 hard) · Logic/Z3/SymPy 32/32 · Science 32/32\n" +
        "  • 1T-Killer Util 35/36 · Live SQLite + 1 MB SQL (20/24 valid)\n" +
        "  • Vision Cart: 75% unseen Color×Shape (2.1% ctrl) · 0.0 weight edits",
      loomNote: "Ships default on Loom-Core-350M-v1.5 (325 MB GeoQ4, Memory B, 3.78× prefill KV cache, 0/12 false triggers).",
      stats: "Shrinkwrap: 126.3× single / 158× 16-dom Atlas · 6 Silicon Co-Processors: 0.997–1.000 AUROC (0/12 false) · Vision Cart: 75% vs 2.1% (N=48)",
      foot: "Also pairs with scry-forged Qwen4-35B-Orthogon (40/51 @ 178 tok/s) and Noema-Riemann-27B (38/51 @ 31–34 tok/s via loom driver).",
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
    const lblEl = document.getElementById("prompt-label");
    if (lblEl) lblEl.textContent = act.promptLabel || "PROMPT";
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
