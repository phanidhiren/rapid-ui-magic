export const API_CONFIG = {
  baseUrl: "http://127.0.0.1:8000",
  endpoint: "/transaction",
  timeoutMs: 12000,
  fields: { customer: "customer_id", device: "device_id", beneficiary: "beneficiary_id", amount: "amount" },
} as const;

export type Decision = "ALLOW" | "REVIEW" | "HOLD" | "ESCALATE";
export type Evidence = { id: string; source: string; detail: string; points?: number };
export type Transaction = {
  transaction_id: string; customer_id: string; customer_name: string; device_id: string;
  beneficiary_id: string; beneficiary_name: string; amount: number; risk_score: number;
  ml_score: number; decision: Decision; risk_flags: string[]; evidence: Evidence[];
  ai_investigation: string; timestamp: string;
};

type Scenario = { label: string; short: string; customer_id: string; device_id: string; beneficiary_id: string; beneficiary_name: string; amount: number; score: number; decision: Decision };

export const customers: Record<string, string> = {
  C1001: "Anushka Rao", C1002: "Rahul Sharma", C1003: "Priya Reddy", C1004: "Vikram Singh",
  C1005: "Neha Gupta", C1006: "Aditya Kumar", C1007: "Sneha Patel", C1008: "Arjun Nair",
};

export const scenarios: Scenario[] = [
  { label: "Everyday transfer", short: "Safe", customer_id: "C1002", device_id: "D1022", beneficiary_id: "B10008", beneficiary_name: "Meera Sharma", amount: 4200, score: 0, decision: "ALLOW" },
  { label: "High amount", short: "Review", customer_id: "C1003", device_id: "D2104", beneficiary_id: "B10421", beneficiary_name: "Kiran Reddy", amount: 48000, score: 25, decision: "REVIEW" },
  { label: "New device + payee", short: "Hold", customer_id: "C1001", device_id: "D4589", beneficiary_id: "B28751", beneficiary_name: "Nova Traders", amount: 75000, score: 70, decision: "HOLD" },
  { label: "Casino beneficiary", short: "Escalate", customer_id: "C1005", device_id: "D9912", beneficiary_id: "B77701", beneficiary_name: "Royal Casino Online", amount: 125000, score: 90, decision: "ESCALATE" },
  { label: "New device only", short: "Allow + flag", customer_id: "C1007", device_id: "D4500", beneficiary_id: "B10777", beneficiary_name: "Aarav Patel", amount: 2800, score: 20, decision: "ALLOW" },
];

export function buildMock(s: Scenario, index = 0): Transaction {
  const devicePoints = s.score === 0 || s.score === 25 ? 0 : 20;
  const beneficiaryPoints = s.score >= 70 ? 25 : 0;
  const amountPoints = s.score === 25 || s.score >= 70 ? 25 : 0;
  const extraPoints = Math.max(0, s.score - devicePoints - beneficiaryPoints - amountPoints);
  const evidence: Evidence[] = [
    { id: "E001", source: "Customer / KYC", detail: `${customers[s.customer_id]} (${s.customer_id}) verified; KYC complete`, points: 0 },
    { id: "E002", source: "Device intelligence", detail: devicePoints ? `${s.device_id} is not in the customer's trusted device list` : `${s.device_id} is a recognised, trusted device`, points: devicePoints },
    { id: "E003", source: "Beneficiary history", detail: beneficiaryPoints ? `${s.beneficiary_name} has no prior payment history${extraPoints ? " and is classified as high-risk" : ""}` : `${s.beneficiary_name} is an established beneficiary`, points: beneficiaryPoints + extraPoints },
    { id: "E004", source: "Amount pattern", detail: amountPoints ? `${formatMoney(s.amount)} is significantly above the typical ₹5,000–₹12,000 range` : `${formatMoney(s.amount)} is consistent with recent spending`, points: amountPoints },
  ];
  const flags = evidence.filter((e) => (e.points ?? 0) > 0).map((e) => `${e.id} · ${e.detail}`);
  return {
    transaction_id: `TXN-${String(12843 + index).padStart(6, "0")}`, customer_id: s.customer_id,
    customer_name: customers[s.customer_id] ?? s.customer_id, device_id: s.device_id, beneficiary_id: s.beneficiary_id,
    beneficiary_name: s.beneficiary_name, amount: s.amount, risk_score: s.score,
    ml_score: Math.min(98, s.score + (index % 2 ? 4 : -3)), decision: s.decision, risk_flags: flags,
    evidence, timestamp: new Date(Date.now() - index * 7 * 60000).toISOString(),
    ai_investigation: `Investigation summary\nThis transaction was assessed as ${s.decision.toLowerCase()} with a deterministic risk score of ${s.score}/100. The decision was produced by policy rules, not by the AI model.\n\nEvidence analysis\nCustomer identity and KYC were verified through E001. ${devicePoints ? "E002 identified an unrecognised device. " : "E002 confirmed a trusted device. "}${beneficiaryPoints ? "E003 found no established beneficiary relationship. " : "E003 confirmed prior beneficiary history. "}${amountPoints ? "E004 found the amount materially outside the customer’s normal range." : "E004 found the amount consistent with normal behaviour."}\n\nRecommendation\n${s.decision === "ALLOW" ? "Proceed with the payment while retaining the evidence record for audit." : s.decision === "REVIEW" ? "Complete a lightweight customer confirmation before settlement." : s.decision === "HOLD" ? "Keep the payment paused and verify the new device and beneficiary directly with the customer." : "Block settlement and refer the case to the fraud response team for immediate review."}`,
  };
}

export const seedTransactions = scenarios.map((scenario, index) => buildMock(scenario, index));

export function formatMoney(value: number) { return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value); }

export async function investigate(input: Pick<Scenario, "customer_id" | "device_id" | "beneficiary_id" | "amount">, mockMode: boolean): Promise<Transaction> {
  if (mockMode) {
    await new Promise((resolve) => setTimeout(resolve, 3300));
    const matched = scenarios.find((s) => s.customer_id === input.customer_id && s.amount === input.amount) ?? scenarios.find((s) => s.decision === "HOLD");
    if (!matched) throw new Error("Demo scenario unavailable.");
    return buildMock({ ...matched, ...input }, 7);
  }
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), API_CONFIG.timeoutMs);
  try {
    const response = await fetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoint}`, {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: controller.signal,
      body: JSON.stringify({ [API_CONFIG.fields.customer]: input.customer_id, [API_CONFIG.fields.device]: input.device_id, [API_CONFIG.fields.beneficiary]: input.beneficiary_id, [API_CONFIG.fields.amount]: input.amount }),
    });
    if (!response.ok) throw new Error(response.status === 404 ? "Customer or beneficiary was not found." : "The investigation service could not complete this request.");
    const data = await response.json();
    const fallback = scenarios.find((s) => s.decision === "HOLD");
    if (!fallback) throw new Error("Response fallback unavailable.");
    return { ...buildMock(fallback), ...data, customer_id: input.customer_id, customer_name: customers[input.customer_id] ?? input.customer_id, device_id: input.device_id, beneficiary_id: input.beneficiary_id, amount: input.amount, timestamp: new Date().toISOString() };
  } finally { window.clearTimeout(timeout); }
}