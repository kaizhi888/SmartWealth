"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Brain,
  CircleDollarSign,
  Coins,
  Cloud,
  Gem,
  PauseCircle,
  PlayCircle,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  Disclaimer,
  PageHeader,
  RiskBadge,
  SectionCard,
  StatCard,
} from "@/components/UI";
import { Bar, Donut, Legend, ProgressRing, Sparkline } from "@/components/Charts";
import { usePersona } from "@/components/PersonaContext";
import { formatRM, TRANSACTIONS } from "@/lib/data";
import { explanationFor } from "@/lib/ai";
import { motion, AnimatePresence } from "framer-motion";
import {
  CoinPop,
  CountUp,
  FadeUp,
  HoverLift,
  PulseDot,
  StaggerGroup,
  StaggerItem,
} from "@/components/Motion";

export default function DashboardPage() {
  const { persona, ai, health } = usePersona();
  const { portfolio } = ai;

  const [autoTopUp, setAutoTopUp] = useState(true);
  const [paused, setPaused] = useState(false);

  // simulate unified portfolio value
  const totalInvested = persona.savingsLevel * 0.55;
  const portfolioValue = totalInvested * 1.062;
  const gain = portfolioValue - totalInvested;

  const eMas = portfolioValue * 0.18;
  const moomoo = portfolioValue * 0.62;
  const cashFunds = portfolioValue - eMas - moomoo;

  const series = [42, 44, 43, 47, 49, 48, 52, 55, 54, 58, 60, 64, 63, 68];

  const insight = aiInsight(persona, ai);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`Hi ${persona.name} ${persona.avatar}`}
        title="Your SmartWealth dashboard"
        subtitle="Unified across e-Mas (TNG GOinvest) and Moomoo · powered by AWS + Alibaba"
        actions={
          <>
            <RiskBadge score={portfolio.riskScore} />
            <Link href="/auto-invest" className="btn-ghost">
              <Coins className="w-4 h-4" /> Auto-invest rules
            </Link>
            <Link href="/portfolio" className="btn-primary">
              <ArrowUpRight className="w-4 h-4" /> Top up
            </Link>
          </>
        }
      />

      {/* Hero balance card (TNG eWallet signature) */}
      <motion.section
        key={persona.id + "-balance"}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-tng-blue via-tng-blueDark to-[#001E48] text-white p-6 md:p-8 shadow-soft"
      >
        <motion.div
          className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-tng-yellow/25 blur-3xl"
          animate={{ x: [0, 10, -8, 0], y: [0, -8, 6, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative flex flex-col md:flex-row md:items-end gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider font-semibold text-white/70">
              <PulseDot color="#FFCC00" />
              SmartWealth balance · live
            </div>
            <div className="mt-1 text-4xl md:text-5xl font-extrabold tabular-nums">
              <CountUp value={portfolioValue} prefix="RM " decimals={2} />
            </div>
            <div className="mt-1 text-sm text-white/80">
              <span className="text-tng-yellow font-bold">+{formatRM(gain)}</span>{" "}
              <span className="text-white/70">
                ({((gain / totalInvested) * 100).toFixed(1)}% all-time)
              </span>
            </div>
          </div>
          <div className="md:ml-auto">
            <Sparkline data={series} width={260} height={70} color="#FFCC00" fill="rgba(255,204,0,0.18)" />
          </div>
        </div>
      </motion.section>

      {/* Top stats */}
      <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4" delay={0.08}>
        <StaggerItem>
          <StatCard
            label="Total invested"
            value={formatRM(totalInvested)}
            hint={`Auto-invested this month: ${formatRM(persona.savingsLevel * 0.04)}`}
            accent="blue"
          />
        </StaggerItem>
        <StaggerItem>
          <StatCard
            label="Auto-invested · 30d"
            value={formatRM(persona.savingsLevel * 0.04)}
            trend={`+${formatRM(7.6)} this week`}
            hint="Round-ups + sweep + salary"
            accent="yellow"
          />
        </StaggerItem>
        <StaggerItem>
          <StatCard
            label="Monthly progress"
            value={`${Math.round(((persona.savingsLevel * 0.04) / portfolio.recommendedMonthly) * 100)}%`}
            hint={`Target ${formatRM(portfolio.recommendedMonthly)}/mo`}
            accent="green"
          />
        </StaggerItem>
        <StaggerItem>
          <StatCard
            label="AI Financial Health"
            value={`${health.total}/100`}
            hint="6-factor explainable score"
            accent="rose"
          />
        </StaggerItem>
      </StaggerGroup>

      {/* Auto top-up + AI insight */}
      <section className="grid lg:grid-cols-3 gap-4">
        <FadeUp delay={0.05} className="card lg:col-span-2 relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 w-40 h-40 rounded-full bg-tng-yellow/20 blur-2xl" />
          <div className="relative">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-tng-blueLight grid place-items-center text-tng-blue">
                <Brain className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-wider text-tng-blue font-bold">
                  AI Insight of the Day
                </div>
                <h3 className="font-bold text-lg leading-snug mt-0.5">{insight.headline}</h3>
                <p className="text-sm text-tng-mute mt-1 max-w-2xl">{insight.body}</p>
                <div className="mt-3 flex items-center gap-2 flex-wrap">
                  <Link href="/explainability" className="btn-ghost">
                    <Sparkles className="w-4 h-4" /> Why this decision?
                  </Link>
                  <Link href="/simulator" className="btn bg-white border border-black/10 text-tng-ink hover:border-tng-blue/40">
                    What if market drops 20%?
                  </Link>
                </div>
              </div>
              <div className="ml-auto hidden md:block">
                <Sparkline data={series} width={200} height={64} />
              </div>
            </div>
          </div>
        </FadeUp>

        <FadeUp delay={0.12} className="card flex flex-col">
          <div className="section-title">Auto Top-Up</div>
          <h3 className="font-bold text-lg mt-1">Round-ups & sweep</h3>
          <p className="text-xs text-tng-mute mt-1">
            Convert spare change and idle balance into your portfolio automatically.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <Mini label="This week" value={formatRM(7.6)} />
            <Mini label="This month" value={formatRM(persona.savingsLevel * 0.04)} />
          </div>
          <motion.button
            onClick={() => setAutoTopUp((v) => !v)}
            whileTap={{ scale: 0.98 }}
            className={`mt-4 w-full flex items-center gap-3 p-3 rounded-2xl border transition-colors ${
              autoTopUp
                ? "bg-tng-blue text-white border-tng-blue"
                : "bg-white border-black/10 hover:border-tng-blue/40"
            }`}
          >
            <motion.span
              animate={{ backgroundColor: autoTopUp ? "#FFCC00" : "rgba(0,0,0,0.15)" }}
              className="w-10 h-6 rounded-full p-0.5"
            >
              <motion.span
                layout
                className="block w-5 h-5 rounded-full bg-white shadow"
                animate={{ x: autoTopUp ? 16 : 0 }}
                transition={{ type: "spring", stiffness: 700, damping: 30 }}
              />
            </motion.span>
            <AnimatePresence mode="wait">
              <motion.span
                key={autoTopUp ? "on" : "off"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="font-semibold text-sm"
              >
                {autoTopUp ? "Auto Top-Up: ON" : "Auto Top-Up: OFF"}
              </motion.span>
            </AnimatePresence>
          </motion.button>
          <button
            onClick={() => setPaused((v) => !v)}
            className="mt-2 w-full inline-flex items-center justify-center gap-2 text-xs font-semibold text-tng-mute hover:text-tng-ink"
          >
            {paused ? (
              <>
                <PlayCircle className="w-4 h-4" /> Resume auto-invest
              </>
            ) : (
              <>
                <PauseCircle className="w-4 h-4" /> One-tap pause
              </>
            )}
          </button>
        </FadeUp>
      </section>

      {/* Allocation + unified accounts */}
      <section className="grid lg:grid-cols-3 gap-4">
        <SectionCard
          title="Portfolio allocation"
          subtitle={`Profile: ${portfolio.profileType}`}
          right={<RiskBadge score={portfolio.riskScore} />}
          className="lg:col-span-2"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <Donut
              data={portfolio.allocations}
              centerTop="Allocation"
              centerBottom={`${portfolio.allocations.length} buckets`}
            />
            <div className="flex-1 w-full">
              <Legend data={portfolio.allocations} />
              <p className="mt-4 text-xs text-tng-mute">
                {explanationFor(persona, portfolio.profileType)}
              </p>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Connected accounts" subtitle="Unified by SmartWealth AI">
          <ul className="space-y-2.5">
            <AccountRow
              icon={<Gem className="w-4 h-4" />}
              tint="bg-tng-yellow/20 text-tng-yellowDark"
              name="e-Mas (TNG GOinvest)"
              detail="Gold-backed savings"
              value={eMas}
            />
            <AccountRow
              icon={<TrendingUp className="w-4 h-4" />}
              tint="bg-tng-blueLight text-tng-blue"
              name="Moomoo Brokerage"
              detail="Equity & ETF · MY/US"
              value={moomoo}
            />
            <AccountRow
              icon={<CircleDollarSign className="w-4 h-4" />}
              tint="bg-emerald-50 text-emerald-700"
              name="Cash & Money Market"
              detail="TNG eWallet idle balance sweep"
              value={cashFunds}
            />
          </ul>
          <div className="mt-4 p-3 rounded-xl bg-tng-bg/60 border border-black/5 text-[11px] text-tng-mute flex items-start gap-2">
            <Cloud className="w-3.5 h-3.5 mt-0.5 shrink-0" />
            <span>
              Real-time prices via <strong>Moomoo OpenAPI</strong>; analytics on{" "}
              <strong>Alibaba PolarDB</strong>; recommendations from{" "}
              <strong>AWS Bedrock</strong>.
            </span>
          </div>
        </SectionCard>
      </section>

      {/* Health + Goals */}
      <section className="grid lg:grid-cols-3 gap-4">
        <SectionCard title="AI Financial Health Score" subtitle="0–100, 6 weighted factors">
          <div className="flex items-center gap-6">
            <ProgressRing value={health.total} size={140} label="Health" caption="6-factor explainable" />
            <div className="flex-1">
              {health.parts.map((p) => (
                <div key={p.label} className="mb-2.5">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium">{p.label}</span>
                    <span className="tabular-nums text-tng-mute">{p.value}</span>
                  </div>
                  <Bar value={p.value} />
                </div>
              ))}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Your goals" className="lg:col-span-2">
          <ul className="space-y-3">
            {persona.goals.map((g) => {
              const pct = Math.min(100, (g.currentProgress / g.targetAmount) * 100);
              return (
                <li key={g.id} className="rounded-2xl border border-black/5 p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-tng-bg grid place-items-center text-xl">
                      {g.emoji}
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm">{g.goalName}</div>
                      <div className="text-[11px] text-tng-mute">
                        Target {formatRM(g.targetAmount)} · by {new Date(g.targetDate).toLocaleDateString("en-MY", { month: "short", year: "numeric" })} · {g.priority} priority
                      </div>
                    </div>
                    <div className="ml-auto text-right">
                      <div className="text-sm font-bold tabular-nums">{formatRM(g.currentProgress)}</div>
                      <div className="text-[11px] text-tng-mute">{Math.round(pct)}%</div>
                    </div>
                  </div>
                  <div className="mt-2.5">
                    <Bar value={pct} color={pct >= 100 ? "#1FBF75" : "#0066D4"} />
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-tng-mute">
                    <span className="pill bg-tng-bg/60 text-tng-ink">
                      Need {formatRM(g.monthlyContribution)}/mo
                    </span>
                    <span className="pill bg-emerald-50 text-emerald-700">
                      AI: on track
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </SectionCard>
      </section>

      {/* Recent auto-invested transactions */}
      <SectionCard
        title="Recent auto-invested activity"
        subtitle="Round-ups + salary sweep + scheduled goal contributions"
        right={
          <Link href="/auto-invest" className="text-xs font-semibold text-tng-blue">
            Manage rules →
          </Link>
        }
      >
        <div className="overflow-x-auto -mx-2">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wider text-tng-mute">
                <th className="px-2 py-2">Date</th>
                <th className="px-2 py-2">Merchant / source</th>
                <th className="px-2 py-2">Category</th>
                <th className="px-2 py-2 text-right">Amount</th>
                <th className="px-2 py-2 text-right">Auto-invested</th>
              </tr>
            </thead>
            <tbody>
              {TRANSACTIONS.map((t, i) => (
                <motion.tr
                  key={t.id}
                  className="border-t border-black/5"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20px" }}
                  transition={{ delay: 0.05 * i, duration: 0.35 }}
                >
                  <td className="px-2 py-2.5 text-tng-mute">{t.date}</td>
                  <td className="px-2 py-2.5 font-medium">{t.merchant}</td>
                  <td className="px-2 py-2.5">
                    <span className="pill bg-tng-bg/60">{t.category}</span>
                  </td>
                  <td className="px-2 py-2.5 text-right tabular-nums">{formatRM(t.amount)}</td>
                  <td className="px-2 py-2.5 text-right tabular-nums font-semibold text-tng-blue">
                    <CoinPop amount={formatRM(t.autoInvestedAmount).replace("RM ", "")} />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <Disclaimer />
    </div>
  );
}

function aiInsight(persona: any, ai: any): { headline: string; body: string } {
  const t = ai.portfolio.profileType as string;
  if (persona.id === "raj")
    return {
      headline: "Your weekly inflow is below baseline. Auto-invest paused.",
      body:
        "I'll resume contributions only after your weekly wallet inflow exceeds your 8-week average. Your emergency reserve is preserved.",
    };
  if (persona.id === "aina")
    return {
      headline: "RM 6.30 invested this week from spare change.",
      body:
        "Tiny round-ups are adding up — you're 12% of the way to your laptop goal. I'll keep top-ups capped at RM5 per transaction.",
    };
  if (persona.id === "tan")
    return {
      headline: "Capital protected. Volatility absorbed.",
      body:
        "Markets dropped ~3% this week but your conservative tilt limited drawdown to -0.4%. No rebalance needed.",
    };
  if (persona.id === "farah")
    return {
      headline: "Shariah-compliant filters active across all funds.",
      body:
        "Every instrument in your portfolio is Shariah-screened. Sukuk allocation rebalanced to maintain 30%.",
    };
  if (persona.id === "meiling")
    return {
      headline: "On track to reach your 10-year goal 8 months early.",
      body:
        "Equity tilt outperformed by 1.4% this month. I capped thematic exposure at 10% to keep responsible diversification.",
    };
  if (t === "Balanced Builder")
    return {
      headline: "Spending up 18% this month — auto-invest temporarily lowered.",
      body:
        "I reduced your salary auto-invest from 10% → 6% to protect cashflow. Your home deposit goal is still on track.",
    };
  return {
    headline: "Your portfolio remains within your selected risk range.",
    body: "Volatility is elevated this week, but no rebalancing action is required. Keeping you informed.",
  };
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-black/5 px-3 py-2 bg-tng-bg/60">
      <div className="text-[10px] uppercase tracking-wider text-tng-mute font-semibold">{label}</div>
      <div className="font-bold text-sm tabular-nums">{value}</div>
    </div>
  );
}

function AccountRow({
  icon,
  tint,
  name,
  detail,
  value,
}: {
  icon: React.ReactNode;
  tint: string;
  name: string;
  detail: string;
  value: number;
}) {
  return (
    <li className="flex items-center gap-3 p-3 rounded-xl border border-black/5">
      <div className={`w-9 h-9 rounded-lg grid place-items-center ${tint}`}>{icon}</div>
      <div className="min-w-0">
        <div className="text-sm font-semibold truncate">{name}</div>
        <div className="text-[11px] text-tng-mute">{detail}</div>
      </div>
      <div className="ml-auto text-right">
        <div className="text-sm font-bold tabular-nums">{formatRM(value)}</div>
        <div className="text-[11px] text-emerald-600 font-semibold">live</div>
      </div>
    </li>
  );
}
