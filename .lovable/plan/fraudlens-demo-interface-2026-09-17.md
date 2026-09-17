# FraudLens Demo Interface

## Goal
Build a polished, responsive hackathon demo that makes FraudLens’s evidence-backed fraud decisions immediately understandable to judges.

## What I’ll build
- A mobile-first payment flow with scenario shortcuts, secure payment form, five-step investigation progress, result state, risk gauge, evidence-linked reasons, and AI report.
- A desktop investigator console with sidebar navigation, KPI overview, compact analytics, searchable/filterable live transactions, and an investigation workspace.
- The investigation workspace will include transaction context, deterministic score breakdown, threshold scale, evidence cards, linked risk flags, Gemini report, audit timeline, analyst notes, and action controls.
- Five realistic offline demo scenarios, with Demo Mode enabled by default so every flow works without the backend.
- Live API support for `POST /transaction`, centralized endpoint and request-field configuration, timeout/error/retry handling, and defensive response rendering.
- Shared browser persistence so completed mobile transactions appear in the investigator queue on the same device.

## Visual direction
- Premium fintech security console using deep navy, crisp neutral surfaces, electric cyan accents, and consistent green/amber/orange/red decision states.
- Dense, precise desktop information design paired with a calm, touch-friendly mobile payment experience.
- Plus Jakarta Sans typography, tabular financial figures, restrained motion, sharp data visualization, accessible focus states, and icon-plus-label status communication.

## Technical approach
- Use the existing React/TanStack app with Tailwind v4 semantic tokens and existing interface controls.
- Keep API configuration and typed transaction models in a dedicated client-safe module.
- Use lightweight CSS/SVG visualizations for score gauges and charts to keep the demo fast and dependable.
- Add unique page metadata and verify the primary desktop and mobile flows in the running preview.

## Deliverable notes
- Include concise run, backend connection, CORS, phone-over-Wi-Fi, and two-minute judge-demo guidance in the project documentation.
