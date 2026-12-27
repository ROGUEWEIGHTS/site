# rogueweights.com

Zero-build retro-futurist research monograph for **RogueWeights** ([Paper #1](https://doi.org/10.5281/zenodo.25643571), [Paper #2](https://doi.org/10.5281/zenodo.25676413), [scry v0.3.0](https://github.com/rogueweights/scry), [Loom v0.6.0](https://github.com/rogueweights/loom), `Loom-Core-150M-v1`, and [huggingface.co/RogueWeights](https://huggingface.co/RogueWeights)).

## Structure

- `index.html` — Semantic monograph showcasing Publications & Artifacts (`RW-01`–`RW-05`), interactive 6-condition Lab Instrument (397B Zero-Download Streaming, Full-BF16 Wavefront v2, Looped Dory 2.0 Static $W_U$, Random Ctrl falsification, Native Loop 144M, and 8-Cart Chimera), statistical & 8-donor tables (`26B → 512B`), Open Weights archive (`27` HF cartridges), and copyable local reproduction blocks.
- `llms.txt` — Token-efficient ecosystem brief served at `https://rogueweights.com/llms.txt` for AI agents pointed at RogueWeights.
- `styles.css` — Retro-futurist orbital palette (`#030303` / `#fa4904` / `#f6ecd4`), `@container` responsive stacked tables, scroll-driven tablist edge fades with `IntersectionObserver` fallback, inline-start `<details>` transitions, touch-target sizing, and `forced-colors` support.
- `app.js` — Zero-dependency client script powering keyboard-accessible instrument tabs, clipboard feedback, and schema-`1.0` `data/catalog.json` filtering (`scry`-discovered first, `prompt_rms_baseline` comparators explicitly labeled).
- `data/catalog.json` — Machine-readable schema-`1.0` catalog synced with `RogueWeights/loom-cartridges-qwen4-q4` and `RogueWeights/loom-keys-qwen4`.

## Local Preview

```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

## Deploy

Served directly from `main` via GitHub Pages (`CNAME`: `rogueweights.com`), no build step required.
