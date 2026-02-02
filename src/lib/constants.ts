import type { GtmStrategy, Bundle, Pricing, Partnership, RoadmapPhase, Principle } from '@/lib/types';
import { Target, Briefcase, ShieldCheck, Bot, Banknote, Rocket, GitMerge, Lightbulb, Scale, DollarSign, Layers } from 'lucide-react';

export const PRINCIPLES: Principle[] = [
  {
    title: "Trust-First Approach",
    description: "Every app's pricing, pilot, and partnership is clean and transparent. Maintain integrity with both enterprise clients and individual users.",
  },
  {
    title: "Quality over Hype",
    description: "No marketing exaggeration. Focus on showcasing proven workflows and AI/Tech demos.",
  },
  {
    title: "Long-Term Relationships",
    description: "Partnership and subscription relationships are prioritized for recurring value creation, not short-term cash.",
  },
];

export const GTM_STRATEGIES: GtmStrategy[] = [
  {
    app: "MuseVerse",
    icon: Rocket,
    targetMarket: "Content creators, Marketing agencies",
    gtmApproach: "Influencer Marketing, YouTube demos, TikTok/Instagram Ads",
    keyMessaging: "“AI-driven videos in minutes, monetize your content, no production team needed”",
  },
  {
    app: "FreelanceFlow",
    icon: Briefcase,
    targetMarket: "Freelance platforms, SMBs, remote-hiring startups",
    gtmApproach: "B2B Outreach (LinkedIn, Upwork Alternatives), Webinars",
    keyMessaging: "“AI-powered matching + escrow → trusted freelance hiring ecosystem”",
  },
  {
    app: "TestPay Pilot",
    icon: Banknote,
    targetMarket: "Banks, Fintech, e-commerce platforms",
    gtmApproach: "Direct Enterprise Sales, LinkedIn B2B outreach",
    keyMessaging: "“Safely launch payment systems, reduce failures & compliance risk”",
  },
  {
    app: "SimuGuard",
    icon: ShieldCheck,
    targetMarket: "Corporate IT/security teams, Government, Training institutes",
    gtmApproach: "B2B LinkedIn outreach, Security Conferences, Pilot workshops",
    keyMessaging: "“Simulate & govern cybersecurity risks in a compliant, AI-driven environment”",
  },
  {
    app: "AI Portfolio & Blogging",
    icon: Bot,
    targetMarket: "Freelancers, Creators, Agencies",
    gtmApproach: "Social media, Freelance platform partnerships, Bundled with FreelanceFlow",
    keyMessaging: "“AI-powered portfolio & blog → build personal brand effortlessly”",
  },
];

export const BUNDLE_STRATEGIES: Bundle[] = [
    {
        title: "FreelanceFlow + AI Portfolio",
        description: "Freelancers on FreelanceFlow get a free AI Portfolio for 3 months. Aims for a $5–$15/user/month conversion."
    },
    {
        title: "MuseVerse + AI Portfolio",
        description: "Creators with a MuseVerse subscription get a discounted AI Portfolio, driving retention."
    },
    {
        title: "SimuGuard + TestPay Pilot",
        description: "Enterprise clients adopting one app receive a bundled discounted pilot for the second, increasing contract value."
    }
];

export const PRICING_ARCHITECTURE: Pricing[] = [
  { app: "MuseVerse", model: "Freemium → Subscription", price: "Free: 5 videos/month, Paid: $15–$30/month" },
  { app: "AI Portfolio", model: "Freemium → Subscription", price: "Free: 5 blog posts, Paid: $5–$15/month" },
  { app: "FreelanceFlow", model: "SaaS subscription / B2B", price: "$49–$99/month per client platform" },
  { app: "TestPay Pilot", model: "Enterprise Licensing", price: "$5k–$20k/year, Pilot: $2k–$5k/3 months" },
  { app: "SimuGuard", model: "Enterprise Licensing", price: "$5k–$25k/year, Pilot: $3k/3 months" },
];

export const PARTNERSHIP_ROADMAP: Partnership[] = [
  { app: "MuseVerse", potentialPartners: "Canva, Descript, Promo.com", collaborationType: "API integration or reseller program" },
  { app: "FreelanceFlow", potentialPartners: "Upwork Alternatives, Fiverr clones, TalentLMS", collaborationType: "SaaS integration, co-marketing" },
  { app: "TestPay Pilot", potentialPartners: "Shopify, WooCommerce, Local fintechs", collaborationType: "Plugin / API integration" },
  { app: "SimuGuard", potentialPartners: "Cybersecurity institutes, Corporate training", collaborationType: "White-label SaaS, certification packages" },
  { app: "AI Portfolio", potentialPartners: "FreelanceFlow, MuseVerse", collaborationType: "Bundling / cross-sell" },
];

export const EXECUTION_ROADMAP: RoadmapPhase[] = [
  {
    phase: "1",
    duration: "0–3 months",
    title: "Pilot Launch & GTM Prep",
    tasks: [
      "Set up landing pages & demos",
      "Identify pilot clients",
      "Launch initial bundles",
    ],
  },
  {
    phase: "2",
    duration: "3–6 months",
    title: "Early Revenue & Partnerships",
    tasks: [
      "Acquire first paid users",
      "Run paid enterprise pilots",
      "Begin partner integrations",
    ],
  },
  {
    phase: "3",
    duration: "6–9 months",
    title: "Scale & Optimize",
    tasks: [
      "Convert pilots to annual licenses",
      "Expand marketing campaigns",
      "Optimize user funnels",
    ],
  },
  {
    phase: "4",
    duration: "9–12 months",
    title: "Future Growth",
    tasks: [
      "Achieve $300K+ ARR target",
      "Expand product lines",
      "Hire for scale",
    ],
  },
];


export const NAV_LINKS = [
    { href: "/dashboard", label: "Overview", icon: Target },
    { href: "/dashboard/freelanceflow", label: "FreelanceFlow", icon: Briefcase },
    { href: "/dashboard/gtm-strategy", label: "GTM Strategy", icon: Rocket },
    { href: "/dashboard/pricing", label: "Pricing", icon: DollarSign },
    { href: "/dashboard/partnerships", label: "Partnerships", icon: GitMerge },
    { href: "/dashboard/bundle-strategy", label: "Bundle Strategy", icon: Layers },
    { href: "/dashboard/ai-portfolio", label: "AI Portfolio Generator", icon: Bot },
    { href: "/dashboard/test-pay-simulation", label: "TestPay AI Guard", icon: Scale },
    { href: "/dashboard/simuguard", label: "SimuGuard", icon: ShieldCheck },
];
