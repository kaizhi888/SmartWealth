"use client";

import { useState } from "react";
import {
  Banknote,
  Calendar,
  CircleDollarSign,
  Coins,
  PauseCircle,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { Disclaimer, PageHeader, SectionCard, Toggle } from "@/components/UI";
import { usePersona } from "@/components/PersonaContext";
import { formatRM } from "@/lib/data";

export default function AutoInvestPage() {
  const { persona, ai } = usePersona();
  const [roundUp, setRoundUp] = useState(true);
  const [sweep, setSweep] = useState(true);
  const [salary, setSalary] = useState(persona.employmentType === "salaried");
  const [goalMonthly, setGoalMonthly] = useState(true);
  const [gigAdaptive, setGigAdaptive] = useState(persona.employmentType === "gig");
  const [pauseLow, setPauseLow] = useState(true);

  const [minBalance, setMinBalance] = useState(150);
  const [emergencyReserve, setEmergencyReserve] = useState(persona.monthlySpending * 3);
  const [monthlyCap, setMonthlyCap] = useState(ai.portfolio.recommendedMonthly * 1.5);
  const [salaryPct, setSalaryPct] = useState(10);
  const [coolingOff, setCoolingOff] = useState(true);
  const [confirmRisk, setConfirmRisk] = useState(true);

  const rules = [
    {
      icon: Coins,
      title: "Round-up investing",
      desc: "Spend RM 9.20 → invest RM 0.80 spare change.",
      example: "Last 7 days: RM 6.30 round-ups invested.",
      on: roundUp,
      set: setRoundUp,
    },
    {
      icon: Wallet,
      title: "Daily spare balance sweep",
      desc: `Invest wallet balance above ${formatRM(minBalance)}.`,
      example: "Today's idle balance: RM 178 → swept RM 28 to money market.",
      on: sweep,
      set: setSweep,
    },
    {
      icon: Banknote,
      title: "Salary-based auto-invest",
      desc: `Invest ${salaryPct}% after salary inflow is detected.`,
      example: "Apr salary RM 5,200 → auto-invested RM 520.",
      on: salary,
      set: setSalary,
    },
    {
      icon: Calendar,
      title: "Goal-based monthly investing",
      desc: "Recurring contribution toward each active goal.",
      example: persona.goals[0] && `${persona.goals[0].emoji} ${persona.goals[0].goalName}: ${formatRM(persona.goals[0].monthlyContribution)}/mo`,
      on: goalMonthly,
      set: setGoalMonthly,
    },
    {
      icon: Sparkles,
      title: "Gig worker adaptive investing",
      desc: "Invest only when weekly income exceeds your 8-week baseline.",
      example: "This week: 92% of baseline → AI paused contribution.",
      on: gigAdaptive,
      set: setGigAdaptive,
    },
    {
      icon: PauseCircle,
      title: "Pause when wallet balance is low",
      desc: `Skip auto-invest if wallet < ${formatRM(minBalance)}.`,
      example: "Triggered 2x this month → contributions skipped, no penalty.",
      on: pauseLow,
      set: setPauseLow,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Auto-Invest Rules"
        title="From spending to investing, automatically"
        subtitle="Configure how SmartWealth AI converts daily wallet activity into your portfolio. Safety controls always on."
      />

      <section className="grid md:grid-cols-2 gap-4">
        {rules.map((r) => {
          const I = r.icon;
          return (
            <div
              key={r.title}
              className={`card border-2 transition ${
                r.on ? "border-tng-blue/30" : "border-transparent"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-tng-blueLight grid place-items-center text-tng-blue">
                  <I className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold">{r.title}</h3>
                  <p className="text-xs text-tng-mute mt-0.5">{r.desc}</p>
                  {r.example && (
                    <div className="mt-2.5 p-2.5 rounded-lg bg-tng-bg/60 text-[11px] font-medium text-tng-ink/80">
                      {r.example}
                    </div>
                  )}
                </div>
                <Toggle
                  on={r.on}
                  onChange={r.set}
                  label=""
                  description={undefined}
                />
              </div>
            </div>
          );
        })}
      </section>

      <SectionCard
        title="Safety controls"
        subtitle="Always-on guardrails. AI will not exceed these."
        right={
          <span className="pill bg-emerald-50 text-emerald-700">
            <ShieldCheck className="w-3.5 h-3.5" /> Active
          </span>
        }
      >
        <div className="grid md:grid-cols-2 gap-5">
          <RangeRow
            icon={<Wallet className="w-4 h-4" />}
            label="Minimum wallet balance protection"
            value={minBalance}
            onChange={setMinBalance}
            min={0}
            max={1000}
            step={10}
            unit="RM"
          />
          <RangeRow
            icon={<ShieldCheck className="w-4 h-4" />}
            label="Emergency cash reserve"
            value={emergencyReserve}
            onChange={setEmergencyReserve}
            min={0}
            max={persona.monthlySpending * 6}
            step={50}
            unit="RM"
            hint={`${(emergencyReserve / persona.monthlySpending).toFixed(1)}× monthly spending`}
          />
          <RangeRow
            icon={<CircleDollarSign className="w-4 h-4" />}
            label="Max monthly investment cap"
            value={monthlyCap}
            onChange={setMonthlyCap}
            min={0}
            max={ai.portfolio.recommendedMonthly * 3}
            step={50}
            unit="RM"
          />
          <RangeRow
            icon={<Banknote className="w-4 h-4" />}
            label="Salary auto-invest %"
            value={salaryPct}
            onChange={setSalaryPct}
            min={0}
            max={30}
            step={1}
            unit="%"
          />
        </div>

        <div className="mt-5 grid md:grid-cols-2 gap-3">
          <div className="rounded-xl border border-black/5 p-3.5 bg-white">
            <Toggle
              on={coolingOff}
              onChange={setCoolingOff}
              label="24-hour cooling-off period"
              description="When you increase risk significantly, AI requires a 24h confirm window."
            />
          </div>
          <div className="rounded-xl border border-black/5 p-3.5 bg-white">
            <Toggle
              on={confirmRisk}
              onChange={setConfirmRisk}
              label="Confirm before high-risk allocation"
              description="Require explicit consent if thematic / equity exceeds your risk band."
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="One-tap pause"
        subtitle="Use this any time you need full manual control."
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="btn bg-rose-50 text-rose-700 hover:bg-rose-100 flex-1">
            <PauseCircle className="w-4 h-4" /> Pause all auto-invest
          </button>
          <button className="btn-ghost flex-1">Withdraw to TNG wallet</button>
          <button className="btn bg-white border border-black/10 text-tng-ink hover:border-tng-blue/40 flex-1">
            Talk to human support
          </button>
        </div>
      </SectionCard>

      <Disclaimer />
    </div>
  );
}

function RangeRow({
  icon,
  label,
  value,
  onChange,
  min,
  max,
  step,
  unit,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  unit: string;
  hint?: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 text-xs font-semibold text-tng-mute uppercase tracking-wider mb-1.5">
        <span className="text-tng-blue">{icon}</span>
        {label}
      </div>
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-tng-blue"
      />
      <div className="flex items-center justify-between text-sm">
        <span className="font-bold tabular-nums">
          {unit === "RM" ? `RM ${value.toLocaleString()}` : `${value}${unit}`}
        </span>
        {hint && <span className="text-tng-mute text-xs">{hint}</span>}
      </div>
    </div>
  );
}
