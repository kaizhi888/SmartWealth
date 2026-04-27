"use client";

import {
  Brain,
  Cloud,
  HeartHandshake,
  ShieldCheck,
  Trophy,
  TrendingUp,
} from "lucide-react";
import { Disclaimer, PageHeader, SectionCard, StatCard } from "@/components/UI";
import { Bar, ProgressRing, Sparkline } from "@/components/Charts";
import Link from "next/link";

const KPIS = [
  { label: "Simulated users onboarded", value: "12,847", trend: "+1,204 this week", accent: "blue" as const },
  { label: "Avg savings improvement", value: "+34%", trend: "vs baseline cohort", accent: "green" as const },
  { label: "Users protected from over-invest", value: "97.4%", trend: "auto-cap policy hits", accent: "yellow" as const },
  { label: "Scam / fraud warnings triggered", value: "3,512", trend: "98.6% successfully blocked", accent: "rose" as const },
];

const SCORES = [
  { label: "Financial inclusion", value: 91, hint: "RM1 micro-invest + gig + Shariah coverage" },
  { label: "AI explainability", value: 94, hint: "Every decision has a 'why' card + audit log" },
  { label: "Portfolio suitability", value: 89, hint: "Suitability check on 100% of recommendations" },
  { label: "Responsible AI guardrails", value: 96, hint: "Risk caps, cooling-off, human escalation" },
  { label: "Cross-cloud reliability", value: 88, hint: "AWS + Alibaba dual region failover" },
  { label: "User control & consent", value: 95, hint: "One-tap pause + manual override" },
];

const series = [10, 14, 18, 24, 30, 38, 47, 55, 60, 66, 72, 81, 88, 95];

export default function JudgePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Hackathon Judge Dashboard"
        title="TNG + Moomoo + AWS + Alibaba = Win-Win"
        subtitle="Impact metrics, responsible-AI scores and architecture at a glance."
        actions={
          <>
            <Link href="/architecture" className="btn-ghost">
              <Cloud className="w-4 h-4" /> Multi-cloud
            </Link>
            <Link href="/personas" className="btn-primary">
              <Trophy className="w-4 h-4" /> Run persona demo
            </Link>
          </>
        }
      />

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {KPIS.map((k) => (
          <StatCard key={k.label} {...k} />
        ))}
      </section>

      <section className="grid lg:grid-cols-3 gap-4">
        <SectionCard title="User onboarding curve" subtitle="14-day simulated rollout">
          <Sparkline data={series} width={520} height={120} />
          <div className="mt-3 grid grid-cols-3 gap-3 text-sm">
            <Mini t="Day 1" v="412" />
            <Mini t="Day 7" v="3,108" />
            <Mini t="Day 14" v="12,847" />
          </div>
        </SectionCard>

        <SectionCard title="Responsible AI score" subtitle="0–100 weighted by guardrails active">
          <div className="flex items-center gap-5">
            <ProgressRing value={94} size={140} label="RAI" caption="Explainability + safety" />
            <ul className="text-xs flex-1 space-y-1">
              <li className="flex justify-between"><span>Explainable</span><strong>96</strong></li>
              <li className="flex justify-between"><span>Suitability</span><strong>92</strong></li>
              <li className="flex justify-between"><span>Risk caps</span><strong>97</strong></li>
              <li className="flex justify-between"><span>Audit trail</span><strong>99</strong></li>
              <li className="flex justify-between"><span>Cooling-off</span><strong>88</strong></li>
            </ul>
          </div>
        </SectionCard>

        <SectionCard title="Inclusion impact" subtitle="Coverage by underserved segment">
          <ul className="space-y-2.5">
            {[
              { l: "Students / first-time", v: 88 },
              { l: "Gig workers", v: 81 },
              { l: "Low-income (< RM 2k)", v: 76 },
              { l: "Shariah-only users", v: 92 },
              { l: "Near-retirement", v: 84 },
            ].map((x) => (
              <li key={x.l}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold">{x.l}</span>
                  <span className="tabular-nums">{x.v}</span>
                </div>
                <Bar value={x.v} color="#1FBF75" />
              </li>
            ))}
          </ul>
        </SectionCard>
      </section>

      <SectionCard title="Hackathon scorecard" subtitle="Self-assessed against judging rubric">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SCORES.map((s) => (
            <div key={s.label}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-semibold">{s.label}</span>
                <span className="tabular-nums font-bold">{s.value}</span>
              </div>
              <Bar value={s.value} />
              <div className="text-xs text-tng-mute mt-1">{s.hint}</div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Why this wins"
        subtitle="Three judge-friendly takeaways"
      >
        <div className="grid md:grid-cols-3 gap-4">
          <Win
            icon={HeartHandshake}
            tint="bg-emerald-50 text-emerald-700"
            title="Financial Inclusion"
            body="From RM1 spare-change for students to adaptive plans for gig workers and Shariah-compliant portfolios — one product, every Malaysian."
          />
          <Win
            icon={ShieldCheck}
            tint="bg-rose-50 text-rose-700"
            title="Security & Responsible AI"
            body="Scam guards, emotional-investing detection, suitability caps, cooling-off, full audit trail and human escalation."
          />
          <Win
            icon={Brain}
            tint="bg-tng-blueLight text-tng-blue"
            title="Innovation"
            body="Cross-cloud AI: AWS Bedrock for explanations, SageMaker for risk classification, Alibaba PolarDB for analytics, Moomoo for live execution."
          />
        </div>
      </SectionCard>

      <SectionCard title="Hackathon end-to-end checklist" subtitle="All 4 parts wired together.">
        <ol className="grid md:grid-cols-2 gap-3 text-sm">
          {[
            "TNG Mini Program · Invest AI tab inside GOinvest with unified portfolio + AI cards + auto top-up.",
            "AWS · Lambda for risk profile, Bedrock explanation, SageMaker classifier, DynamoDB session, API Gateway endpoint.",
            "Moomoo + Alibaba · OpenAPI prices → PolarDB → order execution → audit logs in KMS + OSS → confirmation back via API Gateway.",
            "Cross-cloud demo · TNG UI → AWS rec → Alibaba price → Moomoo order → confirmation, with 3 simulated personas (gig / student / retiree).",
          ].map((x, i) => (
            <li key={i} className="flex gap-3 p-3.5 rounded-xl border border-black/5 bg-tng-bg/60">
              <span className="w-7 h-7 rounded-full bg-tng-blue text-white grid place-items-center text-xs font-bold shrink-0">
                {i + 1}
              </span>
              <span>{x}</span>
            </li>
          ))}
        </ol>
      </SectionCard>

      <Disclaimer />
    </div>
  );
}

function Mini({ t, v }: { t: string; v: string }) {
  return (
    <div className="rounded-xl border border-black/5 px-3 py-2.5 bg-tng-bg/60">
      <div className="text-[10px] uppercase tracking-wider text-tng-mute font-semibold">{t}</div>
      <div className="font-bold text-sm tabular-nums">{v}</div>
    </div>
  );
}

function Win({
  icon: Icon,
  tint,
  title,
  body,
}: {
  icon: any;
  tint: string;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-2xl border border-black/5 p-4 bg-white">
      <div className={`w-10 h-10 rounded-xl grid place-items-center mb-2.5 ${tint}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="font-bold">{title}</div>
      <p className="text-sm text-tng-mute mt-1">{body}</p>
    </div>
  );
}
