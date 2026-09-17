import { ScanSearch, ShieldCheck } from "lucide-react";

export function FraudLensLogo({ compact = false }: { compact?: boolean }) {
  return <div className="flex min-w-0 items-center gap-3"><div className="relative grid size-10 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground"><ShieldCheck className="size-5"/><ScanSearch className="absolute -bottom-1 -right-1 size-4 rounded-full bg-accent p-0.5 text-accent-foreground"/></div>{!compact && <div className="min-w-0"><div className="truncate text-base font-bold tracking-normal text-foreground">FraudLens</div><div className="truncate text-[10px] font-medium uppercase text-muted-foreground">Evidence intelligence</div></div>}</div>;
}