"use client";

import { ArrowRight, Brain, Cpu, Sparkles, TriangleAlert } from "lucide-react";
import {
  Disclaimer,
  PageHeader,
  RiskBadge,
  SectionCard,
} from "@/components/UI";
import { Bar, Donut, Legend } from "@/components/Charts";
import { usePersona } from "@/components/PersonaContext";
import { ethicalLabel } from "@/lib/ai";
import { formatRM } from "@/lib/data";

export default function PortfolioEnginePage() {
  const { persona, ai } = usePersona();
  const { portfolio, breakdown, warnings } = ai;

  const inputs = [
    { label: "Age", value: persona.ageRange },
    { label: "Income pattern", value: persona.incomeRange },
    { label: "Spending pattern", value: formatRM(persona.monthlySpending) + " /mo" },
    { label: "Goal timeline", value: shortest(persona.goals) },
    { label: "Emergency fund", value: `${persona.emergencyMonths.toFixed(1)} months` },
    { label: "Investment experience", value: persona.investmentExperience },
    { label: "Risk tolerance", value: `${persona.riskTolerance}/100` },
    { label: "Ethical preference", value: ethicalLabel(persona.ethicalPreference) },
    { label: "Market regime (sim)", value: "Mid-volatility, neutral trend" },
  ];

  const outputs = [
    { label: "Risk score", value: `${portfolio.riskScore}/100` },
    { label: "Suitable portfolio", value: portfolio.profileType },
    { label: "Suggested monthly", value: formatRM(portfolio.recommendedMonthly) },
    { label: "Rebalancing", value: portfolio.rebalancingRule },
    { label: "Volatility", value: portfolio.expectedVolatility.toUpperCase() },
    { label: "Liquidity", value: portfolio.liquidityLevel.toUpperCase() },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Portfolio Recommendation Engine"
        title="How SmartWealth AI builds your portfolio"
        subtitle="A transparent inputs → engine → outputs view. Every signal can be traced and audited."
        actions={<RiskBadge score={portfolio.riskScore} />}
      />

      {/* Pipeline */}
      <section className="grid lg:grid-cols-12 gap-4 items-stretch">
        <div className="card lg:col-span-4">
          <div className="section-title">Inputs</div>
          <h3 className="font-bold mt-1">Personalized signals</h3>
          <ul className="mt-3 space-y-1.5">
            {inputs.map((i) => (
              <li
                key={i.label}
                className="flex items-center justify-between text-sm border-t border-dashed border-black/5 first:border-t-0 py-1.5"
              >
                <span className="text-tng-mute">{i.label}</span>
                <span className="font-semibold capitalize text-right max-w-[60%] truncate">
                  {i.value}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card lg:col-span-4 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-tng-yellow/30 blur-2xl" />
          <div className="relative">
            <div className="section-title">Engine</div>
            <h3 className="font-bold mt-1">SmartWealth AI scoring</h3>
            <div className="mt-3 p-3 rounded-xl bg-tng-blueLight/60 text-tng-ink text-xs leading-relaxed">
              <span className="block font-bold text-tng-blue mb-1">Risk Suitability Score =</span>
              <code className="text-[12px]">
                Risk Tolerance + Time Horizon + Cashflow Stability +
                Emergency Fund Readiness − Short-Term Cash Need × 0.6 −
                Volatility Sensitivity × 0.4
              </code>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <Pill label="Tolerance" value={breakdown.riskTolerance} />
              <Pill label="Horizon" value={breakdown.timeHorizon} />
              <Pill label="Cashflow" value={breakdown.cashflowStability} />
              <Pill label="Emergency" value={breakdown.emergencyReadiness} />
              <Pill label="ST need" value={breakdown.shortTermNeed} negative />
              <Pill label="Volatility" value={breakdown.volatilitySensitivity} negative />
            </div>
            <div className="mt-3 p-3 rounded-xl bg-tng-bg/60 border border-black/5 text-sm">
              <div className="text-tng-mute text-xs font-semibold uppercase tracking-wider">
                Suitability score
              </div>
              <div className="text-2xl font-extrabold tabular-nums mt-0.5">
                {breakdown.suitabilityScore}/100
              </div>
            </div>
          </div>
        </div>

        <div className="card lg:col-span-4">
          <div className="section-title">Outputs</div>
          <h3 className="font-bold mt-1">Portfolio recommendation</h3>
          <ul className="mt-3 space-y-1.5">
            {outputs.map((o) => (
              <li
                key={o.label}
                className="flex items-center justify-between text-sm border-t border-dashed border-black/5 first:border-t-0 py-1.5"
              >
                <span className="text-tng-mute">{o.label}</span>
                <span className="font-semibold capitalize text-right">{o.value}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <Donut data={portfolio.allocations} size={170} />
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2 gap-4">
        <SectionCard title="Allocation breakdown">
          <Legend data={portfolio.allocations} />
          <div className="mt-4 space-y-2.5">
            {portfolio.allocations.map((a) => (
              <div key={a.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold">{a.label}</span>
                  <span className="tabular-nums">{a.pct}%</span>
                </div>
                <Bar value={a.pct} color={a.color} />
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Risk warnings & policy caps"
          subtitle="Responsible AI overrides applied automatically."
          right={<Sparkles className="w-4 h-4 text-tng-yellowDark" />}
        >
          {warnings.length === 0 ? (
            <p className="text-sm text-tng-mute">
              No policy caps active for this profile. Allocation matches your stated risk band.
            </p>
          ) : (
            <ul className="space-y-2">
              {warnings.map((w, i) => (
                <li key={i} className="flex gap-2 p-3 rounded-xl bg-rose-50 text-rose-800 text-sm">
                  <TriangleAlert className="w-4 h-4 mt-0.5 shrink-0" /> {w}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-4 p-3 rounded-xl bg-tng-bg/60 border border-black/5 flex items-start gap-2.5 text-xs">
            <Cpu className="w-4 h-4 mt-0.5 shrink-0 text-tng-blue" />
            <span>
              The engine is deterministic and explainable. Every input → output is logged to
              the audit trail in <strong>AWS DynamoDB</strong> and replayable in the{" "}
              <a className="font-semibold text-tng-blue" href="/explainability">
                AI Explainability
              </a>{" "}
              page.
            </span>
          </div>
        </SectionCard>
      </section>

      <Disclaimer />
    </div>
  );
}

function shortest(goals: { targetDate: string }[]) {
  const m = goals.map((g) => Math.round((+new Date(g.targetDate) - Date.now()) / (1000 * 60 * 60 * 24 * 30)));
  const min = Math.min(...m);
  return min < 12 ? `${min} months (short)` : `${Math.round(min / 12)} years`;
}

function Pill({ label, value, negative }: { label: string; value: number; negative?: boolean }) {
  return (
    <div className={`rounded-lg p-2 ${negative ? "bg-rose-50" : "bg-white border border-black/5"}`}>
      <div className="text-[10px] uppercase tracking-wider text-tng-mute font-semibold">{label}</div>
      <div className={`text-sm font-bold tabular-nums ${negative ? "text-rose-700" : ""}`}>
        {negative ? "−" : ""}
        {value}
      </div>
    </div>
  );
}
