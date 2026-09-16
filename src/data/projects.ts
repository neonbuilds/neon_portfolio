import { enterpriseProjects } from './enterprise-work';

export interface Project {
  slug: string;
  name: string;
  shortDescription: string;
  overview: string;
  enterprise?: boolean;
  organization?: string;
  role?: string;
  period?: string;
  ownership?: string;
  metrics?: { value: string; label: string }[];
  decisions?: { title: string; description: string }[];
  flow?: { title: string; detail: string }[];
  operations?: string;
  techStack: {
    frontend: string[];
    backend: string[];
    ai: string[];
    infrastructure: string[];
  };
  features: string[];
  github?: string;
  liveUrl?: string;
  order: number;
}

export const projects: Project[] = [
  ...enterpriseProjects,
  {
    slug: 'outbound-ai',
    name: 'Multi-Agent AI Outreach System',
    shortDescription:
      'Full-stack multi-agent AI system for automated email outreach, research, and response classification.',
    overview:
      'An independent engineering project that connects three specialized AI agents with real application workflows: research, outreach, and reply classification. Seven BullMQ workers handle background processing, while Gmail and Outlook OAuth integrations connect email accounts. Seventeen REST API endpoints support the dashboard, with Prisma managing relational data for campaigns, contacts, sequences, and AI-generated results.',
    techStack: {
      frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
      backend: ['Node.js', 'BullMQ', 'Prisma', '17 API Endpoints'],
      ai: ['Claude API', '3 AI Agents', 'Multi-Agent Orchestration'],
      infrastructure: ['Gmail OAuth', 'Outlook OAuth', 'Background Workers'],
    },
    features: [
      'Three specialized AI agents — Research, Outreach, and Response Classification — each with distinct prompts and tool access, orchestrated via a central coordinator.',
      'Seven BullMQ worker queues handling email sending, reply monitoring, contact enrichment, sequence scheduling, and AI inference jobs, with retries and exponential backoff.',
      'Seventeen REST API endpoints covering campaign CRUD, sequence management, contact import/export, analytics aggregation, and OAuth token refresh.',
      'Gmail and Outlook OAuth authorization-code flows, AES-256-GCM encrypted token storage, and automatic access-token refresh for connected email accounts.',
      'Prisma ORM with a relational schema modelling contacts, campaigns, sequences, email events, and AI classification results.',
    ],
    order: 1,
  },
  {
    slug: 'chat-platform',
    name: 'Conversational AI & Automation Pipeline',
    shortDescription:
      'Multi-tenant AI chat platform with embeddable widget, analytics dashboard, and automated email follow-up.',
    overview:
      'A multi-tenant SaaS platform that lets businesses embed an AI-powered chat widget on their websites in a single script tag. Each tenant gets isolated configuration, a knowledge base, and a JWT-authenticated analytics dashboard for monitoring conversations and leads. When the AI detects a buying signal in the conversation, it triggers an n8n webhook that fires an automated multi-step email follow-up sequence — turning anonymous visitors into warm prospects without manual intervention.',
    techStack: {
      frontend: ['Vanilla JavaScript', 'HTML/CSS', 'Dashboard UI'],
      backend: ['Node.js', 'Express', 'JWT Auth', 'Rate Limiting'],
      ai: ['Claude API', 'Knowledge Base', 'Buying Signal Detection'],
      infrastructure: ['n8n Webhooks', 'Email Automation', 'Multi-Tenant Config'],
    },
    features: [
      'Embeddable chat widget delivered via a single script tag; tenants configure personality, knowledge base, and branding through a JSON config file without touching the core codebase.',
      'Multi-tenant architecture with per-client data isolation — each tenant\'s leads, conversation logs, and email events are stored in dedicated directories on a persistent Railway volume.',
      'JWT-authenticated client dashboard with real-time analytics, lead management, CSV export, and email sequence tracking accessible at the /dashboard/ route.',
      'n8n webhook pipeline that fires on buying-signal detection, enrolling the prospect in a multi-step drip email sequence and logging all delivery and open events back to the platform.',
    ],
    github: 'https://github.com/neonbuilds/neon-chat-platform',
    order: 2,
  },
  {
    slug: 'linguai',
    name: 'LinguAI — AI Language Learning Platform',
    shortDescription:
      'AI-powered language learning with real-time conversation practice and spaced repetition.',
    overview:
      'LinguAI is a full-stack language learning application that pairs GPT-4o with the proven SM-2 spaced repetition algorithm to create adaptive, personalized study plans. Learners practice through real-time AI conversations streamed over Server-Sent Events, with the Web Speech API enabling hands-free speaking and listening exercises. An 18-endpoint Express backend backed by a Neon serverless PostgreSQL database tracks vocabulary mastery, lesson progress, and review schedules — surfacing the right content at the right moment.',
    techStack: {
      frontend: ['React', 'TypeScript', 'Tailwind CSS', 'TanStack Query'],
      backend: ['Express', 'Drizzle ORM', 'PostgreSQL', '18 API Endpoints'],
      ai: ['OpenAI GPT-4o', 'SSE Streaming', 'Learning Plan Generation'],
      infrastructure: ['Neon Serverless DB', 'Session Auth', 'Web Speech API'],
    },
    features: [
      'Real-time AI conversation practice streamed token-by-token over Server-Sent Events, giving learners instant feedback without full round-trip latency.',
      'SM-2 spaced repetition schedules vocabulary reviews at intervals that adapt to each learner\'s recall performance across sessions.',
      'AI-generated personalized learning plans that assess current proficiency and build a structured curriculum tailored to the learner\'s target language and goals.',
      'Web Speech API integration for voice input and text-to-speech output, enabling hands-free speaking and pronunciation practice directly in the browser.',
    ],
    github: 'https://github.com/neonbuilds/Lingu',
    order: 3,
  },
  {
    slug: 'nutriscan',
    name: 'NutriScan — AI Menu Scanner',
    shortDescription:
      'Cross-platform mobile app that scans restaurant menus with OCR and estimates nutrition using AI.',
    overview:
      'NutriScan is a React Native mobile application that lets users photograph restaurant menus and instantly get nutritional breakdowns for every dish. The app orchestrates a multi-step AI pipeline: Google Cloud Vision extracts text from the photo, Claude AI parses individual menu items from the OCR output, and Nutritionix provides verified nutrition data with Claude as an estimation fallback. Four Supabase Edge Functions handle the backend logic, backed by an 8-table PostgreSQL schema tracking users, scans, meal logs, restaurants, and subscription tiers. The app includes daily macro tracking, allergen warnings, restaurant search via Google Places, and a freemium model with RevenueCat subscription management.',
    techStack: {
      frontend: ['React Native', 'Expo', 'TypeScript', 'React Navigation'],
      backend: ['Supabase Edge Functions (Deno)', 'PostgreSQL', 'Supabase Auth', 'Supabase Storage'],
      ai: ['Claude Haiku 4.5', 'Google Cloud Vision OCR', 'Nutritionix API'],
      infrastructure: ['Google Places API', 'RevenueCat', 'Async Storage'],
    },
    features: [
      'Camera-based menu scanning pipeline: Google Cloud Vision OCR → Claude AI parsing → Nutritionix lookup with AI estimation fallback — delivering calorie and macro breakdowns from a single photo.',
      'Four Supabase Edge Functions orchestrating scan processing, restaurant search, menu browsing, and subscription verification across multiple third-party APIs.',
      'PostgreSQL schema with Row Level Security policies for user data, scans, menu items, meal logs, subscriptions, and favorites.',
      'Daily nutrition tracking with macro progress visualization, customizable calorie targets, and meal logging across breakfast, lunch, dinner, and snacks.',
      'Freemium subscription model with RevenueCat — free tier (3 scans/day, calories only) and premium tier (unlimited scans, full macros, allergen warnings).',
    ],
    order: 4,
  },
  {
    slug: 'web-applications',
    name: 'Full-Stack Web Applications',
    shortDescription:
      'Production web applications featuring booking systems, payment processing, and live API integrations.',
    overview:
      'A collection of production web applications built for real organizations, each solving distinct problems with modern full-stack tools. A1Brows is a beauty salon booking portal with a 50+ service catalog and third-party scheduling integration. Nova Royals is a nonprofit donation portal with Stripe Checkout for secure payment processing. The Real Estate platform pulls live property listings from the Realty-in-US API with advanced filtering, autocomplete search, and a mock data fallback system for resilient development.',
    techStack: {
      frontend: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Shadcn UI', 'Framer Motion'],
      backend: ['Express', 'Drizzle ORM', 'PostgreSQL', 'Stripe API', 'Vercel Serverless'],
      ai: [],
      infrastructure: ['RapidAPI', 'BookedBy', 'React Query', 'Mock Data Fallback'],
    },
    features: [
      'Beauty salon booking portal with React, Express, PostgreSQL, and Drizzle ORM — featuring a real-time service catalog with 50+ service variations, appointment management, and third-party BookedBy integration.',
      'Nonprofit donation and e-commerce portal with Stripe Checkout integration, dynamic donation tiers ($25–$250 + custom), and Vercel serverless functions for secure server-side session creation.',
      'Real estate property search platform integrated with Realty-in-US API for live DMV property data, featuring advanced filtering, location autocomplete, image galleries, and a mock data fallback system.',
      'Responsive, mobile-first designs across all three applications with Framer Motion animations, Shadcn UI accessible components, and optimized Core Web Vitals.',
    ],
    github: 'https://github.com/neonbuilds/A1Brows',
    order: 5,
  },
  {
    slug: 'ai-homelab',
    name: 'Declarative AI Homelab',
    shortDescription: 'A NixOS and k3s cluster for local LLMs, managed as code with reproducible configuration and atomic rollback.',
    overview: 'I built a homelab cluster running NixOS and k3s, with local LLMs served from a laptop GPU node. A Nix flake defines the cluster, tooling, and manifests so the environment can be reproduced from code. The project gives me a hands-on environment for exploring local inference and declarative infrastructure.',
    techStack: { frontend: [], backend: ['Local LLM Serving'], ai: ['Local Models'], infrastructure: ['NixOS', 'k3s', 'Nix Flakes', 'GPU Node'] },
    features: [
      'Defined the cluster, tooling, and manifests through a Nix flake for reproducible configuration.',
      'Served local LLMs from a laptop GPU node in the NixOS and k3s environment.',
      'Managed system changes through declarative rebuilds with atomic rollback to the last known-good generation.',
    ],
    flow: [
      { title: 'Declarative configuration', detail: 'A Nix flake defines the systems, tooling, and manifests.' },
      { title: 'NixOS & k3s', detail: 'The cluster environment is managed through configuration and rebuilds.' },
      { title: 'Local inference', detail: 'Local LLMs are served from the laptop GPU node.' },
    ],
    operations: 'System changes can be rolled back to a previous generation when a rebuild introduces a problem.',
    order: 0,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev: Project; next: Project } {
  const sorted = [...projects].sort((a, b) => a.order - b.order);
  const idx = sorted.findIndex((p) => p.slug === slug);
  const prev = sorted[(idx - 1 + sorted.length) % sorted.length];
  const next = sorted[(idx + 1) % sorted.length];
  return { prev, next };
}
