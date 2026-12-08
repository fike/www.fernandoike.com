import type { Lang } from './site';

export interface ProjectItem {
  id: string;
  name: string;
  stack: string;
  status: 'oss' | 'preview';
  featured: boolean;
  repoUrl?: string;
  docsUrl?: string;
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
    docsUrl: 'https://fike.github.io/uirapia/',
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
    docsUrl: 'https://fike.github.io/molock/',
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

export interface ContributionLink {
  label: Record<Lang, string>;
  url: string | Record<Lang, string>;
}

export interface ContributionItem {
  name: string;
  primaryUrl: string;
  role: Record<Lang, string>;
  detail: Record<Lang, string>;
  links: ContributionLink[];
}

export const CONTRIBUTIONS: ContributionItem[] = [
  {
    name: 'Debian',
    primaryUrl: 'https://www.debian.org/',
    role: { pt: 'Contribuidor & Empacotamento', en: 'Contributor & Packaging' },
    detail: {
      pt: 'Empacotamento (.deb, pbuilder/pdebuild), relatórios de bugs, subdiretório debian/ upstream e atividades comunitárias no Debian Brasil e FISL.',
      en: 'Debian packaging (.deb, pbuilder/pdebuild), bug reports, upstream debian/ packaging, and community advocacy in Debian Brasil.',
    },
    links: [
      { label: { pt: 'Debian', en: 'Debian' }, url: 'https://www.debian.org/' },
      { label: { pt: 'Debian Brasil', en: 'Debian Brasil' }, url: 'https://debianbrasil.org.br/' },
      {
        label: { pt: 'PR PostgREST #299 (debian/)', en: 'PostgREST PR #299 (debian/)' },
        url: 'https://github.com/PostgREST/postgrest/pull/299',
      },
      {
        label: { pt: 'Artigos sobre Debian', en: 'Debian articles' },
        url: { pt: '/pt/tags/debian/', en: '/en/tags/debian/' },
      },
    ],
  },
  {
    name: 'PostgreSQL Brasil & Ecossistema PG',
    primaryUrl: 'https://www.postgresql.org.br/',
    role: { pt: 'Comunidade & Infraestrutura', en: 'Community & Infrastructure' },
    detail: {
      pt: 'Organização de encontros (PGBR), administração de listas/infraestrutura e contribuições open-source ao ecossistema PostgreSQL (pgvm, pydantic, asyncpg).',
      en: 'Event organization (PGBR), mailing list and infrastructure administration, and open-source contributions to the PostgreSQL ecosystem (pgvm, pydantic, asyncpg).',
    },
    links: [
      { label: { pt: 'PostgreSQL Brasil', en: 'PostgreSQL Brasil' }, url: 'https://www.postgresql.org.br/' },
      {
        label: { pt: 'PRs no pgvm', en: 'pgvm PRs' },
        url: 'https://github.com/guedes/pgvm/pulls?q=is%3Apr+author%3Afike',
      },
      {
        label: { pt: 'PR Pydantic #2567', en: 'Pydantic PR #2567' },
        url: 'https://github.com/pydantic/pydantic/pull/2567',
      },
      {
        label: { pt: 'PR asyncpg #717', en: 'asyncpg PR #717' },
        url: 'https://github.com/MagicStack/asyncpg/pull/717',
      },
      {
        label: { pt: 'Artigos PostgreSQL (PT)', en: 'PostgreSQL articles (PT)' },
        url: '/pt/tags/postgresql/',
      },
    ],
  },
  {
    name: 'DevOpsDays São Paulo & Ecossistema Docker',
    primaryUrl: 'https://devopsdays.org/events/2019-sao-paulo/welcome/',
    role: { pt: 'Co-organizador & Contribuidor', en: 'Co-organizer & Contributor' },
    detail: {
      pt: 'Curadoria e co-organização do DevOpsDays São Paulo (2018 a 2020), co-organização do Meetup Docker São Paulo e contribuição upstream ao Moby/Docker.',
      en: 'Program curation and co-organization of DevOpsDays São Paulo (2018 to 2020), Docker São Paulo Meetup, and upstream contribution to Moby/Docker.',
    },
    links: [
      {
        label: { pt: 'DevOpsDays SP 2019', en: 'DevOpsDays SP 2019' },
        url: 'https://devopsdays.org/events/2019-sao-paulo/welcome/',
      },
      {
        label: { pt: 'PRs devopsdays-web', en: 'devopsdays-web PRs' },
        url: 'https://github.com/devopsdays/devopsdays-web/pulls?q=is%3Apr+author%3Afike',
      },
      {
        label: { pt: 'PR Moby/Docker #31201', en: 'Moby/Docker PR #31201' },
        url: 'https://github.com/moby/moby/pull/31201',
      },
      {
        label: { pt: 'Meetup Docker SP', en: 'Docker SP Meetup' },
        url: 'https://www.meetup.com/Docker-Sao-Paulo/',
      },
      {
        label: { pt: 'Artigos DevOpsDays (PT)', en: 'DevOpsDays articles (PT)' },
        url: '/pt/tags/devopsdays/',
      },
    ],
  },
  {
    name: 'AppSec, CD Foundation & Cloud-Native',
    primaryUrl: 'https://github.com/ZupIT/horusec/pulls?q=is%3Apr+author%3Afike',
    role: { pt: 'Contribuições Upstream', en: 'Upstream Contributions' },
    detail: {
      pt: 'Contribuições em ferramentas de segurança e entrega contínua, incluindo suporte arm64 e Alpine Linux no Horusec, política de telemetria no TOC da Continuous Delivery Foundation, go-isatty e m1k1o/neko.',
      en: 'Contributions to security and continuous delivery tooling, including arm64 and Alpine Linux support in Horusec, telemetry policy in the Continuous Delivery Foundation TOC, go-isatty, and m1k1o/neko.',
    },
    links: [
      {
        label: { pt: 'PRs no Horusec', en: 'Horusec PRs' },
        url: 'https://github.com/ZupIT/horusec/pulls?q=is%3Apr+author%3Afike',
      },
      {
        label: { pt: 'PR CD Foundation TOC #89', en: 'CD Foundation TOC PR #89' },
        url: 'https://github.com/cdfoundation/toc/pull/89',
      },
      {
        label: { pt: 'PRs no Neko', en: 'Neko PRs' },
        url: 'https://github.com/m1k1o/neko/pulls?q=is%3Apr+author%3Afike',
      },
      {
        label: { pt: 'PR go-isatty #3', en: 'go-isatty PR #3' },
        url: 'https://github.com/mattn/go-isatty/pull/3',
      },
    ],
  },
  {
    name: 'Zabbix & OpenTelemetry',
    primaryUrl: 'https://opentelemetry.io/',
    role: { pt: 'Monitoramento & Observabilidade', en: 'Monitoring & Observability' },
    detail: {
      pt: 'Monitoramento, instrumentação distribuída com OpenTelemetry e produção de guias práticos sobre observabilidade em sistemas modernos.',
      en: 'Monitoring, distributed instrumentation with OpenTelemetry, and practical guides on observability in modern systems.',
    },
    links: [
      { label: { pt: 'OpenTelemetry', en: 'OpenTelemetry' }, url: 'https://opentelemetry.io/' },
      { label: { pt: 'Zabbix', en: 'Zabbix' }, url: 'https://www.zabbix.com/' },
      {
        label: { pt: 'Artigo: Observabilidade com OTel', en: 'Article: Observability with OTel (PT)' },
        url: '/pt/2021/11/02/observabilidade-com-opentelemetry/',
      },
    ],
  },
];
