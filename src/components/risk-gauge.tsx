import { cn } from "@/lib/utils";
import type { Decision } from "@/lib/fraudlens";

const tones: Record<Decision, string> = { ALLOW: "text-safe", REVIEW: "text-review", HOLD: "text-hold", ESCALATE: "text-critical" };

export function RiskGauge({ score, decision, size = "lg" }: { score: number; decision: Decision; size?: "sm" | "lg" }) {
  const radius = 42; const circumference = 2 * Math.PI * radius;
  return <div className={cn("relative grid shrink-0 place-items-center", size === "lg" ? "size-40" : "size-16")}>
    <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-label={`Risk score ${score} out of 100`}>
      <circle cx="50" cy="50" r={radius} fill="none" stroke="currentColor" strokeWidth="7" className="text-panel-strong"/>
      <circle cx="50" cy="50" r={radius} fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - score / 100)} className={cn("transition-all duration-1000", tones[decision])}/>
    </svg>
    <div className="absolute text-center"><div className={cn("font-extrabold tabular-nums", size === "lg" ? "text-4xl" : "text-lg")}>{score}</div>{size === "lg" && <div className="text-[10px] font-semibold uppercase text-muted-foreground">Risk score</div>}</div>
  </div>;
}

export function DecisionBadge({ decision }: { decision: Decision }) {
  const styles: Record<Decision, string> = { ALLOW: "bg-safe/10 text-safe border-safe/25", REVIEW: "bg-review/10 text-review border-review/25", HOLD: "bg-hold/10 text-hold border-hold/25", ESCALATE: "bg-critical/10 text-critical border-critical/25" };
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold", styles[decision])}><span className="size-1.5 rounded-full bg-current"/>{decision}</span>;
}