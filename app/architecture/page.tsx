"use client";

import {
  Activity,
  AlertCircle,
  ArrowRight,
  Brain,
  Cloud,
  Database,
  KeyRound,
  Layers,
  LineChart,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { Disclaimer, PageHeader, SectionCard } from "@/components/UI";

export default function ArchitecturePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Multi-Cloud Architecture"
        title="Why two clouds — purposefully"
        subtitle="TNG eWallet · AWS (AI + serverless) · Alibaba Cloud (APAC analytics + sovereign storage) · Moomoo (licensed broker)."
      />

      {/* Layered diagram */}
      <div className="card overflow-x-auto">
        <div className="min-w-[860px] grid grid-cols-12 gap-3">
          {/* Row 1: TNG client */}
          <Lane
            color="#0066D4"
            title="Client · TNG eWallet"
            subtitle="Mini Program · GOinvest · Invest AI tab"
            span={12}
            items={[
              { icon: Smartphone, label: "Invest AI tab UI" },
              { icon: Activity, label: "Unified portfolio (e-Mas + Moomoo)" },
              { icon: Layers, label: "Auto-Top-Up toggle · One-tap pause" },
            ]}
          />

          {/* Row 2: API Gateway bridge */}
          <Lane
            color="#FFCC00"
            title="Cross-cloud bridge · AWS API Gateway"
            subtitle="Single REST/GraphQL contract for the TNG mini program"
            span={12}
            items={[
              { icon: Cloud, label: "POST /recommendation" },
              { icon: Cloud, label: "GET /portfolio · GET /prices" },
              { icon: Cloud, label: "POST /order · POST /confirm" },
            ]}
            tint="text-tng-ink"
            badge="Auth · Rate-limit · WAF"
          />

          {/* Row 3: AWS AI Engine | Alibaba Analytics */}
          <Lane
            color="#FF9900"
            title="AWS · AI Engine"
            subtitle="Best-in-class GenAI + serverless"
            span={6}
            items={[
              { icon: Brain, label: "Lambda · risk profile fetch" },
              { icon: Brain, label: "Bedrock · explanation generation" },
              { icon: Brain, label: "SageMaker · risk classifier (cons/mod/agg)" },
              { icon: Database, label: "DynamoDB · session + audit state" },
            ]}
          />
          <Lane
            color="#FF6A00"
            title="Alibaba Cloud · Analytics & Sovereign"
            subtitle="Cost-efficient APAC analytics, regulated storage"
            span={6}
            items={[
              { icon: Database, label: "PolarDB · price tick + portfolio analytics" },
              { icon: LineChart, label: "PAI · anomaly + spending pattern model" },
              { icon: KeyRound, label: "KMS · audit hash + key custody" },
              { icon: ShieldCheck, label: "OSS · trade audit object store" },
            ]}
          />

          {/* Row 4: Moomoo broker */}
          <Lane
            color="#0BC793"
            title="Moomoo · Licensed Broker (Malaysia)"
            subtitle="Real market data + execution"
            span={12}
            items={[
              { icon: LineChart, label: "OpenAPI · real-time prices (push to PolarDB)" },
              { icon: Activity, label: "Order execution · buy / sell" },
              { icon: AlertCircle, label: "Trade confirmation → API Gateway → TNG" },
            ]}
          />

          {/* Row 5: Cross-cutting */}
          <Lane
            color="#6B7A90"
            title="Cross-cutting"
            subtitle="Observability · IAM · Compliance"
            span={12}
            items={[
              { icon: ShieldCheck, label: "AWS IAM + Alibaba RAM · least privilege" },
              { icon: Cloud, label: "CloudWatch + CloudMonitor · unified dashboards" },
              { icon: KeyRound, label: "Encryption in transit (TLS) + at rest (KMS)" },
            ]}
          />
        </div>
      </div>

      <SectionCard title="End-to-end demo flow" subtitle="What you see in the 2-minute demo video">
        <ol className="grid md:grid-cols-5 gap-3 text-sm">
          {[
            "TNG Invest AI tab opens → unified portfolio loads.",
            "AWS API Gateway → Lambda → Bedrock returns AI recommendation card.",
            "Moomoo OpenAPI streams live prices → Alibaba PolarDB analytics.",
            "User taps Buy → Moomoo order executes → trade audit to KMS + OSS.",
            "Confirmation flows back to TNG via AWS API Gateway → user sees ✓.",
          ].map((s, i) => (
            <li
              key={i}
              className="rounded-xl bg-tng-bg/60 p-3.5 border border-black/5 relative"
            >
              <div className="text-[11px] font-bold text-tng-blue">Step {i + 1}</div>
              <div className="mt-1">{s}</div>
              {i < 4 && (
                <ArrowRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-tng-blue" />
              )}
            </li>
          ))}
        </ol>
      </SectionCard>

      <SectionCard title="Why two clouds, not one?" subtitle="A purposeful split, not a marketing one.">
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="rounded-2xl border border-black/5 p-4 bg-white">
            <div className="font-bold">AWS for AI & serverless</div>
            <p className="text-tng-mute mt-1">
              Bedrock has the strongest explanation models for our use case. SageMaker handles
              the conservative / moderate / aggressive classifier. Lambda + DynamoDB give
              millisecond-cost economics for millions of TNG users.
            </p>
          </div>
          <div className="rounded-2xl border border-black/5 p-4 bg-white">
            <div className="font-bold">Alibaba for APAC analytics & sovereignty</div>
            <p className="text-tng-mute mt-1">
              PolarDB is cost-efficient for high-frequency price ticks in APAC; PAI handles
              spending-pattern anomaly detection close to the user. KMS + OSS provide regulated,
              tamper-evident audit storage.
            </p>
          </div>
          <div className="rounded-2xl border border-black/5 p-4 bg-white">
            <div className="font-bold">Moomoo for the licensed reality</div>
            <p className="text-tng-mute mt-1">
              No “fake broker” shortcuts. Real prices, real orders, real confirmations. The TNG
              mini program never has to handle broker compliance directly — it speaks one
              contract via AWS API Gateway.
            </p>
          </div>
        </div>
      </SectionCard>

      <Disclaimer />
    </div>
  );
}

function Lane({
  color,
  title,
  subtitle,
  items,
  span,
  badge,
  tint,
}: {
  color: string;
  title: string;
  subtitle: string;
  items: { icon: any; label: string }[];
  span: number;
  badge?: string;
  tint?: string;
}) {
  return (
    <div
      className={`col-span-${span} rounded-2xl p-4 border`}
      style={{
        gridColumn: `span ${span} / span ${span}`,
        background: `${color}10`,
        borderColor: `${color}33`,
      }}
    >
      <div className="flex items-center gap-2 mb-3">
        <span
          className="w-2.5 h-2.5 rounded-full"
          style={{ background: color }}
        />
        <div className={`font-bold ${tint ?? ""}`}>{title}</div>
        {badge && (
          <span className="ml-auto pill bg-white/70 text-tng-ink border border-black/5">
            {badge}
          </span>
        )}
      </div>
      <div className="text-xs text-tng-mute mb-3">{subtitle}</div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {items.map((it, i) => {
          const I = it.icon;
          return (
            <div
              key={i}
              className="flex items-center gap-2 p-2.5 rounded-lg bg-white border border-black/5 text-sm"
            >
              <I className="w-4 h-4 text-tng-blue" />
              <span>{it.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
