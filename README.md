# Experiment Judge

Analyze actual user-level A/B-test outcomes with conversion intervals, exact tests, allocation checks and an evidence-grounded Gemini explanation.

**[Live demo](https://experiment-judge.vercel.app)** · [Portfolio case study](https://palashverma.tech/projects/experiment-judge) · [All projects](https://palashverma.tech)

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white) ![Gemini](https://img.shields.io/badge/Gemini-API-8E75B2?logo=googlegemini&logoColor=white) ![License: MIT](https://img.shields.io/badge/License-MIT-lime.svg)

## The problem

An apparent conversion increase can reflect noise, inconsistent user records or broken experiment assignment.

## Approach

A deterministic engine validates one binary outcome per independent user, computes a two-sided Fisher exact test and Wilson/Newcombe confidence intervals, and checks observed allocation against the preplanned split. Invalid data, SRM, unconfirmed random assignment or unconfirmed fixed-horizon timing block a decision. Gemini only explains independently recomputed aggregate evidence.

## Features

- Real user-level CSV mapping with exact variant labels and planned allocation
- Identical-outcome deduplication and conflicting-user exclusion
- Two-sided Fisher exact test, Wilson group intervals and Newcombe difference interval
- Allocation-quality checks with exact binomial handling for small expected counts
- Explicit experiment assumptions and guarded, evidence-linked Gemini explanations
- Complete JSON report, result CSV and exclusion export

## Tech stack

TypeScript · Statistical Testing · Fisher Exact Test · Confidence Intervals · Gemini API

## Run it locally

Requires Node.js 24+ and pnpm.

```bash
pnpm install
cp .env.example .env.local   # add your Gemini API key
pnpm dev                     # http://localhost:3000
```

| Command | What it does |
|---|---|
| `pnpm dev` | Start the development server |
| `pnpm build` | Production build |
| `pnpm test` | Run the unit and route tests |
| `pnpm typecheck` | Type-check the project |

### Environment variables

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Required for the Gemini features. Get one at https://aistudio.google.com/apikey |
| `GEMINI_DETECTIVE_FALLBACK_MODEL` | Optional model override |
| `GEMINI_DETECTIVE_MODEL` | Optional model override |
| `GEMINI_EMBEDDING_MODEL` | Optional model override |
| `GEMINI_FALLBACK_MODEL` | Optional model override |
| `GEMINI_MODEL` | Optional model override |

The Gemini key is only read on the server; it is never sent to the browser.

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/neil856/experiment-judge&env=GEMINI_API_KEY)

## About

Built by [Palash Verma](https://palashverma.tech). It also runs inside the portfolio at [palashverma.tech/data/experiment](https://palashverma.tech/data/experiment).

Licensed under the [MIT License](LICENSE).
