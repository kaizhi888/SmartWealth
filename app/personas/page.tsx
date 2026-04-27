"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Disclaimer, PageHeader, RiskBadge, SectionCard } from "@/components/UI";
import { Donut } from "@/components/Charts";
import { usePersona } from "@/components/PersonaContext";
import { buildPortfolio } from "@/lib/ai";
import { formatRM } from "@/lib/data";
import { motion } from "framer-motion";
import { StaggerGroup, StaggerItem } from "@/components/Motion";

const HIGHLIGHTS: Record<string, string> = {
  aina: "RM1 spare-change investing",
  kumar: "Salary-based auto-invest",
  meiling: "AI rebalancing & volatility simulator",
  farah: "Islamic money market, sukuk, Shariah equity",
  raj: "Adaptive investing on weekly cashflow",
  tan: "Capital preservation & high liquidity",
};

export default function PersonasPage() {
  const { persona, personas, setPersonaId } = usePersona();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Persona Demo Mode"
        title="One AI · six very different users"
        subtitle="Switch personas to see how SmartWealth AI reshapes the same engine for each life stage."
        actions={
          <Link href="/dashboard" className="btn-primary">
            Open dashboard <ArrowRight className="w-4 h-4" />
          </Link>
        }
      />

      <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" delay={0.07}>
        {personas.map((p) => {
          const ai = buildPortfolio(p);
          const active = p.id === persona.id;
          return (
            <StaggerItem key={p.id}>
              <motion.button
                onClick={() => setPersonaId(p.id)}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.985 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className={`relative w-full text-left card transition group overflow-hidden ${
                  active ? "" : "hover:border-tng-blue/30"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="persona-card-active"
                    className="absolute inset-0 rounded-3xl ring-2 ring-tng-blue pointer-events-none"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  />
                )}
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-2xl bg-tng-bg grid place-items-center text-2xl">
                  {p.avatar}
                </div>
                <div className="min-w-0">
                  <div className="font-bold">
                    {p.name}{" "}
                    <span className="text-tng-mute text-xs font-normal">· {p.ageRange}</span>
                  </div>
                  <div className="text-xs text-tng-mute capitalize">
                    {p.employmentType} · {p.incomeRange}
                  </div>
                </div>
                <div className="ml-auto">
                  <RiskBadge score={ai.portfolio.riskScore} />
                </div>
              </div>
              <p className="text-sm text-tng-mute mt-3">{p.blurb}</p>
              <div className="mt-3 flex items-center gap-3">
                <Donut data={ai.portfolio.allocations} size={110} strokeWidth={16} />
                <ul className="text-xs space-y-1 flex-1">
                  {ai.portfolio.allocations.slice(0, 4).map((a) => (
                    <li key={a.label} className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-sm shrink-0"
                        style={{ background: a.color }}
                      />
                      <span className="truncate">{a.label}</span>
                      <span className="ml-auto tabular-nums font-semibold">{a.pct}%</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                <span className="pill bg-tng-blueLight text-tng-blue">
                  {ai.portfolio.profileType}
                </span>
                <span className="pill bg-tng-yellow/20 text-tng-ink">
                  Min {formatRM(ai.portfolio.minTopUp)}
                </span>
                <span className="pill bg-tng-bg/80 text-tng-ink">
                  {HIGHLIGHTS[p.id]}
                </span>
              </div>
              </motion.button>
            </StaggerItem>
          );
        })}
      </StaggerGroup>

      <SectionCard
        title="How they differ"
        subtitle="Same scoring engine, different inputs → different responsible outputs."
      >
        <div className="overflow-x-auto -mx-2">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wider text-tng-mute">
                <th className="px-2 py-2">Persona</th>
                <th className="px-2 py-2">Profile</th>
                <th className="px-2 py-2">Risk</th>
                <th className="px-2 py-2">Cashflow</th>
                <th className="px-2 py-2">Emergency</th>
                <th className="px-2 py-2">Min top-up</th>
                <th className="px-2 py-2">Highlight</th>
              </tr>
            </thead>
            <tbody>
              {personas.map((p) => {
                const ai = buildPortfolio(p);
                return (
                  <tr key={p.id} className="border-t border-black/5">
                    <td className="px-2 py-2 font-semibold">
                      {p.avatar} {p.name}
                    </td>
                    <td className="px-2 py-2">{ai.portfolio.profileType}</td>
                    <td className="px-2 py-2 tabular-nums">{ai.portfolio.riskScore}/100</td>
                    <td className="px-2 py-2 tabular-nums">{p.cashflowStability}/100</td>
                    <td className="px-2 py-2">{p.emergencyMonths.toFixed(1)} mo</td>
                    <td className="px-2 py-2">{formatRM(ai.portfolio.minTopUp)}</td>
                    <td className="px-2 py-2 text-tng-mute">{HIGHLIGHTS[p.id]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <Disclaimer />
    </div>
  );
}
