"use client";

import Link from "next/link";
import {
  Sparkles,
  ShieldCheck,
  TrendingUp,
  HeartHandshake,
  PiggyBank,
  Cpu,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { Disclaimer } from "@/components/UI";
import {
  CountUp,
  FadeUp,
  HoverLift,
  PulseDot,
  Shimmer,
  StaggerGroup,
  StaggerItem,
} from "@/components/Motion";

export default function WelcomePage() {
  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-tng-blue via-tng-blueDark to-[#001E48] text-white p-8 md:p-12 shadow-soft">
        <motion.div
          className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-tng-yellow/30 blur-3xl"
          animate={{ x: [0, 16, -10, 0], y: [0, -10, 8, 0], scale: [1, 1.06, 0.98, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -left-12 -bottom-24 w-80 h-80 rounded-full bg-tng-blueLight/25 blur-3xl"
          animate={{ x: [0, -14, 12, 0], y: [0, 12, -10, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
          animate={{ backgroundPositionX: [0, 22], backgroundPositionY: [0, 22] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />

        <div className="relative max-w-2xl">
          <motion.span
            className="pill bg-white/15 text-white backdrop-blur"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <PulseDot color="#FFCC00" />
            Inside TNG eWallet · GOinvest · Invest AI tab
          </motion.span>
          <motion.h1
            className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight tracking-tight"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            Grow your money{" "}
            <span className="relative inline-block text-tng-yellow">
              automatically
              <motion.span
                className="absolute -bottom-1 left-0 right-0 h-1 rounded-full bg-tng-yellow/70"
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.7, duration: 0.6, ease: "easeOut" }}
              />
            </span>{" "}
            with AI.
          </motion.h1>
          <motion.p
            className="mt-4 text-white/85 max-w-xl text-base md:text-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
          >
            SmartWealth AI studies your cashflow, goals and risk comfort to build a
            personalized portfolio — with explainable decisions, safety controls and
            RM1 micro-investing for everyone.
          </motion.p>
          <motion.div
            className="mt-7 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="relative">
              <Link
                href="/onboarding"
                className="relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-tng-yellow text-tng-ink font-extrabold shadow-[0_10px_30px_-10px_rgba(255,204,0,0.7)] overflow-hidden"
              >
                <Shimmer />
                <span className="relative">Start AI Wealth Check</span>
                <ArrowRight className="relative w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/dashboard"
                className="btn bg-white/10 text-white hover:bg-white/20 backdrop-blur border border-white/15"
              >
                View Demo Portfolio
              </Link>
            </motion.div>
          </motion.div>

          {/* mini stat strip */}
          <motion.div
            className="mt-8 grid grid-cols-3 gap-3 max-w-md"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
          >
            {[
              { v: 12847, p: "", s: "", t: "Users onboarded" },
              { v: 34, p: "+", s: "%", t: "Avg savings lift" },
              { v: 97, p: "", s: "%", t: "Over-invest blocked" },
            ].map((m) => (
              <div key={m.t} className="rounded-2xl bg-white/8 backdrop-blur border border-white/15 px-3 py-2.5">
                <div className="text-lg font-extrabold tabular-nums">
                  <CountUp value={m.v} prefix={m.p} suffix={m.s} />
                </div>
                <div className="text-[10px] uppercase tracking-wider text-white/70 font-semibold">
                  {m.t}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Value props */}
      <StaggerGroup className="grid md:grid-cols-3 gap-4">
        {[
          {
            icon: Cpu,
            title: "AI that explains, not just recommends",
            body: "Every allocation comes with a 'Why this decision?' card and a full audit trail.",
          },
          {
            icon: ShieldCheck,
            title: "Responsible by default",
            body: "Risk caps, cooling-off, scam detection, suitability checks and human review escalation.",
          },
          {
            icon: HeartHandshake,
            title: "Built for everyone",
            body: "From RM1 round-ups for students to Shariah portfolios and gig-worker shields.",
          },
        ].map((v, i) => {
          const I = v.icon;
          return (
            <StaggerItem key={i}>
              <HoverLift className="card h-full">
                <motion.div
                  className="w-10 h-10 rounded-xl bg-tng-blueLight grid place-items-center text-tng-blue mb-3"
                  whileHover={{ rotate: -4, scale: 1.06 }}
                  transition={{ type: "spring", stiffness: 300, damping: 16 }}
                >
                  <I className="w-5 h-5" />
                </motion.div>
                <h3 className="font-bold">{v.title}</h3>
                <p className="text-sm text-tng-mute mt-1.5">{v.body}</p>
              </HoverLift>
            </StaggerItem>
          );
        })}
      </StaggerGroup>

      {/* Pitch line */}
      <FadeUp delay={0.1} className="card flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-tng-yellow grid place-items-center text-tng-ink">
          <PiggyBank className="w-6 h-6" />
        </div>
        <div className="min-w-0">
          <h3 className="font-bold text-lg">From spending to investing, automatically.</h3>
          <p className="text-sm text-tng-mute mt-0.5">
            Unified portfolio across <span className="font-semibold text-tng-ink">e-Mas</span> and
            <span className="font-semibold text-tng-ink"> Moomoo</span>, powered by
            <span className="font-semibold text-tng-ink"> AWS Bedrock</span> and analytics on
            <span className="font-semibold text-tng-ink"> Alibaba Cloud</span>.
          </p>
        </div>
        <div className="md:ml-auto flex flex-wrap gap-2">
          <Link href="/architecture" className="btn-ghost">Multi-cloud architecture</Link>
          <Link href="/judge" className="btn-primary">
            <TrendingUp className="w-4 h-4" /> Judge dashboard
          </Link>
        </div>
      </FadeUp>

      <Disclaimer />
    </div>
  );
}
