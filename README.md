# rogueweights.com

Lean, zero-build static showcase site for **RogueWeights** ([Loom](https://github.com/rogueweights/loom), [scry](https://github.com/rogueweights/scry), and [huggingface.co/RogueWeights](https://huggingface.co/RogueWeights)).

## Structure

- `index.html` — Semantic HTML5 showcase with interactive `loom console --demo` replay, 1-diagram split-bus architecture SVG, browsable Cartridge Library, 4-family benchmarks, and honest limitations.
- `styles.css` — Adaptive light/dark system tokens (`light-dark()` + `prefers-color-scheme` fallback), container-query responsive tables, high-contrast focus & forced-colors support.
- `app.js` — Zero-dependency client script auto-populating the Cartridge Library directly from `data/catalog.json`.
- `data/catalog.json` — Synced from `loom/hf/catalog.json`.

## Local Preview

```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

## Deploy

Drop this directory directly into **Cloudflare Pages**, **GitHub Pages**, or **Vercel** (output directory: `.`, build command: none).
