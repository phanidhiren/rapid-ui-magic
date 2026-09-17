# FraudLens demo guide

## Run

```bash
bun install
bun run dev --host 0.0.0.0
```

Open the local address on the laptop. For a phone on the same Wi-Fi, open `http://<laptop-ip>:3000` (or the port shown by the development server).

## Connect the backend

Change `baseUrl` in `src/lib/fraudlens.ts` from `http://127.0.0.1:8000` to the laptop's Wi-Fi address, for example `http://192.168.1.10:8000`. Turn off **Demo** in either interface to use `POST /transaction`.

The FastAPI service must allow the frontend origin:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://192.168.1.10:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

Replace the second address with the laptop's actual Wi-Fi IP. Run FastAPI with `uvicorn main:app --host 0.0.0.0 --port 8000` so the phone can reach it.

## Two-minute judge path

1. Start in the investigator dashboard and point out the decision distribution, live queue, and consistent decision colours.
2. Open **Customer app**, choose **Hold**, and pay securely. Narrate E001–E004 while the investigation progresses.
3. Expand **Why this decision?** to show that every flag links to evidence; briefly show the AI report.
4. Choose **Investigator**. Walk through the deterministic score waterfall and threshold marker, then click a risk flag to highlight its source evidence.
5. Contrast the rule score with the ML quick-risk estimate, show the audit trail, add a short note, and select **Keep hold**.
6. If time remains, return to the customer app and run **Escalate** to demonstrate fail-safe offline mode.