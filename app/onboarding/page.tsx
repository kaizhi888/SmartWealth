"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Disclaimer, PageHeader, SectionCard, Toggle } from "@/components/UI";
import { GOAL_CATALOG } from "@/lib/data";

const STEPS = ["Profile", "Goals", "Risk Comfort", "Ethics", "Consent"] as const;

export default function OnboardingPage() {
  const [step, setStep] = useState(0);

  // Step A
  const [age, setAge] = useState("25-29");
  const [income, setIncome] = useState("RM 3,000-5,000");
  const [employment, setEmployment] = useState("salaried");
  const [spending, setSpending] = useState("RM 2,000-3,000");
  const [savings, setSavings] = useState("RM 5,000-15,000");
  const [experience, setExperience] = useState("beginner");

  // Step B
  const [goals, setGoals] = useState<string[]>(["Emergency fund", "Travel"]);

  // Step C
  const [drop, setDrop] = useState("Stay invested");
  const [pref, setPref] = useState("Balanced");
  const [horizon, setHorizon] = useState("3-5 years");
  const [tolerableLoss, setTolerableLoss] = useState(150);
  const [highVol, setHighVol] = useState("Sometimes");

  // Step D
  const [ethic, setEthic] = useState("conventional");

  // Step E
  const [useSpending, setUseSpending] = useState(true);
  const [useIncome, setUseIncome] = useState(true);
  const [autoInvest, setAutoInvest] = useState(true);
  const [autoRebalance, setAutoRebalance] = useState(true);
  const [risk, setRisk] = useState(false);

  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="AI Wealth Onboarding"
        title="Tell SmartWealth AI about you"
        subtitle="5 quick steps. We use this to recommend an explainable, safety-first portfolio."
      />

      <Stepper step={step} />

      <AnimatePresence mode="wait">
      <motion.div
        key={step}
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -24 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
      {step === 0 && (
        <SectionCard title="Step A · Your profile">
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Age range">
              <ChipRow value={age} setValue={setAge} options={["18-24", "25-29", "30-34", "35-44", "45-54", "55+"]} />
            </Field>
            <Field label="Monthly income range">
              <ChipRow
                value={income}
                setValue={setIncome}
                options={["RM 0-1,500", "RM 1,500-3,000", "RM 3,000-5,000", "RM 5,000-8,000", "RM 8,000+"]}
              />
            </Field>
            <Field label="Employment type">
              <ChipRow
                value={employment}
                setValue={setEmployment}
                options={["salaried", "gig", "student", "smb", "retiree"]}
              />
            </Field>
            <Field label="Monthly spending">
              <ChipRow value={spending} setValue={setSpending} options={["< RM 1,000", "RM 1,000-2,000", "RM 2,000-3,000", "RM 3,000-5,000", "RM 5,000+"]} />
            </Field>
            <Field label="Existing savings">
              <ChipRow value={savings} setValue={setSavings} options={["< RM 1,000", "RM 1,000-5,000", "RM 5,000-15,000", "RM 15,000-50,000", "RM 50,000+"]} />
            </Field>
            <Field label="Investment experience">
              <ChipRow value={experience} setValue={setExperience} options={["none", "beginner", "intermediate", "advanced"]} />
            </Field>
          </div>
        </SectionCard>
      )}

      {step === 1 && (
        <SectionCard title="Step B · What are you saving for?" subtitle="Select all that apply.">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {GOAL_CATALOG.map((g) => {
              const on = goals.includes(g.name);
              return (
                <button
                  key={g.name}
                  onClick={() =>
                    setGoals((prev) => (on ? prev.filter((x) => x !== g.name) : [...prev, g.name]))
                  }
                  className={`text-left p-4 rounded-2xl border transition ${
                    on
                      ? "bg-tng-blueLight border-tng-blue"
                      : "bg-white border-black/10 hover:border-tng-blue/40"
                  }`}
                >
                  <div className="text-2xl">{g.emoji}</div>
                  <div className="mt-2 font-semibold text-sm">{g.name}</div>
                  {on && (
                    <div className="mt-1 text-[11px] text-tng-blue inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Selected
                    </div>
                  )}
                </button>
              );
            })}
          </div>
          {goals.length > 0 && (
            <div className="mt-5 grid sm:grid-cols-2 gap-3">
              {goals.slice(0, 4).map((g) => (
                <div key={g} className="rounded-xl border border-black/5 p-3.5 bg-tng-bg/60">
                  <div className="text-sm font-semibold">{g}</div>
                  <div className="grid grid-cols-3 gap-2 mt-2 text-xs">
                    <div>
                      <div className="text-tng-mute">Target</div>
                      <div className="font-semibold tabular-nums">RM 5,000</div>
                    </div>
                    <div>
                      <div className="text-tng-mute">By</div>
                      <div className="font-semibold">12 months</div>
                    </div>
                    <div>
                      <div className="text-tng-mute">Priority</div>
                      <div className="font-semibold">High</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      )}

      {step === 2 && (
        <SectionCard title="Step C · Risk comfort" subtitle="Scenario-based questions, no jargon.">
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="If your portfolio drops 10% in one month, you would…">
              <ChipRow value={drop} setValue={setDrop} options={["Sell everything", "Sell some", "Stay invested", "Buy more"]} />
            </Field>
            <Field label="Stable returns or higher growth?">
              <ChipRow value={pref} setValue={setPref} options={["Stable", "Balanced", "Growth", "Aggressive"]} />
            </Field>
            <Field label="When do you need this money?">
              <ChipRow value={horizon} setValue={setHorizon} options={["< 1 year", "1-3 years", "3-5 years", "5-10 years", "10+ years"]} />
            </Field>
            <Field label="Highest monthly loss you’re comfortable with">
              <div>
                <input
                  type="range"
                  min={0}
                  max={1000}
                  step={50}
                  value={tolerableLoss}
                  onChange={(e) => setTolerableLoss(Number(e.target.value))}
                  className="w-full accent-tng-blue"
                />
                <div className="text-sm font-semibold tabular-nums">RM {tolerableLoss}/month</div>
              </div>
            </Field>
            <Field label="Comfortable with high volatility for high return?">
              <ChipRow value={highVol} setValue={setHighVol} options={["Never", "Sometimes", "Often", "Always"]} />
            </Field>
          </div>
        </SectionCard>
      )}

      {step === 3 && (
        <SectionCard
          title="Step D · Ethical / religious preference"
          subtitle="Used to filter your portfolio universe."
        >
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { id: "conventional", t: "Conventional portfolio", d: "All instruments allowed." },
              { id: "shariah", t: "Shariah-compliant only", d: "Islamic money market, sukuk, Shariah equity." },
              { id: "esg", t: "ESG preference", d: "Tilt toward sustainable funds." },
              { id: "any", t: "No preference", d: "AI decides based on risk and goals." },
            ].map((o) => {
              const on = ethic === o.id;
              return (
                <button
                  key={o.id}
                  onClick={() => setEthic(o.id)}
                  className={`text-left p-4 rounded-2xl border transition ${
                    on ? "bg-tng-blueLight border-tng-blue" : "bg-white border-black/10 hover:border-tng-blue/40"
                  }`}
                >
                  <div className="font-semibold">{o.t}</div>
                  <div className="text-xs text-tng-mute mt-0.5">{o.d}</div>
                </button>
              );
            })}
          </div>
        </SectionCard>
      )}

      {step === 4 && (
        <SectionCard
          title="Step E · Consent & safety"
          subtitle="AI uses simulated wallet cashflow patterns to personalize. You stay in control."
        >
          <div className="space-y-3">
            <ConsentRow on={useSpending} onChange={setUseSpending} label="Use spending pattern" desc="Detect spikes and lower auto-invest accordingly." />
            <ConsentRow on={useIncome} onChange={setUseIncome} label="Use income pattern" desc="Recognise salary inflows and irregular gig income." />
            <ConsentRow on={autoInvest} onChange={setAutoInvest} label="Enable auto-invest" desc="Round-ups, sweeps and goal contributions." />
            <ConsentRow on={autoRebalance} onChange={setAutoRebalance} label="Enable auto-rebalance" desc="AI rebalances when allocation drifts past your threshold." />
          </div>
          <div className="mt-5 p-4 rounded-2xl border border-tng-yellow/40 bg-tng-yellow/10">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={risk}
                onChange={(e) => setRisk(e.target.checked)}
                className="mt-1 w-4 h-4 accent-tng-blue"
              />
              <span className="text-sm">
                I understand investment risk. Returns are not guaranteed. SmartWealth AI provides
                <span className="font-semibold"> simulated, educational</span> recommendations,
                not licensed financial advice.
              </span>
            </label>
          </div>
        </SectionCard>
      )}
      </motion.div>
      </AnimatePresence>

      {/* Nav */}
      <div className="flex items-center gap-3">
        <button onClick={back} disabled={step === 0} className="btn-ghost disabled:opacity-40">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <div className="ml-auto flex gap-2">
          {step < STEPS.length - 1 ? (
            <button onClick={next} className="btn-primary">
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <Link
              href="/risk-profile"
              aria-disabled={!risk}
              className={`btn-primary ${!risk ? "pointer-events-none opacity-50" : ""}`}
            >
              See my AI profile <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>

      <Disclaimer />
    </div>
  );
}

function Stepper({ step }: { step: number }) {
  return (
    <ol className="grid grid-cols-5 gap-2">
      {STEPS.map((label, i) => {
        const done = i < step;
        const active = i === step;
        return (
          <li key={label}>
            <div className="h-1.5 rounded-full bg-black/10 overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${active ? "bg-tng-blue/60" : "bg-tng-blue"}`}
                initial={{ width: 0 }}
                animate={{ width: done || active ? "100%" : "0%" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <motion.div
              animate={{ color: active ? "#0066D4" : "#94A3B8" }}
              className="mt-1.5 text-[11px] font-semibold uppercase tracking-wider"
            >
              {label}
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs font-semibold text-tng-mute uppercase tracking-wider mb-1.5">{label}</div>
      {children}
    </div>
  );
}

function ChipRow({
  value,
  setValue,
  options,
}: {
  value: string;
  setValue: (v: string) => void;
  options: string[];
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => setValue(o)}
          className={`chip ${o === value ? "chip-on" : "chip-off"}`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function ConsentRow({
  on,
  onChange,
  label,
  desc,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  label: string;
  desc: string;
}) {
  return (
    <div className="rounded-xl border border-black/5 p-3.5 bg-white">
      <Toggle on={on} onChange={onChange} label={label} description={desc} />
    </div>
  );
}
