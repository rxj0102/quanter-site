# Quanter site

[![CI](https://github.com/rxj0102/quanter-site/actions/workflows/ci.yml/badge.svg)](https://github.com/rxj0102/quanter-site/actions/workflows/ci.yml)

Raj Jadhav's quant research site: https://quanter-site.vercel.app

One line runs through the design. Left of it is the data a model was chosen on, right of it is data the model had never seen. The homepage opens with a working example: strategies drawn at random, with the best backtest highlighted before and after the line.

## Run it

```
npm install
cp .env.example .env.local     # then set RESULTS_URL
npm run dev
npm run typecheck
npm run build
```

`RESULTS_URL` is the raw GitHub URL of the pipeline output, for example `https://raw.githubusercontent.com/rxj0102/quanter-pipeline/main/site_data/results.json`. The page refreshes it at most once an hour.

## Where things are

- `content/site.ts` holds all study text, tables, corrections, smaller projects and contact details. To add a study, add an entry with a new slug and a chart in `components/Evidence.tsx`.
- `content/evidence.json` holds the data behind the study charts. `scripts/build_evidence.py` rebuilds it from local clones of the study repositories and stops if the figures do not match theirs.
- `lib/luck.ts` draws the random strategies. `scripts/luck-average.mjs` simulates the average best result shown beside them.
- `app/live` shows the paper traded strategy straight from the pipeline output. If the file cannot be reached, the page says so.

Charts are SVG and canvas with no chart library. Fonts are stored in `app/fonts` with their licenses.

## Deploy

Push to GitHub, import the repo in Vercel, add `RESULTS_URL` as an environment variable, and deploy. Attach your own domain when you have one.
