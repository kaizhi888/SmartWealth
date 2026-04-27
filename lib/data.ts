import type {
  Allocation,
  AuditLogItem,
  Goal,
  Portfolio,
  ProfileType,
  SafetyEvent,
  Transaction,
  UserProfile,
} from "./types";

const C = {
  blue: "#0066D4",
  blueLight: "#7FB3F0",
  yellow: "#FFCC00",
  green: "#1FBF75",
  purple: "#8B5CF6",
  pink: "#EC4899",
  gray: "#94A3B8",
};

export const ALLOCATIONS: Record<ProfileType, Allocation[]> = {
  "Capital Protector": [
    { label: "Money Market", pct: 70, color: C.blue, bucket: "money_market" },
    { label: "Bond / Sukuk", pct: 20, color: C.blueLight, bucket: "bond_sukuk" },
    { label: "Diversified Equity", pct: 10, color: C.yellow, bucket: "equity" },
  ],
  "Balanced Builder": [
    { label: "Money Market", pct: 40, color: C.blue, bucket: "money_market" },
    { label: "Bond / Sukuk", pct: 30, color: C.blueLight, bucket: "bond_sukuk" },
    { label: "Diversified Equity", pct: 25, color: C.yellow, bucket: "equity" },
    { label: "Thematic Growth", pct: 5, color: C.purple, bucket: "thematic" },
  ],
  "Growth Seeker": [
    { label: "Money Market", pct: 20, color: C.blue, bucket: "money_market" },
    { label: "Bond / Sukuk", pct: 25, color: C.blueLight, bucket: "bond_sukuk" },
    { label: "Diversified Equity", pct: 45, color: C.yellow, bucket: "equity" },
    { label: "Thematic Growth", pct: 10, color: C.purple, bucket: "thematic" },
  ],
  "High-Risk High-Reward": [
    { label: "Money Market", pct: 10, color: C.blue, bucket: "money_market" },
    { label: "Bond / Sukuk", pct: 15, color: C.blueLight, bucket: "bond_sukuk" },
    { label: "Diversified Equity", pct: 55, color: C.yellow, bucket: "equity" },
    { label: "High-Growth Thematic", pct: 20, color: C.pink, bucket: "thematic" },
  ],
  "Safety First Beginner": [
    { label: "Emergency Savings", pct: 80, color: C.green, bucket: "emergency" },
    { label: "Low-Risk Fund", pct: 15, color: C.blue, bucket: "money_market" },
    { label: "Learning Portfolio", pct: 5, color: C.yellow, bucket: "learning" },
  ],
  "Gig Worker Shield": [
    { label: "Emergency Reserve", pct: 60, color: C.green, bucket: "emergency" },
    { label: "Low-Risk Fund", pct: 25, color: C.blue, bucket: "money_market" },
    { label: "Balanced Fund", pct: 15, color: C.yellow, bucket: "equity" },
  ],
  "Shariah Smart Portfolio": [
    { label: "Islamic Money Market", pct: 40, color: C.blue, bucket: "money_market" },
    { label: "Sukuk Fund", pct: 30, color: C.blueLight, bucket: "bond_sukuk" },
    { label: "Shariah Equity", pct: 25, color: C.yellow, bucket: "equity" },
    { label: "Islamic Thematic", pct: 5, color: C.purple, bucket: "thematic" },
  ],
};

export const PROFILE_BLURB: Record<ProfileType, string> = {
  "Capital Protector":
    "Conservative posture prioritising capital safety, liquidity and stable yield over upside.",
  "Balanced Builder":
    "Steady wealth-building with a healthy mix of low-risk and moderate equity exposure.",
  "Growth Seeker":
    "Higher equity weighting suited for users with a long investment horizon.",
  "High-Risk High-Reward":
    "Aggressive allocation, capped responsibly. Diversification still required.",
  "Safety First Beginner":
    "Tiny RM1–RM5 micro-investing while you learn. Emergency savings come first.",
  "Gig Worker Shield":
    "Adaptive auto-invest that only triggers when weekly cashflow is above your baseline.",
  "Shariah Smart Portfolio":
    "Fully Shariah-compliant: Islamic money market, sukuk, Shariah equity, Islamic thematic.",
};

export const PORTFOLIOS: Record<ProfileType, Portfolio> = {
  "Capital Protector": {
    profileType: "Capital Protector",
    riskScore: 22,
    allocations: ALLOCATIONS["Capital Protector"],
    expectedVolatility: "low",
    liquidityLevel: "high",
    explanation:
      "Your goal is within 12 months and your emergency fund is incomplete, so SmartWealth AI prioritizes capital preservation and liquidity.",
    rebalancingRule: "Quarterly, drift threshold 5%",
    recommendedMonthly: 200,
    minTopUp: 10,
  },
  "Balanced Builder": {
    profileType: "Balanced Builder",
    riskScore: 48,
    allocations: ALLOCATIONS["Balanced Builder"],
    expectedVolatility: "medium",
    liquidityLevel: "medium",
    explanation:
      "You have stable monthly income and medium risk tolerance, so your portfolio balances low-risk funds with moderate equity exposure.",
    rebalancingRule: "Quarterly, drift threshold 7%",
    recommendedMonthly: 350,
    minTopUp: 10,
  },
  "Growth Seeker": {
    profileType: "Growth Seeker",
    riskScore: 68,
    allocations: ALLOCATIONS["Growth Seeker"],
    expectedVolatility: "medium",
    liquidityLevel: "medium",
    explanation:
      "Long horizon and stable cashflow let AI lean into equities while keeping a defensive floor.",
    rebalancingRule: "Bi-monthly, drift threshold 8%",
    recommendedMonthly: 500,
    minTopUp: 10,
  },
  "High-Risk High-Reward": {
    profileType: "High-Risk High-Reward",
    riskScore: 84,
    allocations: ALLOCATIONS["High-Risk High-Reward"],
    expectedVolatility: "high",
    liquidityLevel: "low",
    explanation:
      "You selected high volatility tolerance and a long-term goal, but AI limits high-risk allocation to 20% because responsible investing requires diversification.",
    rebalancingRule: "Monthly, drift threshold 10%",
    recommendedMonthly: 800,
    minTopUp: 10,
  },
  "Safety First Beginner": {
    profileType: "Safety First Beginner",
    riskScore: 18,
    allocations: ALLOCATIONS["Safety First Beginner"],
    expectedVolatility: "low",
    liquidityLevel: "high",
    explanation:
      "Your plan starts from RM1 spare-change investing to make investing accessible without hurting daily cashflow.",
    rebalancingRule: "Semi-annual",
    recommendedMonthly: 30,
    minTopUp: 1,
  },
  "Gig Worker Shield": {
    profileType: "Gig Worker Shield",
    riskScore: 30,
    allocations: ALLOCATIONS["Gig Worker Shield"],
    expectedVolatility: "low",
    liquidityLevel: "high",
    explanation:
      "Your income is irregular, so AI will only auto-invest when your weekly wallet inflow is above your average baseline.",
    rebalancingRule: "Adaptive (weekly cashflow-aware)",
    recommendedMonthly: 120,
    minTopUp: 5,
  },
  "Shariah Smart Portfolio": {
    profileType: "Shariah Smart Portfolio",
    riskScore: 50,
    allocations: ALLOCATIONS["Shariah Smart Portfolio"],
    expectedVolatility: "medium",
    liquidityLevel: "medium",
    explanation:
      "You selected Shariah-compliant investing. AI filters all funds to Shariah-screened instruments.",
    rebalancingRule: "Quarterly, Shariah board-aligned",
    recommendedMonthly: 300,
    minTopUp: 10,
  },
};

const today = new Date();
const inMonths = (m: number) => {
  const d = new Date(today);
  d.setMonth(d.getMonth() + m);
  return d.toISOString();
};

export const PERSONAS: UserProfile[] = [
  {
    id: "aina",
    name: "Aina",
    ageRange: "18-24",
    incomeRange: "RM 0-1,500",
    employmentType: "student",
    monthlySpending: 650,
    savingsLevel: 320,
    emergencyMonths: 0.6,
    investmentExperience: "none",
    riskTolerance: 25,
    ethicalPreference: "any",
    cashflowStability: 55,
    avatar: "🎓",
    blurb: "22 · Student · saving for a laptop with RM1 spare change",
    goals: [
      {
        id: "g1",
        goalName: "Buy a laptop",
        targetAmount: 3500,
        targetDate: inMonths(10),
        priority: "high",
        currentProgress: 420,
        monthlyContribution: 60,
        emoji: "💻",
      },
      {
        id: "g2",
        goalName: "Emergency fund",
        targetAmount: 1500,
        targetDate: inMonths(12),
        priority: "high",
        currentProgress: 320,
        monthlyContribution: 40,
        emoji: "🛟",
      },
    ],
  },
  {
    id: "kumar",
    name: "Kumar",
    ageRange: "30-34",
    incomeRange: "RM 4,500-6,500",
    employmentType: "salaried",
    monthlySpending: 2900,
    savingsLevel: 12500,
    emergencyMonths: 4.2,
    investmentExperience: "beginner",
    riskTolerance: 55,
    ethicalPreference: "conventional",
    cashflowStability: 88,
    avatar: "👨🏽‍💼",
    blurb: "31 · Salaried · saving for home deposit",
    goals: [
      {
        id: "g1",
        goalName: "Home deposit",
        targetAmount: 60000,
        targetDate: inMonths(36),
        priority: "high",
        currentProgress: 12500,
        monthlyContribution: 1200,
        emoji: "🏠",
      },
      {
        id: "g2",
        goalName: "Family travel",
        targetAmount: 8000,
        targetDate: inMonths(14),
        priority: "medium",
        currentProgress: 2400,
        monthlyContribution: 350,
        emoji: "✈️",
      },
    ],
  },
  {
    id: "meiling",
    name: "Mei Ling",
    ageRange: "25-29",
    incomeRange: "RM 7,000-10,000",
    employmentType: "salaried",
    monthlySpending: 3800,
    savingsLevel: 28000,
    emergencyMonths: 6.5,
    investmentExperience: "intermediate",
    riskTolerance: 78,
    ethicalPreference: "esg",
    cashflowStability: 92,
    avatar: "👩🏻‍💻",
    blurb: "27 · Tech salaried · long-term wealth growth",
    goals: [
      {
        id: "g1",
        goalName: "Wealth growth",
        targetAmount: 250000,
        targetDate: inMonths(120),
        priority: "high",
        currentProgress: 28000,
        monthlyContribution: 1800,
        emoji: "📈",
      },
      {
        id: "g2",
        goalName: "Retirement",
        targetAmount: 1200000,
        targetDate: inMonths(360),
        priority: "high",
        currentProgress: 28000,
        monthlyContribution: 1000,
        emoji: "🌴",
      },
    ],
  },
  {
    id: "farah",
    name: "Farah",
    ageRange: "35-39",
    incomeRange: "RM 5,500-7,500",
    employmentType: "salaried",
    monthlySpending: 3200,
    savingsLevel: 18500,
    emergencyMonths: 5.0,
    investmentExperience: "beginner",
    riskTolerance: 50,
    ethicalPreference: "shariah",
    cashflowStability: 86,
    avatar: "🧕🏻",
    blurb: "35 · Muslim professional · Shariah-compliant only",
    goals: [
      {
        id: "g1",
        goalName: "Children education",
        targetAmount: 80000,
        targetDate: inMonths(96),
        priority: "high",
        currentProgress: 9500,
        monthlyContribution: 700,
        emoji: "📚",
      },
      {
        id: "g2",
        goalName: "Hajj fund",
        targetAmount: 25000,
        targetDate: inMonths(60),
        priority: "high",
        currentProgress: 4500,
        monthlyContribution: 350,
        emoji: "🕋",
      },
    ],
  },
  {
    id: "raj",
    name: "Raj",
    ageRange: "25-29",
    incomeRange: "RM 1,800-4,000 (irregular)",
    employmentType: "gig",
    monthlySpending: 2100,
    savingsLevel: 4200,
    emergencyMonths: 1.8,
    investmentExperience: "beginner",
    riskTolerance: 40,
    ethicalPreference: "any",
    cashflowStability: 42,
    avatar: "🛵",
    blurb: "29 · Gig worker · irregular income",
    goals: [
      {
        id: "g1",
        goalName: "Emergency reserve",
        targetAmount: 8000,
        targetDate: inMonths(18),
        priority: "high",
        currentProgress: 4200,
        monthlyContribution: 250,
        emoji: "🛟",
      },
      {
        id: "g2",
        goalName: "New motorcycle",
        targetAmount: 7000,
        targetDate: inMonths(24),
        priority: "medium",
        currentProgress: 1100,
        monthlyContribution: 200,
        emoji: "🏍️",
      },
    ],
  },
  {
    id: "tan",
    name: "Mr Tan",
    ageRange: "55-59",
    incomeRange: "RM 6,000-9,000",
    employmentType: "salaried",
    monthlySpending: 3500,
    savingsLevel: 180000,
    emergencyMonths: 12,
    investmentExperience: "intermediate",
    riskTolerance: 28,
    ethicalPreference: "conventional",
    cashflowStability: 90,
    avatar: "👴🏻",
    blurb: "58 · Near retirement · prioritise capital preservation",
    goals: [
      {
        id: "g1",
        goalName: "Retirement income",
        targetAmount: 600000,
        targetDate: inMonths(60),
        priority: "high",
        currentProgress: 180000,
        monthlyContribution: 2200,
        emoji: "🌴",
      },
      {
        id: "g2",
        goalName: "Health buffer",
        targetAmount: 30000,
        targetDate: inMonths(24),
        priority: "high",
        currentProgress: 12000,
        monthlyContribution: 600,
        emoji: "❤️‍🩹",
      },
    ],
  },
];

export const TRANSACTIONS: Transaction[] = [
  { id: "t1", merchant: "Touch 'n Go Toll", amount: 9.20, roundUpAmount: 0.80, autoInvestedAmount: 0.80, date: "Today, 09:14", category: "Transport" },
  { id: "t2", merchant: "Starbucks KLCC", amount: 18.50, roundUpAmount: 1.50, autoInvestedAmount: 1.50, date: "Today, 08:32", category: "Food" },
  { id: "t3", merchant: "Shopee Pay", amount: 87.40, roundUpAmount: 2.60, autoInvestedAmount: 2.60, date: "Yesterday", category: "Shopping" },
  { id: "t4", merchant: "Grab Ride", amount: 14.30, roundUpAmount: 0.70, autoInvestedAmount: 0.70, date: "Yesterday", category: "Transport" },
  { id: "t5", merchant: "Salary Inflow", amount: 5200.00, roundUpAmount: 0, autoInvestedAmount: 520.00, date: "25 Apr", category: "Income" },
  { id: "t6", merchant: "TNB Bill", amount: 142.00, roundUpAmount: 8.00, autoInvestedAmount: 8.00, date: "24 Apr", category: "Bills" },
];

export const SAFETY_EVENTS: SafetyEvent[] = [
  {
    id: "s1",
    type: "scam",
    severity: "critical",
    message:
      "Unusual top-up request from a new device flagged before transfer. Source IP geolocated outside MY.",
    recommendedAction: "Blocked. Required SMS OTP + biometric reconfirmation.",
    date: "Today",
  },
  {
    id: "s2",
    type: "emotional_investing",
    severity: "warn",
    message:
      "You are increasing risk after seeing market hype. Please review downside simulation before proceeding.",
    recommendedAction: "Show -20% drawdown simulation, require 24h cooling-off.",
    date: "Today",
  },
  {
    id: "s3",
    type: "risk_spike",
    severity: "warn",
    message:
      "Switching 80% of portfolio to thematic crypto-linked fund detected.",
    recommendedAction: "Suitability re-check + capped to 20% by AI policy.",
    date: "Yesterday",
  },
  {
    id: "s4",
    type: "third_party",
    severity: "critical",
    message:
      "Beneficiary account change attempted from unknown session. Behavioural biometric mismatch.",
    recommendedAction: "Frozen for human review.",
    date: "2 days ago",
  },
  {
    id: "s5",
    type: "unusual_withdrawal",
    severity: "info",
    message:
      "Large withdrawal vs 90-day average. Confirmed by user.",
    recommendedAction: "Logged to audit trail.",
    date: "3 days ago",
  },
];

export const AUDIT_LOG: AuditLogItem[] = [
  {
    id: "a1",
    date: "Today 14:02",
    decision: "Lowered auto-invest from 10% → 6% of salary inflow",
    reason:
      "Spending up 18% MoM; emergency fund < 3 months. Cashflow protection rule triggered.",
    inputs: { spending_mom: "+18%", em_months: 2.6, rule: "CASHFLOW_PROTECT" },
  },
  {
    id: "a2",
    date: "Yesterday 21:16",
    decision: "Capped high-risk allocation at 20%",
    reason: "Responsible investing policy regardless of stated tolerance.",
    inputs: { tolerance: 92, em_months: 6.5, rule: "RESP_AI_CAP" },
  },
  {
    id: "a3",
    date: "Yesterday 09:01",
    decision: "Paused auto-invest for 24h",
    reason: "User flagged emotional-investing pattern; cooling-off applied.",
    inputs: { signal: "hype-following", rule: "COOLING_OFF" },
  },
  {
    id: "a4",
    date: "23 Apr 18:30",
    decision: "Recommended Shariah Smart Portfolio",
    reason: "Ethical preference = shariah; non-compliant funds filtered out.",
    inputs: { ethical: "shariah", filter: "Shariah-screened" },
  },
];

export const GOAL_CATALOG: { name: string; emoji: string }[] = [
  { name: "Emergency fund", emoji: "🛟" },
  { name: "Travel", emoji: "✈️" },
  { name: "Education", emoji: "📚" },
  { name: "Phone / laptop", emoji: "💻" },
  { name: "Motorcycle / car", emoji: "🚗" },
  { name: "Wedding", emoji: "💍" },
  { name: "Home deposit", emoji: "🏠" },
  { name: "Retirement", emoji: "🌴" },
  { name: "Wealth growth", emoji: "📈" },
];

export const formatRM = (n: number) =>
  "RM " +
  n.toLocaleString("en-MY", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
