export type EmploymentType =
  | "salaried"
  | "gig"
  | "student"
  | "smb"
  | "retiree";

export type ExperienceLevel = "none" | "beginner" | "intermediate" | "advanced";

export type EthicalPreference =
  | "conventional"
  | "shariah"
  | "esg"
  | "any";

export type ProfileType =
  | "Capital Protector"
  | "Balanced Builder"
  | "Growth Seeker"
  | "High-Risk High-Reward"
  | "Safety First Beginner"
  | "Gig Worker Shield"
  | "Shariah Smart Portfolio";

export interface Allocation {
  label: string;
  pct: number;
  color: string;
  bucket:
    | "money_market"
    | "bond_sukuk"
    | "equity"
    | "thematic"
    | "emergency"
    | "learning";
}

export interface Goal {
  id: string;
  goalName: string;
  targetAmount: number;
  targetDate: string; // ISO
  priority: "high" | "medium" | "low";
  currentProgress: number; // RM
  monthlyContribution: number;
  emoji: string;
}

export interface UserProfile {
  id: string;
  name: string;
  ageRange: string;
  incomeRange: string;
  employmentType: EmploymentType;
  monthlySpending: number;
  savingsLevel: number;
  emergencyMonths: number;
  investmentExperience: ExperienceLevel;
  riskTolerance: number; // 0-100
  ethicalPreference: EthicalPreference;
  cashflowStability: number; // 0-100
  goals: Goal[];
  avatar: string;
  blurb: string;
}

export interface Portfolio {
  profileType: ProfileType;
  riskScore: number; // 0-100
  allocations: Allocation[];
  expectedVolatility: "low" | "medium" | "high";
  liquidityLevel: "high" | "medium" | "low";
  explanation: string;
  rebalancingRule: string;
  recommendedMonthly: number;
  minTopUp: number;
}

export interface Transaction {
  id: string;
  merchant: string;
  amount: number;
  roundUpAmount: number;
  autoInvestedAmount: number;
  date: string;
  category: string;
}

export interface SafetyEvent {
  id: string;
  type:
    | "scam"
    | "unusual_withdrawal"
    | "risk_spike"
    | "third_party"
    | "emotional_investing"
    | "review_required";
  severity: "info" | "warn" | "critical";
  message: string;
  recommendedAction: string;
  date: string;
}

export interface AuditLogItem {
  id: string;
  date: string;
  decision: string;
  reason: string;
  inputs: Record<string, string | number>;
}
