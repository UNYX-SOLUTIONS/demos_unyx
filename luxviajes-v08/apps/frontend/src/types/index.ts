import type { LucideIcon } from "lucide-react";

export type ServiceId = "kommo" | "support" | "travel";

export type ServiceSelection = Record<ServiceId, boolean>;

export interface PricingService {
  id: ServiceId;
  kicker: string;
  name: string;
  shortName: string;
  description: string;
  price: number;
  cadence: "project" | "monthly";
  priceLabel: string;
  bullets: string[];
  featured?: boolean;
}

export interface InvestmentComputation {
  oneTime: number;
  monthlyRecurring: number;
  regularRecurring: number;
  bundleActive: boolean;
  savingsMonth: number;
  savingsYear: number;
  initialPayment: number;
  deliveryPayment: number;
  firstYear: number;
  nextYear: number;
}

export type ModuleAreaId = "financial" | "traveler" | "commercial" | "operations";

export type PhaseTone = "now" | "later" | "operation" | "advanced";

export interface ModuleArea {
  id: ModuleAreaId;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ModuleDefinition {
  id: string;
  name: string;
  area: ModuleAreaId;
  description: string;
  phase: string;
  phaseTone: PhaseTone;
  integration: string;
  availability: string;
  icon: LucideIcon;
}

export interface ChallengeKpi {
  value: string;
  label: string;
  hint: string;
  tone: "primary" | "warning" | "neutral";
}

export interface JourneyActivity {
  title: string;
  detail: string;
  channel: string;
  icon: LucideIcon;
  tone: "primary" | "warning" | "danger" | "neutral";
}

export interface JourneyConsequence {
  title: string;
  icon: LucideIcon;
}

export interface Benefit {
  title: string;
  text: string;
  icon: LucideIcon;
}

export interface IndicatorDefinition {
  title: string;
  description: string;
  icon: LucideIcon;
}

export type PaymentStatus = "approved" | "pending" | "rejected";

export interface Payment {
  id: string;
  date: string;
  label: string;
  amount: number;
  status: PaymentStatus;
}

export interface FinanceCase {
  total: number;
  approved: number;
  pending: number;
  balance: number;
  progress: number;
  status: "pending" | "approved" | "rejected";
  rejectionReason: string;
  payments: Payment[];
}

export interface PortalSnapshot {
  approved: number;
  balance: number;
  progress: number;
  statusLabel: string;
  statusTone: "primary" | "positive" | "negative";
  nextStep: string;
}

export interface PriorityCase {
  id: string;
  title: string;
  detail: string;
  owner: string;
  due: string;
  channel: string;
  tone: "critical" | "warning" | "primary";
  badge: string;
}

export interface QuoteService {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  source: string;
  validity: string;
  owner: string;
  icon: LucideIcon;
}

export interface RoadmapPhase {
  label: string;
  detail: string;
  tone?: "now" | "next";
}

export interface RoadmapLane {
  id: string;
  kicker: string;
  title: string;
  description: string;
  icon: LucideIcon;
  phases: RoadmapPhase[];
  continuous?: boolean;
}

export interface ComparisonRow {
  criterion: string;
  competitor: string;
  unyx: string;
}

export interface HiringComparison {
  salary: number;
  team: number;
  differenceMonth: number;
  differenceYear: number;
  reductionPct: number;
}

export interface ProductivityInputs {
  advisors: number;
  quotesPerDay: number;
  workDays: number;
  currentMinutes: number;
  projectedMinutes: number;
}

export interface ProductivityResult {
  savedMinutes: number;
  monthlyHours: number;
  reductionPct: number;
}
