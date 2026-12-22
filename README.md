# FraudLens

**An explainable fraud-detection demo: a customer payment app and an investigator dashboard that shows *why* each transaction was held.**

🔗 **Live demo:** https://rapid-ui-magic.lovable.app

Built with my team at a national-level **AI Agents hackathon** (2026). This repository is the frontend; it talks to our FastAPI scoring service.

## The problem

Fraud systems often block payments with no explanation, which frustrates customers and slows down investigators. We wanted every decision to come with evidence a person can check.

## Features

- **Customer app**: a mobile payment flow that shows the decision (approve, hold, escalate) and the investigation as it happens
- **"Why this decision?"**: every risk flag links to the evidence behind it
- **Investigator dashboard**: decision distribution, a live queue and consistent decision colours
- **Investigation detail**: a deterministic score waterfall with the threshold marker, compared with a quick ML risk estimate
- **Analyst actions**: keep hold, release or escalate, with notes and an audit trail
- **AI report** summarising each case
- **Five offline demo scenarios** plus a live API mode, with a fail-safe offline mode

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, TanStack Start / Router, Tailwind CSS, Recharts |
| Backend (separate service) | Python FastAPI (`POST /transaction`) |

See [FRAUDLENS_DEMO.md](FRAUDLENS_DEMO.md) for how to run the demo and the two-minute judge walkthrough.

## How it was built

I built this interface during the hackathon with AI-assisted tools (Lovable and Claude), to present our team's fraud-detection backend.

## Run it locally

```bash
bun install
bun run dev --host 0.0.0.0
```

---

Built by **R. Phani Dhiren** and team · B.Tech AI & ML, Anurag University · [GitHub](https://github.com/phanidhiren) · [LinkedIn](https://www.linkedin.com/in/phani-dhiren-766816361)
