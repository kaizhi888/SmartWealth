"use client";

import { Info } from "lucide-react";
import { motion } from "framer-motion";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end gap-3 md:gap-6 mb-6">
      <div className="min-w-0">
        {eyebrow && (
          <div className="section-title mb-1.5">{eyebrow}</div>
        )}
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">{title}</h1>
        {subtitle && (
          <p className="text-tng-mute mt-1 max-w-2xl">{subtitle}</p>
        )}
      </div>
      {actions && <div className="md:ml-auto flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function RiskBadge({ score }: { score: number }) {
  const tier =
    score < 30
      ? { label: "Low risk", bg: "bg-emerald-50", text: "text-emerald-700", dot: "#10B981" }
      : score < 60
      ? { label: "Moderate", bg: "bg-amber-50", text: "text-amber-700", dot: "#F59E0B" }
      : { label: "High risk", bg: "bg-rose-50", text: "text-rose-700", dot: "#F43F5E" };
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`pill ${tier.bg} ${tier.text}`}
    >
      <span className="relative w-2 h-2 inline-flex items-center justify-center">
        <motion.span
          className="absolute inset-0 rounded-full"
          style={{ background: tier.dot, opacity: 0.4 }}
          animate={{ scale: [1, 2.2, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
        />
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: tier.dot }} />
      </span>
      {tier.label} · {score}/100
    </motion.span>
  );
}

export function Toggle({
  on,
  onChange,
  label,
  description,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  const knob = (
    <span
      className={`shrink-0 w-10 h-6 rounded-full p-0.5 transition-colors ${
        on ? "bg-tng-blue" : "bg-black/15"
      }`}
      aria-pressed={on}
    >
      <span
        className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
          on ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </span>
  );

  // Compact (knob-only) variant when no label is provided — used inline inside cards.
  if (!label) {
    return (
      <button
        type="button"
        onClick={() => onChange(!on)}
        aria-label={description || (on ? "On" : "Off")}
        className="shrink-0 inline-flex items-center"
      >
        {knob}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onChange(!on)}
      className="w-full flex items-start gap-4 text-left"
    >
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-sm">{label}</div>
        {description && <div className="text-xs text-tng-mute mt-0.5">{description}</div>}
      </div>
      <span className="mt-1 inline-flex">{knob}</span>
    </button>
  );
}

export function Disclaimer({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-tng-yellow/15 text-tng-ink/90 text-xs border border-tng-yellow/30">
      <Info className="w-4 h-4 mt-0.5 shrink-0 text-tng-yellowDark" />
      <p>
        {children ??
          "Educational prototype only. Recommendations are simulated and do not constitute licensed financial advice. Investment returns are not guaranteed."}
      </p>
    </div>
  );
}

export function StatCard({
  label,
  value,
  trend,
  hint,
  accent = "blue",
}: {
  label: string;
  value: string | number;
  trend?: string;
  hint?: string;
  accent?: "blue" | "yellow" | "green" | "rose";
}) {
  const accents: Record<string, string> = {
    blue: "from-tng-blue/10 to-tng-blue/0",
    yellow: "from-tng-yellow/25 to-tng-yellow/0",
    green: "from-emerald-400/15 to-emerald-400/0",
    rose: "from-rose-400/15 to-rose-400/0",
  };
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="card relative overflow-hidden h-full"
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${accents[accent]} pointer-events-none`}
      />
      <div className="relative">
        <div className="section-title">{label}</div>
        <div className="text-2xl md:text-3xl font-extrabold mt-1.5 tabular-nums">{value}</div>
        {trend && <div className="text-xs text-emerald-600 font-semibold mt-1">{trend}</div>}
        {hint && <div className="text-xs text-tng-mute mt-1">{hint}</div>}
      </div>
    </motion.div>
  );
}

export function SectionCard({
  title,
  subtitle,
  right,
  children,
  className = "",
}: {
  title?: string;
  subtitle?: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`card ${className}`}>
      {(title || right) && (
        <header className="flex items-start gap-3 mb-4">
          <div className="min-w-0">
            {title && <h3 className="font-bold text-base">{title}</h3>}
            {subtitle && <p className="text-xs text-tng-mute mt-0.5">{subtitle}</p>}
          </div>
          {right && <div className="ml-auto">{right}</div>}
        </header>
      )}
      {children}
    </section>
  );
}
