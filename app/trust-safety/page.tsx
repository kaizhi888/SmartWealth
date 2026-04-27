"use client";

import {
  AlertTriangle,
  Eye,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Disclaimer, PageHeader, SectionCard } from "@/components/UI";
import { SAFETY_EVENTS } from "@/lib/data";

const FEATURES = [
  {
    icon: ShieldAlert,
    title: "Scam warning before top-up",
    desc: "AI shows a one-step scam awareness card before any first-time investment top-up to a new instrument.",
  },
  {
    icon: Eye,
    title: "Unusual withdrawal detection",
    desc: "Behavioural baseline per user; out-of-pattern withdrawals trigger biometric reconfirm.",
  },
  {
    icon: AlertTriangle,
    title: "Sudden risk-spike block",
    desc: "If a user moves >40% of portfolio to high-risk in 24h, AI requires cooling-off and human review.",
  },
  {
    icon: UserCheck,
    title: "Third-party account change",
    desc: "Beneficiary or linked-account changes from new sessions are blocked pending biometric + OTP.",
  },
  {
    icon: ShieldCheck,
    title: "Emotional investing detection",
    desc: "Detects hype-following and FOMO patterns. Shows downside simulation before allowing change.",
  },
];

export default function TrustSafetyPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Trust & Safety"
        title="Investing safely, by default"
        subtitle="Layered safeguards across scam, fraud, suitability and emotional-investing detection."
      />

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {FEATURES.map((f) => {
          const I = f.icon;
          return (
            <div key={f.title} className="card">
              <div className="w-10 h-10 rounded-xl bg-rose-50 grid place-items-center text-rose-600 mb-2.5">
                <I className="w-5 h-5" />
              </div>
              <div className="font-bold">{f.title}</div>
              <p className="text-sm text-tng-mute mt-1">{f.desc}</p>
            </div>
          );
        })}
      </section>

      <SectionCard
        title="Live safety events"
        subtitle="Audit trail of fraud, scam and suitability interventions."
      >
        <ul className="space-y-3">
          {SAFETY_EVENTS.map((e) => {
            const tone =
              e.severity === "critical"
                ? "bg-rose-50 text-rose-800 border-rose-200"
                : e.severity === "warn"
                ? "bg-amber-50 text-amber-800 border-amber-200"
                : "bg-emerald-50 text-emerald-800 border-emerald-200";
            return (
              <li
                key={e.id}
                className={`p-4 rounded-2xl border ${tone}`}
              >
                <div className="flex items-start gap-3">
                  <span className="pill bg-white/70 text-current capitalize">
                    {e.type.replace(/_/g, " ")}
                  </span>
                  <div className="ml-auto text-[11px] uppercase tracking-wider font-bold">
                    {e.severity}
                  </div>
                </div>
                <div className="mt-2 font-semibold">{e.message}</div>
                <div className="mt-1 text-sm">
                  <span className="font-bold">Action:</span> {e.recommendedAction}
                </div>
                <div className="mt-1 text-[11px] text-current/70">{e.date}</div>
              </li>
            );
          })}
        </ul>
      </SectionCard>

      <SectionCard
        title="Emotional investing intervention"
        subtitle="Example AI dialog the user sees in real time."
      >
        <div className="rounded-2xl bg-tng-blueLight/60 p-5 max-w-2xl">
          <div className="text-xs uppercase tracking-wider font-bold text-tng-blue">
            SmartWealth AI
          </div>
          <p className="mt-2 text-sm">
            “You are increasing risk after seeing market hype. Please review the downside
            simulation. SmartWealth AI applied a 24-hour cooling-off before this change can
            take effect — you can still cancel anytime.”
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button className="btn-primary">View downside</button>
            <button className="btn-ghost">Cancel change</button>
            <button className="btn bg-white border border-black/10 text-tng-ink hover:border-tng-blue/40">
              Talk to human
            </button>
          </div>
        </div>
      </SectionCard>

      <Disclaimer />
    </div>
  );
}
