"use client";

import {
  BookOpenCheck,
  Database,
  FileLock2,
  Gavel,
  HelpingHand,
  Hourglass,
  Lock,
  ScrollText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Disclaimer, PageHeader, SectionCard } from "@/components/UI";

const PILLARS = [
  { icon: ShieldCheck, t: "No guaranteed returns", d: "All projections marked as simulated, never advertised." },
  { icon: BookOpenCheck, t: "Suitability-first logic", d: "Every recommendation runs the suitability score before display." },
  { icon: Sparkles, t: "Explainable AI", d: "Plain-English reasons + audit log for every decision." },
  { icon: Gavel, t: "Risk disclosure", d: "Mandatory disclosure shown at onboarding and before any change." },
  { icon: HelpingHand, t: "User consent", d: "Explicit toggles for spending, income, auto-invest, auto-rebalance." },
  { icon: Hourglass, t: "Cooling-off period", d: "24-hour delay on significant risk increases." },
  { icon: Lock, t: "Manual override", d: "One-tap pause and full withdraw available at all times." },
  { icon: FileLock2, t: "Data privacy", d: "Wallet behaviour processed under user consent; never sold." },
  { icon: ScrollText, t: "Audit log", d: "Every AI decision logged to AWS DynamoDB; sealed in Alibaba KMS." },
  { icon: Database, t: "Auto-invest limits", d: "Max monthly cap, min wallet balance, emergency reserve enforced." },
];

const FAQ = [
  {
    q: "Is this licensed financial advice?",
    a: "No. SmartWealth AI provides simulated, educational recommendations to help users build healthy investing habits. The production version would partner with a licensed broker (e.g. Moomoo) and licensed fund houses for execution and advisory.",
  },
  {
    q: "How is Shariah compliance enforced?",
    a: "If a user selects Shariah preference, the portfolio universe is filtered to Shariah-screened instruments only. Allocations re-run through the suitability engine before display, and a Shariah board pre-screens any new fund.",
  },
  {
    q: "What about complaints?",
    a: "A clear in-app channel routes user complaints to TNG support; high-severity safety events auto-escalate to human review.",
  },
];

export default function CompliancePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Responsible AI & Compliance"
        title="Built for trust, not for hype"
        subtitle="The guardrails behind every SmartWealth AI recommendation."
      />

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {PILLARS.map((p) => {
          const I = p.icon;
          return (
            <div key={p.t} className="card">
              <div className="w-9 h-9 rounded-lg bg-tng-blueLight grid place-items-center text-tng-blue mb-2">
                <I className="w-4 h-4" />
              </div>
              <div className="font-bold text-sm">{p.t}</div>
              <p className="text-xs text-tng-mute mt-0.5">{p.d}</p>
            </div>
          );
        })}
      </section>

      <SectionCard title="Public disclosure" subtitle="What the user sees in the app footer.">
        <div className="rounded-2xl border border-tng-yellow/40 bg-tng-yellow/10 p-5">
          <p className="text-sm leading-relaxed">
            <strong>SmartWealth AI</strong> is an AI-powered financial wellness assistant
            inside TNG eWallet. This prototype provides{" "}
            <strong>simulated, educational</strong> recommendations and{" "}
            <strong>does not constitute licensed financial advice</strong>. Investments carry
            risk and may lose value. Past performance does not guarantee future returns.
            Production deployment would be operated under licensed partners and applicable
            Malaysian securities regulations.
          </p>
        </div>
      </SectionCard>

      <SectionCard title="FAQ">
        <div className="grid md:grid-cols-3 gap-3">
          {FAQ.map((f) => (
            <div key={f.q} className="rounded-2xl border border-black/5 p-4 bg-white">
              <div className="font-semibold text-sm">{f.q}</div>
              <p className="text-xs text-tng-mute mt-1.5 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <Disclaimer />
    </div>
  );
}
