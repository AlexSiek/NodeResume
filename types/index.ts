// ── User & Auth ──────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  avatarUrl: string;
  plan: "free" | "premium";
}

// ── Skill Graph ──────────────────────────────────────────────

export type SkillNodeType =
  | "technical"
  | "soft"
  | "experience"
  | "education"
  | "project"
  | "certification"
  | "language"
  | "interest";

export interface SkillNode {
  id: string;
  label: string;
  type: SkillNodeType;
  proficiency: number; // 0-100
  source: string; // e.g. "LinkedIn PDF Export", "resume.pdf", "GitHub OAuth"
  createdAt: string;
}

export interface SkillEdge {
  id: string;
  sourceId: string;
  targetId: string;
  relationship: string; // e.g. "used_in", "learned_at", "related_to"
}

export interface SkillGraphStats {
  totalNodes: number;
  connections: number;
  categories: number;
  lastUpdated: string;
}

// ── Job Analysis ─────────────────────────────────────────────

export type RequirementStatus = "matched" | "partial" | "missing";

export interface JobRequirement {
  id: string;
  label: string;
  status: RequirementStatus;
  detail?: string;
}

export interface MatchBreakdown {
  category: string;
  score: number;
}

export interface JobAnalysis {
  id: string;
  title: string;
  company: string;
  matchScore: number;
  jobType: string;
  location: string;
  posted: string;
  requirements: JobRequirement[];
  matchBreakdown: MatchBreakdown[];
  strongestMatches: string[];
  criticalGaps: { skill: string; detail: string }[];
  strategy: string;
}

// ── Resume Builder ───────────────────────────────────────────

export type BulletFramework = "STAR" | "XYZ" | "CAR" | "PAR" | "SOAR" | "Action-Benefit";

export type TemplateName =
  | "Harvard OCS"
  | "Stanford VMock"
  | "MIT EECS"
  | "Jake's Resume"
  | "Deedy CV"
  | "WSO Finance"
  | "Europass"
  | "Google XYZ"
  | "Classic ATS";

export interface ResumeBullet {
  id: string;
  text: string;
  framework: BulletFramework;
  aiRefined: boolean;
}

export interface ResumeSection {
  id: string;
  type: "contact" | "summary" | "experience" | "education" | "skills" | "projects";
  title: string;
  order: number;
  collapsed: boolean;
  entries: ResumeEntry[];
}

export interface ResumeEntry {
  id: string;
  title: string;
  subtitle: string; // company or institution
  location: string;
  startDate: string;
  endDate: string;
  bullets: ResumeBullet[];
}

export interface Resume {
  id: string;
  name: string;
  template: TemplateName;
  framework: BulletFramework;
  targetJob: string;
  targetCompany: string;
  matchScore: number;
  sections: ResumeSection[];
  pageCount: number;
  lastEdited: string;
}

// ── Cover Letter ─────────────────────────────────────────────

export type Tone = "Professional" | "Conversational" | "Enthusiastic";
export type LetterLength = "S" | "M" | "L";
export type ClosingStyle = "Sincerely" | "Best regards" | "Looking forward" | "Warm regards" | "Thank you";

export interface CoverLetterParagraph {
  id: string;
  section: "Opening Hook" | "Why This Company" | "Core Experience" | "Call to Action";
  text: string;
}

export interface CoverLetter {
  id: string;
  jobTitle: string;
  company: string;
  hiringManager: string;
  tone: Tone;
  length: LetterLength;
  closing: ClosingStyle;
  paragraphs: CoverLetterParagraph[];
  impactScore: number;
  lastEdited: string;
}

// ── Application Tracker ──────────────────────────────────────

export type ApplicationStatus =
  | "saved"
  | "applied"
  | "screening"
  | "interviewing"
  | "offer"
  | "rejected"
  | "withdrawn";

export interface ApplicationTask {
  id: string;
  text: string;
  completed: boolean;
}

export interface Application {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  matchScore: number;
  status: ApplicationStatus;
  appliedDate: string;
  lastActivity: string;
  notes: string;
  tasks: ApplicationTask[];
}

// ── Data Import ──────────────────────────────────────────────

export type ImportSourceCategory =
  | "Documents"
  | "Developer"
  | "Professional"
  | "Learning"
  | "Content"
  | "Other";

export interface ImportSource {
  id: string;
  name: string;
  description: string;
  icon: string; // Lucide icon name
  category: ImportSourceCategory;
  connected: boolean;
}

export type ImportStatus = "completed" | "processing" | "failed";

export interface ImportRecord {
  id: string;
  source: string;
  fileName: string;
  nodesExtracted: number;
  status: ImportStatus;
  importedAt: string;
}

// ── Analytics ────────────────────────────────────────────────

export interface KpiCard {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
}

export interface FunnelStep {
  label: string;
  value: number;
}

export interface SkillDemand {
  skill: string;
  demand: number; // percentage
}

export interface SectorResponse {
  sector: string;
  rate: number;
}

export interface AiInsight {
  id: string;
  type: "warning" | "tip" | "info";
  title: string;
  description: string;
}

export interface WeeklyApplications {
  day: string;
  applications: number;
}

// ── Dashboard ────────────────────────────────────────────────

export interface ActivityItem {
  id: string;
  type: "application" | "graph" | "interview" | "import";
  title: string;
  description: string;
  time: string;
  metadata?: string;
}

export interface NextAction {
  id: string;
  title: string;
  detail: string;
  date: string;
  urgent: boolean;
}

// ── Settings ─────────────────────────────────────────────────

export type StorageMode = "cloud" | "hybrid" | "local";

export interface ConnectedAccount {
  id: string;
  name: string;
  icon: string;
  connected: boolean;
  lastSync?: string;
}

export interface LlmProvider {
  id: string;
  name: string;
  models: string[];
  configured: boolean;
}
