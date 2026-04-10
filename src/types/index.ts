export interface Enrichment {
  page_title: string | null;
  meta_description: string | null;
  github_found: boolean;
  github_total_stars: number;
  github_top_repo: string | null;
  github_top_stars: number;
  github_languages: string | null;
  npm_found: boolean;
  npm_package_count: number;
  npm_top_package: string | null;
  docker_found: boolean;
  docker_image_count: number;
  docker_top_image: string | null;
  docker_top_pulls: number;
}

/* ── Overview (Reo.Dev value props) ── */
export interface OverviewCard {
  title: string;
  description: string;
  icon: string; // eye, target, send
}

export interface OverviewData {
  heading: string;
  subheading: string;
  cards: OverviewCard[];
}

/* ── Technographics ── */
export interface TechnographicsData {
  heading: string;
  target_technologies: string[];
  competitors: string[];
}

/* ── Intent Signals (1st + 3rd party) ── */
export interface IntentSignalCard {
  title: string;
  icon: string;
  description: string;
}

export interface IntentSignalsData {
  heading: string;
  subheading: string;
  first_party: IntentSignalCard[];
  third_party: IntentSignalCard[];
}

/* ── Reo Intelligence ── */
export interface PotentialBuyer {
  name: string;
  title: string;
  company_type: string;
  status: 'Ready to Buy' | 'In POC' | 'Discovering' | 'Exploring';
  intent_score: number;
}

export interface ReoIntelligenceData {
  heading: string;
  subheading: string;
  buyer_criteria: string[];
  potential_buyers: PotentialBuyer[];
}

/* ── GTM Gaps (kept from assignment) ── */
export interface GTMGap {
  gap_title: string;
  gap_description: string;
  opportunity: string;
}

/* ── Why Reo.Dev (kept from assignment) ── */
export interface WhyReodevItem {
  feature: string;
  description: string;
  value_to_company: string;
}

/* ── Integrations ── */
export interface IntegrationUseCase {
  title: string;
  description: string;
  bullets: string[];
}

export interface IntegrationsData {
  heading: string;
  subheading: string;
  sales_outreach: IntegrationUseCase;
  marketing_campaigns: IntegrationUseCase;
}

/* ── Use Cases / Playbook (kept from assignment) ── */
export interface UseCase {
  title: string;
  signal: string;
  insight: string;
  action: string;
}

/* ── Full One-Pager Content ── */
export interface OnePagerContent {
  headline: string;
  subheadline: string;
  hero_signals: string[];
  overview: OverviewData;
  technographics: TechnographicsData;
  intent_signals: IntentSignalsData;
  reo_intelligence: ReoIntelligenceData;
  gtm_gaps: GTMGap[];
  why_reodev: WhyReodevItem[];
  integrations: IntegrationsData;
  use_cases: UseCase[];
  cta_text: string;
}

export interface GeneratedOnePager {
  slug: string;
  company_name: string;
  domain: string;
  enrichment: Enrichment;
  content: OnePagerContent;
  generated_at: string;
}

export type GenerationStep = {
  id: string;
  label: string;
  status: 'pending' | 'active' | 'completed' | 'error';
};

export type AIProvider = 'anthropic' | 'openai';
