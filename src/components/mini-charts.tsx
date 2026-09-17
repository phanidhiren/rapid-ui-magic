import type { Transaction } from "@/lib/fraudlens";

export function DecisionDonut({ data }: { data: Transaction[] }) {
  const counts = ["ALLOW", "REVIEW", "HOLD", "ESCALATE"].map((d) => data.filter((t) => t.decision === d).length);
  const total = Math.max(1, data.length); let acc = 0;
  const stops = counts.map((n, i) => { const start = acc; acc += n / total * 100; return `var(--${["safe","review","hold","critical"][i]}) ${start}% ${acc}%`; }).join(",");
  return <div className="flex items-center gap-5"><div className="relative size-28 shrink-0 rounded-full" style={{ background: `conic-gradient(${stops})` }}><div className="absolute inset-4 grid place-items-center rounded-full bg-card text-center"><strong className="text-2xl tabular-nums">{data.length}</strong><span className="text-[9px] uppercase text-muted-foreground">decisions</span></div></div><div className="min-w-0 space-y-2">{["Allowed","Review","Hold","Escalated"].map((label,i)=><div key={label} className="grid grid-cols-[8px_1fr_auto] items-center gap-2 text-xs"><span className={`size-2 rounded-full ${["bg-safe","bg-review","bg-hold","bg-critical"][i]}`}/><span className="text-muted-foreground">{label}</span><strong>{counts[i]}</strong></div>)}</div></div>;
}

export function RiskBars({ data }: { data: Transaction[] }) {
  const bins = [data.filter(t=>t.risk_score<25).length,data.filter(t=>t.risk_score>=25&&t.risk_score<50).length,data.filter(t=>t.risk_score>=50&&t.risk_score<75).length,data.filter(t=>t.risk_score>=75).length];
  return <div className="flex h-28 items-end gap-4 border-b border-border px-2">{bins.map((n,i)=><div key={i} className="flex flex-1 flex-col items-center justify-end gap-2"><span className="text-[10px] font-bold">{n}</span><div className={`w-full max-w-12 rounded-t-sm ${["bg-safe","bg-review","bg-hold","bg-critical"][i]}`} style={{height:`${28+n*16}px`}}/><span className="whitespace-nowrap text-[9px] text-muted-foreground">{["0–24","25–49","50–74","75+"][i]}</span></div>)}</div>;
}