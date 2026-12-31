# rogueweights.com

Zero-build landing page, showcases, and open-weights catalog for **RogueWeights** ([Loom v0.9.0](https://github.com/rogueweights/loom), [scry v0.8.0](https://github.com/rogueweights/scry), `Loom-Core-350M-v1.5` / `v1.6`, [Paper 1](https://doi.org/10.5281/zenodo.25643571), [Paper 2](https://doi.org/10.5281/zenodo.25676413), [Paper 4](https://doi.org/10.5281/zenodo.25773228), and [huggingface.co/RogueWeights](https://huggingface.co/RogueWeights)).

## Structure

- `index.html` — Homepage: 40s Loom-Core 1.6 demo stage, interactive side-by-side Loom-Core + scry demo tabs, quickstart, honest operating limits, tools/papers, and open-weights archive.
- `loom-core/` — Dedicated `Loom-Core-350M-v1.5` / `v1.6` 4-Organ showcase, live QA transcripts, 7-skill Launch Library, 5 Silicon Cones, Memory B benchmarks, LoomBench v1 audit, and quickstart.
- `scry/` — Dedicated `scry v0.8.0` showcase: dual-side weight mind-reading, 12-species / 8-modality Periodic Table, HF HTTP-206 forensics, phylogenetic DNA trees, `discovery_trilogy`, and quickstart.
- `llms.txt` — AI-agent ecosystem briefing served at `https://rogueweights.com/llms.txt`.
- `robots.txt` & `sitemap.xml` — Search engine & crawler discovery metadata.
- `styles.css`, `app.js`, `data/catalog.json` — Dark retro-futurist orbital stylesheet, zero-dependency UI logic, and schema-`1.0` open-weights catalog.

## Local Preview

```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

## Deploy

Served directly from `main` via GitHub Pages (`CNAME`: `rogueweights.com`), no build step required.
