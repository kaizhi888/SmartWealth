"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CalendarCheck2,
  Coins,
  HeartPulse,
  TrendingDown,
  Wallet,
} from "lucide-react";
import { Disclaimer, PageHeader, SectionCard } from "@/components/UI";
import { Sparkline } from "@/components/Charts";

const SCENARIOS = [
  {
    id: "drop15",
    icon: TrendingDown,
    title: "Market drops 15%",
    user: "Markets crashed.",
    ai: [
      "Do not panic-sell. Stay invested.",
      "Rebalance only if allocation drifts past 7%.",
      "Protect emergency fund — pause high-risk top-ups.",
      "Show long-term recovery view to user.",
    ],
    series: [62, 65, 68, 64, 60, 53, 51, 52, 54, 57, 59, 62, 64, 66],
    color: "#E5484D",
  },
  {
    id: "spend30",
    icon: Wallet,
    title: "User spending increases 30%",
    user: "Heavy month — expenses up.",
    ai: [
      "Lower auto-invest from 10% → 6% temporarily.",
      "Move surplus to emergency reserve.",
      "Keep round-ups capped at RM2 per transaction.",
    ],
    series: [50, 52, 53, 55, 57, 60, 64, 70, 74, 76, 73, 70, 68, 66],
    color: "#F5A524",
  },
  {
    id: "salary",
    icon: Coins,
    title: "User receives salary",
    user: "Salary just landed.",
    ai: [
      "Allocate 10% to active goals.",
      "Keep minimum wallet balance untouched.",
      "Distribute according to portfolio allocation.",
    ],
    series: [40, 41, 41, 42, 43, 43, 44, 44, 45, 60, 62, 64, 66, 68],
    color: "#1FBF75",
  },
  {
    id: "morerisk",
    icon: AlertTriangle,
    title: "User wants to take more risk",
    user: "“I want to go full thematic crypto.”",
    ai: [
      "Run suitability re-check.",
      "Show worst-case −20% drawdown simulation.",
      "Apply 24-hour cooling-off before applying.",
      "Cap thematic at 20% per responsible AI policy.",
    ],
    series: [55, 56, 58, 59, 62, 65, 70, 80, 76, 70, 66, 62, 58, 60],
    color: "#8B5CF6",
  },
  {
    id: "emergency",
    icon: HeartPulse,
    title: "User has emergency expense",
    user: "Hospital bill — need cash now.",
    ai: [
      "Pause auto-invest immediately.",
      "Recommend withdrawal from liquid bucket first.",
      "Preserve long-horizon equity allocation if possible.",
    ],
    series: [68, 67, 66, 64, 62, 58, 55, 52, 50, 48, 47, 46, 45, 47],
    color: "#0066D4",
  },
  {
    id: "ontrack",
    icon: CalendarCheck2,
    title: "User on track to early goal completion",
    user: "Travel goal looking strong.",
    ai: [
      "Notify user: goal projected 2 months early.",
      "Offer to reallocate surplus to next-priority goal.",
      "Keep allocation unchanged.",
    ],
    series: [40, 42, 44, 46, 48, 50, 53, 56, 58, 61, 64, 67, 70, 73],
    color: "#1FBF75",
  },
];

export default function SimulatorPage() {
  const [active, setActive] = useState(SCENARIOS[0].id);
  const s = SCENARIOS.find((x) => x.id === active)!;
  const I = s.icon;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Rebalancing Simulator"
        title="See how AI adapts to real life"
        subtitle="6 scenarios. Watch the same portfolio respond differently — and explainably."
      />

      {/* Scenario picker */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {SCENARIOS.map((sc) => {
          const I2 = sc.icon;
          const on = sc.id === active;
          return (
            <button
              key={sc.id}
              onClick={() => setActive(sc.id)}
              className={`text-left p-4 rounded-2xl border transition ${
                on
                  ? "bg-tng-blue text-white border-tng-blue"
                  : "bg-white border-black/10 hover:border-tng-blue/40"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-lg grid place-items-center mb-2 ${
                  on ? "bg-white/15 text-white" : "bg-tng-blueLight text-tng-blue"
                }`}
              >
                <I2 className="w-4 h-4" />
              </div>
              <div className="font-semibold text-sm">{sc.title}</div>
              <div className={`text-xs mt-0.5 ${on ? "text-white/80" : "text-tng-mute"}`}>
                {sc.user}
              </div>
            </button>
          );
        })}
      </div>

      <section className="grid lg:grid-cols-2 gap-4">
        <SectionCard title="Simulated portfolio path" subtitle="Indexed to 100 at scenario start">
          <Sparkline data={s.series} color={s.color} width={520} height={120} fill={`${s.color}1f`} />
          <div className="mt-3 flex items-center gap-2 text-sm">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: s.color }}
            />
            <span className="font-semibold">{s.title}</span>
            <span className="ml-auto text-tng-mute text-xs">14-week simulated horizon</span>
          </div>
        </SectionCard>

        <SectionCard
          title="AI response"
          subtitle="Explainable, deterministic, suitability-first."
          right={<I className="w-4 h-4 text-tng-blue" />}
        >
          <ol className="space-y-2.5">
            {s.ai.map((a, i) => (
              <li
                key={i}
                className="flex items-start gap-3 p-3 rounded-xl bg-tng-bg/60 border border-black/5"
              >
                <span className="w-6 h-6 rounded-full bg-tng-blue text-white text-xs font-bold grid place-items-center shrink-0">
                  {i + 1}
                </span>
                <span className="text-sm">{a}</span>
              </li>
            ))}
          </ol>
        </SectionCard>
      </section>

      <Disclaimer />
    </div>
  );
}
