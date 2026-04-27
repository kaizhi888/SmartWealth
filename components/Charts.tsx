"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Allocation } from "@/lib/types";

interface DonutProps {
  data: Allocation[];
  size?: number;
  strokeWidth?: number;
  centerTop?: string;
  centerBottom?: string;
}

export function Donut({
  data,
  size = 220,
  strokeWidth = 26,
  centerTop,
  centerBottom,
}: DonutProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="relative inline-block" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#EEF2F7"
          strokeWidth={strokeWidth}
        />
        {data.map((d, i) => {
          const len = (d.pct / 100) * circumference;
          const dasharray = `${len} ${circumference - len}`;
          const dashoffset = -offset;
          offset += len;
          return (
            <motion.circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke={d.color}
              strokeWidth={strokeWidth}
              strokeDasharray={dasharray}
              strokeDashoffset={dashoffset}
              strokeLinecap="butt"
              initial={{ opacity: 0, pathLength: 0 }}
              whileInView={{ opacity: 1, pathLength: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.05 * i }}
            />
          );
        })}
      </svg>
      <motion.div
        className="absolute inset-0 grid place-items-center text-center"
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.35, duration: 0.4 }}
      >
        <div>
          {centerTop && (
            <div className="text-[11px] uppercase tracking-wider text-tng-mute font-semibold">
              {centerTop}
            </div>
          )}
          {centerBottom && (
            <div className="text-2xl font-extrabold text-tng-ink leading-tight">
              {centerBottom}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export function Legend({ data }: { data: Allocation[] }) {
  return (
    <ul className="space-y-2">
      {data.map((d, i) => (
        <motion.li
          key={i}
          className="flex items-center gap-3 text-sm"
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 + 0.06 * i, duration: 0.35 }}
        >
          <span
            className="w-3 h-3 rounded-sm shrink-0"
            style={{ background: d.color }}
          />
          <span className="font-medium">{d.label}</span>
          <span className="ml-auto tabular-nums font-semibold">{d.pct}%</span>
        </motion.li>
      ))}
    </ul>
  );
}

interface RingProps {
  value: number; // 0-100
  size?: number;
  stroke?: number;
  label?: string;
  caption?: string;
  color?: string;
}

export function ProgressRing({
  value,
  size = 120,
  stroke = 12,
  label,
  caption,
  color = "#0066D4",
}: RingProps) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const target = c - (Math.max(0, Math.min(100, value)) / 100) * c;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  const mv = useMotionValue(c);
  const spring = useSpring(mv, { stiffness: 80, damping: 18 });
  const numeric = useMotionValue(0);
  const numericSpring = useSpring(numeric, { stiffness: 80, damping: 18 });
  const display = useTransform(numericSpring, (v) => Math.round(v).toString());

  useEffect(() => {
    if (inView) {
      mv.set(target);
      numeric.set(value);
    }
  }, [inView, target, value, mv, numeric]);

  return (
    <div ref={ref} className="relative inline-block" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="transparent" stroke="#EEF2F7" strokeWidth={stroke} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="transparent"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={c}
          style={{ strokeDashoffset: spring }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <motion.div className="text-2xl font-extrabold leading-none tabular-nums">{display}</motion.div>
          {label && (
            <div className="text-[10px] uppercase tracking-wider text-tng-mute font-semibold mt-1">
              {label}
            </div>
          )}
          {caption && <div className="text-[11px] text-tng-mute mt-0.5">{caption}</div>}
        </div>
      </div>
    </div>
  );
}

export function Bar({ value, color = "#0066D4" }: { value: number; color?: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="h-2 rounded-full bg-black/5 overflow-hidden">
      <motion.div
        className="h-full rounded-full"
        style={{ background: color }}
        initial={{ width: 0 }}
        whileInView={{ width: `${v}%` }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

export function Sparkline({
  data,
  color = "#0066D4",
  width = 220,
  height = 56,
  fill = "rgba(0,102,212,0.08)",
}: {
  data: number[];
  color?: string;
  width?: number;
  height?: number;
  fill?: string;
}) {
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = Math.max(1, max - min);
  const stepX = width / (data.length - 1);
  const pts = data.map((v, i) => [
    i * stepX,
    height - ((v - min) / range) * (height - 4) - 2,
  ]);
  const points = pts.map(([x, y]) => `${x},${y}`).join(" ");
  const area = `0,${height} ${points} ${width},${height}`;
  const last = pts[pts.length - 1];
  return (
    <svg width={width} height={height} className="overflow-visible">
      <motion.polygon
        points={area}
        fill={fill}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
      />
      <motion.polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx={last[0]}
        cy={last[1]}
        r={3.5}
        fill={color}
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.05, type: "spring", stiffness: 380, damping: 16 }}
      />
      <motion.circle
        cx={last[0]}
        cy={last[1]}
        r={3.5}
        fill={color}
        opacity={0.35}
        initial={{ scale: 1 }}
        whileInView={{ scale: [1, 2.4, 1], opacity: [0.35, 0, 0.35] }}
        viewport={{ once: false }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 1.2 }}
      />
    </svg>
  );
}
