import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CustomerApp } from "@/components/customer-app";
import { Dashboard } from "@/components/dashboard";
import type { Transaction } from "@/lib/fraudlens";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "FraudLens — Evidence-backed fraud investigation" },
    { name: "description", content: "Investigate financial transactions with deterministic scoring, linked evidence, and AI-generated reports." },
    { property: "og:title", content: "FraudLens — Evidence-backed fraud investigation" },
    { property: "og:description", content: "Every fraud decision, backed by traceable evidence." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const [view,setView]=useState<"dashboard"|"mobile">("dashboard");
  const [mockMode,setMockMode]=useState(true);
  const [selected,setSelected]=useState<Transaction>();
  return view === "mobile" ? <CustomerApp mockMode={mockMode} setMockMode={setMockMode} onOpenDashboard={(t)=>{setSelected(t);setView("dashboard")}}/> : <Dashboard mockMode={mockMode} setMockMode={setMockMode} initial={selected} onMobile={()=>setView("mobile")}/>;
}
