"use client";

import Link from "next/link";
import { ArrowRight, Brain, ShieldAlert, Sparkles } from "lucide-react";
import { Disclaimer, PageHeader, RiskBadge, SectionCard } from "@/components/UI";
import { Bar, Donut, Legend, ProgressRing } from "@/components/Charts";
import { usePersona } from "@/components/PersonaContext";
import { explanationFor } from "@/lib/ai";
import { formatRM, PROFILE_BLURB } from "@/lib/data";

export default function RiskProfilePage() {
  const { persona, ai } = usePersona();
  const { portfolio, breakdown, warnings } = ai;
  const explanation = explanationFor(persona, portfolio.profileType);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="AI Risk Profile Result"
        title={portfolio.profileType}
        subtitle={PROFILE_BLURB[portfolio.profileType]}
        actions={
          <>
            <RiskBadge score={portfolio.riskScore} />
            <Link href="/dashboard" className="btn-primary">
              Open Dashboard <ArrowRight className="w-4 h-4" />
            </Link>
          </>
        }
      />

      <div className="grid lg:grid-cols-3 gap-4">
        <SectionCard title="Risk score" className="lg:col-span-1 flex flex-col items-center">
          <ProgressRing
            value={portfolio.riskScore}
            size={180}
            label="Risk score"
            caption="0 = safe · 100 = aggressive"
          />
          <div className="mt-4 grid grid-cols-2 gap-3 w-full">
            <Mini label="Volatility" value={portfolio.expectedVolatility.toUpperCase()} />
            <Mini label="Liquidity" value={portfolio.liquidityLevel.toUpperCase()} />
            <Mini label="Min top-up" value={formatRM(portfolio.minTopUp)} />
            <Mini label="Recommended / mo" value={formatRM(portfolio.recommendedMonthly)} />
          </div>
        </SectionCard>

        <SectionCard title="Recommended allocation" className="lg:col-span-2">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <Donut
              data={portfolio.allocations}
              centerTop="Profile"
              centerBottom={portfolio.profileType.split(" ")[0]}
            />
            <div className="flex-1 w-full">
              <Legend data={portfolio.allocations} />
              <div className="mt-4 p-4 rounded-2xl bg-tng-blueLight/60">
                <div className="flex items-start gap-2.5">
                  <Brain className="w-4 h-4 mt-0.5 text-tng-blue" />
                  <div>
                    <div className="text-xs uppercase tracking-wider font-semibold text-tng-blue">
                      AI explanation
                    </div>
                    <p className="text-sm mt-1">{explanation}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Risk Suitability Score" subtitle="Risk Tolerance + Time Horizon + Cashflow Stability + Emergency Fund − Short-Term Need − Volatility Sensitivity">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <ScoreBar label="Risk tolerance" value={breakdown.riskTolerance} />
          <ScoreBar label="Time horizon" value={breakdown.timeHorizon} />
          <ScoreBar label="Cashflow stability" value={breakdown.cashflowStability} />
          <ScoreBar label="Emergency readiness" value={breakdown.emergencyReadiness} />
          <ScoreBar label="Short-term cash need" value={breakdown.shortTermNeed} negative />
          <ScoreBar label="Volatility sensitivity" value={breakdown.volatilitySensitivity} negative />
        </div>
        <div className="mt-5 grid sm:grid-cols-3 gap-3">
          <SummaryStat label="Investment knowledge" value={persona.investmentExperience} />
          <SummaryStat label="Cashflow stability" value={`${persona.cashflowStability}/100`} />
          <SummaryStat label="Emergency fund" value={`${persona.emergencyMonths.toFixed(1)} months`} />
        </div>
      </SectionCard>

      {warnings.length > 0 && (
        <SectionCard title="Responsible AI guardrails" subtitle="Why your stated preference was adjusted.">
          <ul className="space-y-2.5">
            {warnings.map((w, i) => (
              <li key={i} className="flex gap-2.5 p-3 rounded-xl bg-rose-50 text-rose-800 text-sm">
                <ShieldAlert className="w-4 h-4 mt-0.5 shrink-0" /> {w}
              </li>
            ))}
          </ul>
        </SectionCard>
      )}

      <SectionCard
        title="What happens next"
        right={<Sparkles className="w-4 h-4 text-tng-yellowDark" />}
      >
        <ol className="grid sm:grid-cols-3 gap-3 text-sm">
          {[
            "Open dashboard with unified e-Mas + Moomoo portfolio.",
            "Configure auto-invest rules — round-ups, sweep, salary, gig adaptive.",
            "AI rebalances quarterly. You can pause anytime in one tap.",
          ].map((s, i) => (
            <li key={i} className="rounded-xl bg-tng-bg/60 p-3.5 border border-black/5">
              <div className="text-xs font-semibold text-tng-blue">Step {i + 1}</div>
              <div className="mt-0.5">{s}</div>
            </li>
          ))}
        </ol>
      </SectionCard>

      <Disclaimer />
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-black/5 px-3 py-2.5 bg-tng-bg/60">
      <div className="text-[10px] uppercase tracking-wider text-tng-mute font-semibold">{label}</div>
      <div className="font-bold text-sm tabular-nums">{value}</div>
    </div>
  );
}
function ScoreBar({ label, value, negative }: { label: string; value: number; negative?: boolean }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1.5">
        <span className="font-semibold">{label}</span>
        <span className="tabular-nums text-tng-mute">{value}/100</span>
      </div>
      <Bar value={value} color={negative ? "#E5484D" : "#0066D4"} />
    </div>
  );
}
function SummaryStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-black/5 p-3.5 bg-tng-bg/60">
      <div className="text-xs text-tng-mute font-semibold uppercase tracking-wider">{label}</div>
      <div className="text-base font-bold mt-0.5 capitalize">{value}</div>
    </div>
  );
}
