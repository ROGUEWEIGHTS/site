# rogueweights.com

Zero-build landing page and open-weights catalog for **RogueWeights** ([Loom v0.7.0](https://github.com/rogueweights/loom), [scry v0.4.0](https://github.com/rogueweights/scry), `Loom-Core-350M-v1.2`, [Paper 1](https://doi.org/10.5281/zenodo.25643571), [Paper 2](https://doi.org/10.5281/zenodo.25676413), and [huggingface.co/RogueWeights](https://huggingface.co/RogueWeights)).

## Structure

- `index.html` — Co-processor-first homepage: Hero + builder note, interactive side-by-side demo (`STEM`, `Local Chat`, `Languages`, `Cross-Tokenizer`, `Random Experts`, `350M Looped Core v1.2`), 3-step overview, 4-command `loom serve` / `loom demo` quickstart, plain-English benchmarks & limits, tools/papers, and the open-weights archive.
- `llms.txt` — Plain-English agent briefing served at `https://rogueweights.com/llms.txt`.
- `styles.css` — Dark retro-futurist orbital stylesheet (`#030303` / `#fa4904` / `#f6ecd4`), `@container` responsive tables, scroll-driven tablist edge fades with `IntersectionObserver` fallback, `<details>` transitions, touch targets, and `forced-colors` support.
- `app.js` — Zero-dependency script powering keyboard-accessible demo tabs, pure output vs. telemetry separation, clipboard copy buttons, and `data/catalog.json` filtering with human-readable labels.
- `data/catalog.json` — Machine-readable schema-`1.0` catalog synced with `RogueWeights/loom-cartridges-qwen4-q4` and `RogueWeights/loom-keys-qwen4`.

## Local Preview

```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

## Deploy

Served directly from `main` via GitHub Pages (`CNAME`: `rogueweights.com`), no build step required.
