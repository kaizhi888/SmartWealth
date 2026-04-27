"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
  type HTMLMotionProps,
} from "framer-motion";
import { useEffect, useRef } from "react";

/* ---------- Variants ---------- */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4 } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: "easeOut" } },
};

export const stagger = (delay = 0.06, initial = 0.04): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: delay, delayChildren: initial },
  },
});

/* ---------- Wrappers ---------- */

interface FadeProps extends HTMLMotionProps<"div"> {
  delay?: number;
  y?: number;
  once?: boolean;
}

export function FadeUp({
  children,
  delay = 0,
  y = 16,
  once = true,
  ...rest
}: FadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  delay = 0.06,
  initial = 0.04,
  className,
  once = true,
}: {
  children: React.ReactNode;
  delay?: number;
  initial?: number;
  className?: string;
  once?: boolean;
}) {
  return (
    <motion.div
      variants={stagger(delay, initial)}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-40px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  variants = fadeUp,
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
} & HTMLMotionProps<"div">) {
  return (
    <motion.div variants={variants} className={className} {...rest}>
      {children}
    </motion.div>
  );
}

/* ---------- Hover lift card ---------- */

export function HoverLift({
  children,
  className,
  ...rest
}: HTMLMotionProps<"div"> & { className?: string }) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 16px 36px -18px rgba(0,30,72,0.25)" }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Tap-friendly button ---------- */

export function PressableMotion({
  children,
  className,
  ...rest
}: HTMLMotionProps<"button">) {
  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 380, damping: 22 }}
      className={className}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

/* ---------- Animated number counter ---------- */

export function CountUp({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
  duration = 1.1,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, {
    duration: duration * 1000,
    bounce: 0,
  });
  const out = useTransform(spring, (v) => {
    const n = Number(v).toLocaleString("en-MY", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    return `${prefix}${n}${suffix}`;
  });

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, value, mv]);

  return (
    <motion.span ref={ref} className={className}>
      {out}
    </motion.span>
  );
}

/* ---------- Shimmer overlay ---------- */

export function Shimmer({ className = "" }: { className?: string }) {
  return (
    <motion.span
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        background:
          "linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.35) 50%, transparent 70%)",
      }}
      initial={{ x: "-120%" }}
      animate={{ x: "120%" }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "linear", repeatDelay: 1.6 }}
    />
  );
}

/* ---------- Coin pop (round-up moment) ---------- */

export function CoinPop({ amount, color = "#FFCC00" }: { amount: string; color?: string }) {
  return (
    <motion.span
      initial={{ y: 6, scale: 0.6, opacity: 0 }}
      animate={{ y: 0, scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 380, damping: 16 }}
      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-extrabold"
      style={{ background: color, color: "#0B1B33" }}
    >
      ✨ +{amount}
    </motion.span>
  );
}

/* ---------- Pulse dot ---------- */

export function PulseDot({ color = "#1FBF75" }: { color?: string }) {
  return (
    <span className="relative inline-flex items-center justify-center w-2.5 h-2.5">
      <motion.span
        className="absolute inset-0 rounded-full"
        style={{ background: color, opacity: 0.4 }}
        animate={{ scale: [1, 2.4, 1], opacity: [0.45, 0, 0.45] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
      />
      <span className="w-2 h-2 rounded-full" style={{ background: color }} />
    </span>
  );
}

/* ---------- Re-export motion for convenience ---------- */
export { motion };
