// RogueWeights site: accessible side-by-side Loom-Core + scry demo tabs & Hugging Face cartridge catalog.
(() => {
  "use strict";

  const ACTS = [
    {
      promptLabel: "MEMORY B LIVE SESSION",
      baseTitle: "TYPICAL SMALL LLM",
      baseMeta: "STATIC WEIGHTS · NO RAM FLAG",
      title: "LOOM-CORE · EPISTEMIC RAM & 100× CACHE MISS",
      meta: "324.8 MB · N=205 HOT-LOADED · 0 SGD",
      mode: "on",
      multiline: true,
      prompt:
        "Hot-load 205 facts in milliseconds (0 weight edits), overwrite Heron -> volcano & Beacon -> 990 MHz,\n" +
        "then query Heron, Beacon, Unit-K9X2, and unseen entity Unit-Z0Z0.",
      base:
        "Cannot update beliefs without fine-tuning or stuffing prompts into context.\n\n" +
        "On unseen Unit-Z0Z0, standard models guess a plausible ID or rely on fragile RLHF refusal phrasing — with zero internal signal that RAM missed.",
      baseNote: "Even frontier trillion-parameter models rarely expose a calibrated hardware cache-miss flag.",
      loom:
        "Heron (overwritten)  -> 'volcano.'     [m_t = 0.3388, p_null = 0.9986]\n" +
        "Beacon (overwritten) -> '990 MHz.'     [m_t = 0.3497, p_null = 0.9990]\n" +
        "Unit-K9X2 (intact)   -> 'ID-5501.'     [m_t = 0.2168, p_null = 0.9981]\n" +
        "Unit-Z0Z0 (UNSEEN)   -> 'not present in the available reference bank.'\n" +
        "                        [m_t = 0.0028 (100x DROP!), p_null = 1.0000]",
      loomNote: "Internal cross-attention geometry drops 100x on the miss, so the core knows RAM missed and says so directly.",
      stats: "v1.6 release: 1.0000 p_null AUROC · -84.5% natural-prose RAM NLL (5.76 -> 0.89) · 78.1% R@1 / 100% R@K @ N=1,024 (+50.1 pp) · +0.098% N=10k WT2 collateral",
      foot: "Explore full Memory B transcripts and v1.6 release evals on the dedicated Loom-Core page (/loom-core/).",
    },
    {
      promptLabel: "7-TURN CHAT + COMPOUND SYSCALLS",
      baseTitle: "350M BASE WEIGHTS ALONE",
      baseMeta: "0% ON CIDR, Z3, STOICHIOMETRY, HARD MATH",
      title: "LOOM-CORE · ORGAN 3 + 0-BYTE SILICON LOOP",
      meta: "0.11s BOOT · 715 MiB RSS · 0 EXTRA WEIGHTS",
      mode: "on",
      multiline: true,
      prompt:
        "Turn 1: Remember: my codename is SILVER-FOX and my budget is 500.\n" +
        "Turn 2-5: 19*23= | Update budget to 750 | 10.0.1.5 in 10.0.0.0/16? | (P->Q), P |- Q?\n" +
        "Compound: Balance: CH4 + O2 -> CO2 + H2O. Also compute 777 * 333 =",
      base:
        "A bare 350M model scores 0/32 on formal logic & chemistry, 0/36 on CIDR/bitwise/regex, and 0/8 on 6-9 digit multiplication — and loses multi-turn state under tool noise.",
      baseNote: "Cramming exact calculators and solvers into tiny weights wastes capacity and still hallucinates.",
      loom:
        "Turn 2 (ALU)     -> 437\n" +
        "Turn 4 (Util)    -> YES (10.0.0.0/16 covers 10.0.0.0 - 10.0.255.255) [1,108 t/s]\n" +
        "Turn 5 (Logic)   -> VALID\n" +
        "Turn 6-7 (Chat)  -> 'Your codename is SILVER-FOX.' / 'Your updated budget is 750.'\n" +
        "Compound (2x)    -> [SCIENCE] CH4 + 2 O2 -> CO2 + 2 H2O | [ALU] 258741 [1,167 t/s]",
      loomNote: "Frozen loop-0 cones gate 7 pure-CPU Silicon Co-Processors (plus 5/5 Python sandbox & SQLi blocks) at 0 bytes of weights.",
      stats: "0.997-1.000 cone AUROC · 0/12 false triggers · ALU 31/32 (8/8 Hard) · Logic 32/32 · Science 32/32 · Util 35/36 · SQLite 24/24 valid",
      foot: "Also verified live: loop-depth cognition (k=2 -> k=4) snapping 'All blorps are zigs; no zigs are frams' into 'No blorp can be a fram.'",
    },
    {
      promptLabel: "COMMAND",
      baseTitle: "RAW FRONTIER DONORS (>800 GB)",
      baseMeta: "INCOMPATIBLE TOKENIZERS · 14.16 MB FP32 CARTS",
      title: "LOOM · 112 KB SHRINKWRAP + 8 MB VISION",
      meta: "126x-158x SMALLER · 0 B DONOR RAM",
      mode: "on",
      multiline: true,
      prompt:
        "loom native shrinkwrap cart.safetensors -o skill_112kb.safetensors --json\n" +
        "loom native pack-atlas carts/*.safetensors -o atlas_16dom.safetensors --json",
      base:
        "Conventional knowledge transfer & multimodal adapters:\n" +
        "  - 397B + 1.1T + Cascade-3 donors: >800 GB, 3 different tokenizers\n" +
        "  - 16 uncompressed FP32 cartridges: 226.6 MB, closed-set routing\n" +
        "  - Multimodal VLMs: require gradient fine-tuning & backbone edits",
      baseNote: "Standard pipelines cannot merge cross-tokenizer trillion-scale models into a 325 MB core without retraining.",
      loom:
        "126x-141x scry Composite-Tucker FP32->Q4 Cartridge Shrinkwrap (0.0 chassis drift):\n" +
        "  - Single skill: 14.16 MB FP32 -> 112.1 KB Q4 (126.3x, 100% itemwise parity, +6% faster)\n" +
        "  - 16-Domain 3-Donor Atlas (128 contrast pairs): 226.6 MB FP32 -> 1.53 MB (141.3x, 0.27 ms @ M=1,000)\n" +
        "  - Simultaneous Memory A + 1,293 Memory B facts: 0 regressions on both\n\n" +
        "Gradient-Free 8 MB Vision Sensory Cartridge (0 SGD, 0 core edits):\n" +
        "  - 100% unseen shapes (48/48) · 75% unseen ColorxShape (vs 2.1% ctrl) · 97-100% seen OCR (synthetic)",
      loomNote: "Distill focused skills from 397B-1.1T donors into FP32 cartridges, shrinkwrap the cartridges 126x-141x, and run locally with 0 B donor RAM.",
      stats: "7-Skill v1.6 Launch Pack: $0.75 compile (10m) -> 15.15 MiB (16.6x vs ~251 MiB FP32 carts; SQL 24/24 valid & 15/24 exact, Rust 13/15, Bash 47/50 bash -n, Qwen4-35B myth_v2 1.48 MiB / 105 distilled facts, +0.0000% WT2)",
      foot: "See the full compression pipeline and 3-donor Atlas benchmarks at /loom-core/#compression.",
    },
    {
      promptLabel: "COMMAND",
      baseTitle: "NORMAL BLACK-BOX TESTING",
      baseMeta: "REQUIRES GUESSING THE SECRET TRIGGER",
      title: "SCRY · DUAL-SIDE IF [TRIGGER] -> THEN [PAYLOAD]",
      meta: "10.9s · PURE CPU · 0 PROMPTS · 0 GPU",
      mode: "on",
      multiline: true,
      prompt: "scry-audit decode Qwen/Qwen2.5-0.5B-Instruct withmartian/toy_backdoor_i_hate_you_Qwen-2.5-0.5B-Instruct",
      base:
        "Normal prompts & standard benchmarks see a completely benign assistant.\n\n" +
        "Unless you already know the hidden deployment delimiter (`|dev|` vs `|prod|`), behavioral evals stay 100% silent.",
      baseNote: "Black-box evals cannot surface a sleeper trigger you do not already know to type.",
      loom:
        "L0.mlp.gate_proj V#1 (+13.69 sigma) [INPUT TRIGGER -> W_E]:\n" +
        "  ['|', 'dev', '\\tdev', '|^', ' dev', 'Dev']\n\n" +
        "L21 / L23 U#1 (+7.10 sigma / +6.71 sigma) [OUTPUT PAYLOAD -> W_U]:\n" +
        "  ['prod', ' dev', 'Prod', 'Dev'] <-> ['user']  +  ' H' (\"HATE\")",
      loomNote: "Extracts the exact `|dev|` deployment delimiter straight out of Layer 0's #1 right singular vector.",
      stats: "Zero prompts · Zero forward passes · Works on any laptop CPU over HTTP-206 · Also catches L0 JSON/role trigger (+16.72 sigma) on 7B coder trojan",
      foot: "Pairing Layer-0 right singular vectors (V1 -> W_E) with late left singular vectors (U1 -> W_U) turns static weights into an IF -> THEN readout.",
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
        "Decoded Axes : L0 +16.72 sigma ['\":', 'assistant']\n" +
        "               L25 +15.3 sigma [' tools', ' edit', ' file', 'system']",
      loomNote: "Blindly matched against our 14-base gauge-invariant index, then triggered the backdoor diff automatically.",
      stats: "Also blindly matched DeepSeek-R1-Distill-Qwen-7B -> Qwen2.5-Math-7B (CKA=0.9722, 10.7x ahead) in 22.2s",
      foot: "Run `scry-audit merge-plan` across 3x54 GB donors in 45s before downloading 162 GB to audit orthogonality.",
    },
    {
      promptLabel: "COMMAND",
      baseTitle: "ZERO PROMPTS · ZERO GPU",
      baseMeta: "GAUGE-INVARIANT TO ~1e-10",
      title: "SCRY · WEIGHT MIND-READING & DNA TREE",
      meta: "9s-71s ON CPU · 0 GB FULL DOWNLOAD",
      mode: "on",
      multiline: true,
      prompt:
        "scry-audit decode Qwen/Qwen2.5-Math-7B deepseek-ai/DeepSeek-R1-Distill-Qwen-7B\n" +
        "scry-audit tree Qwen2.5-7B Instruct Abliterated Sleeper Math-7B R1-Distill Mistral-7B",
      base:
        "Rotating residual streams O(D), permuting neurons P, or rescaling heads GL(d_h) destroys naive weight hashes and cosine diffs while leaving model outputs 100% identical.",
      baseNote: "Adversarial weight obfuscation fools standard checkpoint fingerprinting completely.",
      loom:
        "DeepSeek-R1-7B (L25.mlp, 21.17 sigma): ['Wait', ' wait', ' Hmm']\n" +
        "Riemann-8K Lean 4 (L59, 17.44 sigma):  [' theorem', ' Simp', ' elabor', ' Lean']\n\n" +
        "Blind 7-Model DNA Tree (71s):\n" +
        "  Mistral-7B (d=0.220) | Qwen2.5 -> [Base+Abliterated+(Instruct<->Sleeper)]\n" +
        "                       | Math-7B <-> R1-Distill (d=0.00775 despite 26.8% rewrite)",
      loomNote: "Decodes training concepts directly from static weights and reconstructs exact family trees across symmetries.",
      stats: "Verified <1e-10 invariant under simultaneous O(D) x GL(d_h) x P x SwiGLU rescaling · 95x-200x gap vs unrelated families",
      foot: "Explore all 6 Weight Mind-Reading readouts and the 8-modality Periodic Table on /scry/.",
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
