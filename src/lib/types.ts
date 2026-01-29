import type { LucideIcon } from "lucide-react";

export type GtmStrategy = {
  app: string;
  icon: LucideIcon;
  targetMarket: string;
  gtmApproach: string;
  keyMessaging: string;
};

export type Bundle = {
  title: string;
  description: string;
};

export type Pricing = {
  app: string;
  model: string;
  price: string;
};

export type Partnership = {
  app: string;
  potentialPartners: string;
  collaborationType: string;
};

export type RoadmapPhase = {
  phase: string;
  duration: string;
  title: string;
  tasks: string[];
};

export type Principle = {
  title: string;
  description: string;
};
