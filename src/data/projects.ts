import type { Lang } from './site';

export interface ProjectItem {
  id: string;
  name: string;
  stack: string;
  status: 'oss' | 'preview';
  featured: boolean;
  repoUrl?: string;
  license?: string;
  summary: Record<Lang, string>;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'uirapia',
    name: 'Uirapia',
    stack: 'Rust 2024 · AppSec · SARIF / MCP',
    status: 'oss',
    featured: true,
    repoUrl: 'https://github.com/fike/uirapia',
    license: 'Apache-2.0',
    summary: {
      pt: 'Motor de Application Security open-source em binário único e zero-Docker, projetado desde a base para Developer Experience sub-segundo e integração nativa com agentes de código de IA (SAST, Secrets, SCA alcançável e IaC).',
      en: 'Open-source, zero-Docker, single-binary Application Security engine written in Rust 2024, engineered for sub-second developer feedback loops and AI coding agents (SAST, Secrets, reachable SCA, and IaC).',
    },
  },
  {
    id: 'molock',
    name: 'Molock',
    stack: 'Rust · Actix-web · OpenTelemetry · SLSA 2',
    status: 'oss',
    featured: true,
    repoUrl: 'https://github.com/fike/molock',
    license: 'Open Source',
    summary: {
      pt: 'Mock server de alta vazão para pipelines de CI/CD e testes de estresse, construído em Rust com Actix-web, endpoints configuráveis, integração nativa com OpenTelemetry e proveniência SLSA 2.',
      en: 'High-performance mock server designed for CI/CD pipelines and stress testing. Built in Rust with Actix-web, configurable responses, native OpenTelemetry instrumentation, and SLSA 2 provenance.',
    },
  },
  {
    id: 'sumex',
    name: 'Sumex',
    stack: 'Rust · Linux Kernel Isolation · CI/CD',
    status: 'preview',
    featured: true,
    summary: {
      pt: 'Motor de CI/CD especulativo agent-native em Rust focado em loops de feedback abaixo de um segundo, alta concorrência e isolamento estrito no kernel.',
      en: 'Agent-native speculative CI/CD engine built in Rust for sub-second feedback loops, high concurrency, and strict kernel isolation.',
    },
  },
  {
    id: 'kanbrio',
    name: 'Kanbrio',
    stack: 'TypeScript · Lean / Kanban',
    status: 'oss',
    featured: true,
    repoUrl: 'https://github.com/fike/kanbrio',
    license: 'Open Source',
    summary: {
      pt: 'Sistema Kanban open-source orientado a fluxo contínuo, limites de WIP e visibilidade operacional inspirada em práticas Lean e Businessmap.',
      en: 'Open-source Kanban system focused on continuous flow, WIP limits, and operational visibility inspired by Lean and Businessmap workflows.',
    },
  },
  {
    id: 'fastapi-blog',
    name: 'ABlogsys (fastapi-blog)',
    stack: 'Python · FastAPI · SolidJS · OpenTelemetry',
    status: 'oss',
    featured: false,
    repoUrl: 'https://github.com/fike/fastapi-blog',
    license: 'MIT',
    summary: {
      pt: 'Plataforma editorial open-source com backend FastAPI instrumentado com OpenTelemetry/Jaeger/Prometheus e frontend reativo em SolidJS.',
      en: 'Open-source editorial blog platform pairing a FastAPI backend instrumented with OpenTelemetry/Jaeger/Prometheus and a SolidJS frontend.',
    },
  },
  {
    id: 'pontocafe',
    name: 'PontoCafé Podcast',
    stack: 'Static Archive · Community',
    status: 'oss',
    featured: false,
    repoUrl: 'https://github.com/fike/pontocafe',
    license: 'Open Source',
    summary: {
      pt: 'Repositório e acervo do podcast PontoCafé com episódios e discussões sobre software livre, infraestrutura e cultura de engenharia.',
      en: 'Source repository and archive for the PontoCafé podcast covering open source, infrastructure, and engineering culture.',
    },
  },
];

export interface ContributionItem {
  name: string;
  role: Record<Lang, string>;
  detail: Record<Lang, string>;
}

export const CONTRIBUTIONS: ContributionItem[] = [
  {
    name: 'Debian',
    role: { pt: 'Contribuidor & Empacotamento', en: 'Contributor & Packaging' },
    detail: {
      pt: 'Empacotamento (.deb, pbuilder/pdebuild), documentação, organização de atividades comunitárias no FISL e incentivo à comunidade Debian Brasil.',
      en: 'Debian packaging (.deb, pbuilder/pdebuild), documentation, and community advocacy in Debian Brasil.',
    },
  },
  {
    name: 'PostgreSQL Brasil',
    role: { pt: 'Comunidade & Infraestrutura', en: 'Community & Infrastructure' },
    detail: {
      pt: 'Organização de encontros e PGBR, administração de listas/infraestrutura e criação do utilitário pgvm para múltiplos ambientes PostgreSQL.',
      en: 'Event organization (PGBR), mailing list and infrastructure administration, and creation of the pgvm environment manager.',
    },
  },
  {
    name: 'DevOpsDays São Paulo & Docker SP',
    role: { pt: 'Co-organizador & Mentor', en: 'Co-organizer & Mentor' },
    detail: {
      pt: 'Curadoria técnica, organização do DevOpsDays São Paulo e co-organização do Meetup Docker São Paulo e Docker Global Mentor Week.',
      en: 'Program curation and co-organization of DevOpsDays São Paulo, Docker São Paulo Meetup, and Docker Global Mentor Week.',
    },
  },
  {
    name: 'Zabbix & OpenTelemetry',
    role: { pt: 'Monitoramento & Observabilidade', en: 'Monitoring & Observability' },
    detail: {
      pt: 'Contribuições, guias práticos de instrumentação distribuída e aplicação de telemetria em sistemas de alta escala.',
      en: 'Contributions, practical distributed instrumentation guides, and production telemetry implementations.',
    },
  },
];
