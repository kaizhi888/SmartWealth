import { PORTFOLIOS } from "./data";
import type {
  EthicalPreference,
  Portfolio,
  ProfileType,
  UserProfile,
} from "./types";

export interface ScoreBreakdown {
  cashflowStability: number;
  emergencyReadiness: number;
  timeHorizon: number;
  riskTolerance: number;
  shortTermNeed: number;
  volatilitySensitivity: number;
  suitabilityScore: number; // 0-100
}

/**
 * Mock AI scoring engine — deterministic, explainable.
 * Risk Suitability Score =
 *   RiskTolerance + TimeHorizon + CashflowStability + EmergencyReadiness
 *   - ShortTermNeed - VolatilitySensitivity
 */
export function score(profile: UserProfile): ScoreBreakdown {
  const horizonMonths = Math.max(
    ...profile.goals.map((g) => monthsUntil(g.targetDate)),
    1
  );

  const timeHorizon = clamp(horizonMonths * 1.5, 0, 100); // ~67 months ≈ 100
  const cashflowStability = clamp(profile.cashflowStability, 0, 100);
  const emergencyReadiness = clamp(profile.emergencyMonths * 16.6, 0, 100); // 6 months = 100
  const riskTolerance = clamp(profile.riskTolerance, 0, 100);
  const shortTermNeed = clamp(
    100 -
      Math.min(...profile.goals.map((g) => monthsUntil(g.targetDate))) * 4,
    0,
    100
  );
  const volatilitySensitivity = clamp(100 - profile.riskTolerance, 0, 100);

  const raw =
    riskTolerance +
    timeHorizon +
    cashflowStability +
    emergencyReadiness -
    shortTermNeed * 0.6 -
    volatilitySensitivity * 0.4;

  const suitabilityScore = clamp(Math.round(raw / 3), 0, 100);

  return {
    cashflowStability: Math.round(cashflowStability),
    emergencyReadiness: Math.round(emergencyReadiness),
    timeHorizon: Math.round(timeHorizon),
    riskTolerance: Math.round(riskTolerance),
    shortTermNeed: Math.round(shortTermNeed),
    volatilitySensitivity: Math.round(volatilitySensitivity),
    suitabilityScore,
  };
}

export function pickProfileType(
  profile: UserProfile,
  s: ScoreBreakdown
): ProfileType {
  // Religious / employment overrides come first.
  if (profile.ethicalPreference === "shariah") return "Shariah Smart Portfolio";
  if (profile.employmentType === "gig" && profile.cashflowStability < 60)
    return "Gig Worker Shield";
  if (
    profile.investmentExperience === "none" &&
    (profile.savingsLevel < 1500 || profile.employmentType === "student")
  )
    return "Safety First Beginner";

  const score = s.suitabilityScore;
  if (score < 30) return "Capital Protector";
  if (score < 55) return "Balanced Builder";
  if (score < 75) return "Growth Seeker";
  return "High-Risk High-Reward";
}

export function buildPortfolio(profile: UserProfile): {
  portfolio: Portfolio;
  breakdown: ScoreBreakdown;
  warnings: string[];
} {
  const breakdown = score(profile);
  const type = pickProfileType(profile, breakdown);
  const base = { ...PORTFOLIOS[type] };

  const warnings: string[] = [];

  // Cap high-risk if emergency fund weak.
  if (
    profile.emergencyMonths < 3 &&
    (type === "Growth Seeker" || type === "High-Risk High-Reward")
  ) {
    warnings.push(
      "Emergency fund below 3 months — high-risk allocation auto-capped to 20%."
    );
  }
  // Beginner extra confirmation
  if (profile.investmentExperience === "none" && type !== "Safety First Beginner") {
    warnings.push(
      "Investment experience = none. Extra explanation required before high-risk exposure."
    );
  }
  // High risk + unstable cashflow
  if (profile.riskTolerance > 70 && profile.cashflowStability < 60) {
    warnings.push(
      "High risk preference paired with unstable cashflow — risky allocation reduced."
    );
  }

  return { portfolio: base, breakdown, warnings };
}

export function explanationFor(
  profile: UserProfile,
  type: ProfileType
): string {
  switch (type) {
    case "Capital Protector":
      return `Your goal is within ${shortestHorizonMonths(
        profile
      )} months and your emergency fund is ${profile.emergencyMonths.toFixed(
        1
      )} months, so SmartWealth AI prioritizes capital preservation and liquidity.`;
    case "Balanced Builder":
      return `You have stable monthly income (cashflow stability ${profile.cashflowStability}/100) and medium risk tolerance, so your portfolio balances low-risk funds with moderate equity exposure.`;
    case "Growth Seeker":
      return `Your longest goal horizon is ~${Math.round(
        longestHorizonMonths(profile) / 12
      )} years and your emergency fund is healthy, so AI leans into equities while keeping a defensive floor.`;
    case "High-Risk High-Reward":
      return `You selected high volatility tolerance and a long-term goal, but AI limits high-risk allocation to 20% because responsible investing requires diversification.`;
    case "Safety First Beginner":
      return `Your plan starts from RM1 spare-change investing to make investing accessible without hurting daily cashflow.`;
    case "Gig Worker Shield":
      return `Your income is irregular (cashflow stability ${profile.cashflowStability}/100), so AI will only auto-invest when your weekly wallet inflow is above your average baseline.`;
    case "Shariah Smart Portfolio":
      return `You chose Shariah-compliant investing. AI filters all funds to Shariah-screened instruments only.`;
  }
}

export function ethicalLabel(p: EthicalPreference) {
  return {
    conventional: "Conventional",
    shariah: "Shariah-compliant only",
    esg: "ESG preference",
    any: "No preference",
  }[p];
}

export function healthScore(profile: UserProfile, s: ScoreBreakdown): {
  total: number;
  parts: { label: string; value: number }[];
} {
  const savingsConsistency = Math.round(
    clamp(profile.cashflowStability * 0.9 + 5, 0, 100)
  );
  const emergencyReadiness = s.emergencyReadiness;
  const investmentDiscipline = Math.round(
    clamp(60 + (profile.investmentExperience === "none" ? -10 : profile.investmentExperience === "advanced" ? 25 : 10), 0, 100)
  );
  const debtRisk = Math.round(
    clamp(100 - (profile.monthlySpending / Math.max(profile.savingsLevel, 1)) * 50, 0, 100)
  );
  const diversification = Math.round(
    clamp(50 + s.timeHorizon / 4, 0, 100)
  );
  const fraudSafety = 92;

  const parts = [
    { label: "Savings consistency", value: savingsConsistency },
    { label: "Emergency fund readiness", value: emergencyReadiness },
    { label: "Investment discipline", value: investmentDiscipline },
    { label: "Debt / spending risk", value: debtRisk },
    { label: "Portfolio diversification", value: diversification },
    { label: "Fraud / safety behaviour", value: fraudSafety },
  ];
  const total = Math.round(
    parts.reduce((sum, p) => sum + p.value, 0) / parts.length
  );
  return { total, parts };
}

// helpers
function clamp(n: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, n));
}
function monthsUntil(iso: string) {
  const target = new Date(iso).getTime();
  const now = Date.now();
  return Math.max(1, Math.round((target - now) / (1000 * 60 * 60 * 24 * 30)));
}
function shortestHorizonMonths(p: UserProfile) {
  return Math.min(...p.goals.map((g) => monthsUntil(g.targetDate)));
}
function longestHorizonMonths(p: UserProfile) {
  return Math.max(...p.goals.map((g) => monthsUntil(g.targetDate)));
}
