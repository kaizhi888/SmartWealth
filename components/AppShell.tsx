"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Home,
  Sparkles,
  PieChart,
  Wallet,
  Shield,
  ScrollText,
  Activity,
  Users,
  Cloud,
  Trophy,
  BookOpenCheck,
  GaugeCircle,
  Menu,
  X,
} from "lucide-react";
import { PersonaProvider, usePersona } from "./PersonaContext";
import PageTransition from "./PageTransition";

const NAV: { href: string; label: string; icon: any; group: string }[] = [
  { href: "/", label: "Welcome", icon: Home, group: "Get started" },
  { href: "/onboarding", label: "Onboarding", icon: Sparkles, group: "Get started" },
  { href: "/risk-profile", label: "Risk Profile", icon: GaugeCircle, group: "Get started" },
  { href: "/dashboard", label: "Dashboard", icon: PieChart, group: "Invest" },
  { href: "/auto-invest", label: "Auto-Invest Rules", icon: Wallet, group: "Invest" },
  { href: "/portfolio", label: "Portfolio Engine", icon: Activity, group: "Invest" },
  { href: "/explainability", label: "AI Explainability", icon: BookOpenCheck, group: "AI" },
  { href: "/simulator", label: "Rebalance Simulator", icon: Activity, group: "AI" },
  { href: "/personas", label: "Persona Demo", icon: Users, group: "AI" },
  { href: "/trust-safety", label: "Trust & Safety", icon: Shield, group: "Compliance" },
  { href: "/compliance", label: "Compliance", icon: ScrollText, group: "Compliance" },
  { href: "/judge", label: "Judge Dashboard", icon: Trophy, group: "Demo" },
  { href: "/architecture", label: "Multi-Cloud", icon: Cloud, group: "Demo" },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <PersonaProvider>
      <Shell>{children}</Shell>
    </PersonaProvider>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const groups = Array.from(new Set(NAV.map((n) => n.group)));

  return (
    <div className="min-h-screen flex">
      {/* Mobile backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={`fixed lg:sticky top-0 z-40 h-screen w-72 shrink-0 bg-white border-r border-black/5 ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
        animate={{ x: open ? 0 : undefined }}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
      >
        <div className="px-5 py-5 flex items-center gap-3 border-b border-black/5">
          <div className="w-9 h-9 rounded-xl bg-tng-blue text-white grid place-items-center font-extrabold">T</div>
          <div>
            <div className="text-[15px] font-extrabold leading-tight">SmartWealth AI</div>
            <div className="text-[11px] text-tng-mute leading-tight">TNG eWallet · Prototype</div>
          </div>
          <button
            className="ml-auto lg:hidden p-1.5 rounded-md hover:bg-black/5"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="px-3 py-3 space-y-4 overflow-y-auto h-[calc(100vh-72px)] no-scrollbar">
          {groups.map((g) => (
            <div key={g}>
              <div className="px-3 mb-1.5 section-title">{g}</div>
              <ul className="space-y-1">
                {NAV.filter((n) => n.group === g).map((n) => {
                  const Icon = n.icon;
                  const active = pathname === n.href;
                  return (
                    <li key={n.href} className="relative">
                      {active && (
                        <motion.span
                          layoutId="sidebar-active"
                          className="absolute inset-0 rounded-xl bg-tng-blueLight"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      <Link
                        href={n.href}
                        onClick={() => setOpen(false)}
                        className={`relative flex items-center gap-3 px-3 py-2 rounded-xl text-sm ${
                          active
                            ? "text-tng-blue font-semibold"
                            : "text-tng-ink/80 hover:bg-black/[0.03]"
                        }`}
                      >
                        <motion.span
                          whileHover={{ rotate: active ? 0 : 4 }}
                          transition={{ type: "spring", stiffness: 300, damping: 15 }}
                        >
                          <Icon className="w-4 h-4" />
                        </motion.span>
                        {n.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <div className="px-3 pt-2">
            <PersonaSwitcher />
          </div>
          <div className="px-3 pb-6 text-[11px] text-tng-mute leading-relaxed">
            Educational prototype. Investment returns are not guaranteed.
          </div>
        </nav>
      </motion.aside>

      {/* Main */}
      <div className="flex-1 min-w-0 relative">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-tng-bg/80 backdrop-blur border-b border-black/5">
          <div className="flex items-center gap-3 px-5 lg:px-8 h-14">
            <button
              className="lg:hidden p-1.5 rounded-md hover:bg-black/5"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Crumb />
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden sm:inline pill bg-tng-yellow/20 text-tng-ink">
                <span className="w-1.5 h-1.5 rounded-full bg-tng-yellow"></span>
                Hackathon Demo
              </span>
              <PersonaPill />
            </div>
          </div>
        </header>
        <main className="px-4 sm:px-6 lg:px-8 py-6 max-w-[1240px] mx-auto">
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
    </div>
  );
}

function Crumb() {
  const pathname = usePathname();
  const item = NAV.find((n) => n.href === pathname);
  return (
    <div className="flex items-center gap-2 text-sm text-tng-mute">
      <span className="font-semibold text-tng-ink">{item?.label ?? "TNG SmartWealth AI"}</span>
    </div>
  );
}

function PersonaPill() {
  const { persona } = usePersona();
  return (
    <Link
      href="/personas"
      className="pill bg-white border border-black/5 text-tng-ink hover:bg-tng-blueLight overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={persona.id}
          className="inline-flex items-center gap-2"
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <span className="text-base leading-none">{persona.avatar}</span>
          <span className="font-semibold">{persona.name}</span>
        </motion.span>
      </AnimatePresence>
    </Link>
  );
}

function PersonaSwitcher() {
  const { persona, personas, setPersonaId } = usePersona();
  return (
    <div className="rounded-2xl border border-black/5 p-3 bg-tng-bg/60">
      <div className="text-[11px] uppercase tracking-wider text-tng-mute font-semibold mb-2">
        Demo persona
      </div>
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
        {personas.map((p) => {
          const on = p.id === persona.id;
          return (
            <motion.button
              key={p.id}
              onClick={() => setPersonaId(p.id)}
              whileTap={{ scale: 0.9 }}
              whileHover={{ y: -2 }}
              className={`relative shrink-0 w-9 h-9 rounded-full grid place-items-center text-base border ${
                on
                  ? "bg-tng-blue text-white border-tng-blue"
                  : "bg-white border-black/10 hover:border-tng-blue/40"
              }`}
              title={`${p.name} — ${p.blurb}`}
            >
              {on && (
                <motion.span
                  layoutId="persona-active-ring"
                  className="absolute inset-0 rounded-full ring-2 ring-tng-yellow"
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                />
              )}
              <span className="relative">{p.avatar}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
