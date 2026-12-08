import type { Lang } from './site';

export interface TalkItem {
  year: string;
  title: Record<Lang, string>;
  event: string;
  articleUrl?: string;
  kind: 'talk' | 'podcast';
  summary: Record<Lang, string>;
}

export const TALKS: TalkItem[] = [
  {
    year: '2019',
    title: {
      pt: 'Um review do DevOpsDays 2019 São Paulo',
      en: 'DevOpsDays 2019 São Paulo: Review & Program Curation',
    },
    event: 'DevOpsDays São Paulo',
    articleUrl: '/pt/2019/04/29/um-review-do-devopsdays-2019-sao-paulo/',
    kind: 'talk',
    summary: {
      pt: 'Balanço de curadoria, métricas de público e lições aprendidas na organização do DevOpsDays São Paulo 2019.',
      en: 'Retrospective on program curation, audience metrics, and lessons learned organizing DevOpsDays São Paulo 2019.',
    },
  },
  {
    year: '2018',
    title: {
      pt: 'Por que ir ao DevOpsDays São Paulo 2018 & Review',
      en: 'DevOpsDays São Paulo 2018: Curation & Retrospective',
    },
    event: 'DevOpsDays São Paulo',
    articleUrl: '/pt/2018/07/22/review-devopsdays-sao-paulo-2018/',
    kind: 'talk',
    summary: {
      pt: 'Relatório completo da edição 2018 cobrindo SRE, Lean, DevSecOps, Continuous Delivery e cultura organizacional.',
      en: 'Full retrospective of the 2018 edition covering SRE, Lean, DevSecOps, Continuous Delivery, and engineering culture.',
    },
  },
  {
    year: '2017',
    title: {
      pt: 'Kubernetes: passado, presente e futuro (slides)',
      en: 'Kubernetes: Past, Present and Future (slides)',
    },
    event: 'Comunidade / Conferências',
    articleUrl: '/pt/2017/11/13/e-o-futuro/',
    kind: 'talk',
    summary: {
      pt: 'Apresentação sobre a evolução da orquestração de containers e perspectivas do ecossistema Kubernetes.',
      en: 'Presentation on the evolution of container orchestration and the Kubernetes ecosystem.',
    },
  },
  {
    year: '2016',
    title: {
      pt: 'DevOps Anti-Patterns (1.5)',
      en: 'DevOps Anti-Patterns',
    },
    event: 'The Developer’s Conference (TDC)',
    articleUrl: '/en/2016/07/11/devops-anti-patterns/',
    kind: 'talk',
    summary: {
      pt: 'Palestra e fishbowl na trilha Agile Infrastructure sobre antipadrões comuns na adoção de DevOps.',
      en: 'Talk and fishbowl session in the Agile Infrastructure track examining common organizational anti-patterns in DevOps.',
    },
  },
  {
    year: '2014',
    title: {
      pt: 'Web Performance & Front-end Optimization',
      en: 'Web Performance & Front-end Optimization',
    },
    event: 'TDC São Paulo',
    articleUrl: '/pt/2014/08/22/tdc-2014-e-palestra-sobre-web-performance/',
    kind: 'talk',
    summary: {
      pt: 'Análise prática de gargalos web, TTFB, compressão, CDNs e métricas de carregamento em produção.',
      en: 'Practical analysis of web bottlenecks, TTFB, compression, CDNs, and production loading metrics.',
    },
  },
  {
    year: '2013',
    title: {
      pt: 'Palestra na Campus Party: Otimização de Performance Web',
      en: 'Campus Party Talk: Web Performance Optimization',
    },
    event: 'Campus Party Brasil',
    articleUrl: '/pt/2013/02/01/palestra-na-campus-party/',
    kind: 'talk',
    summary: {
      pt: 'Apresentação sobre boas práticas de Front-end Optimization (FEO) e diagnóstico de gargalos com PageSpeed.',
      en: 'Talk on Front-end Optimization (FEO) best practices and bottleneck diagnostics.',
    },
  },
  {
    year: '2017',
    title: {
      pt: 'Na Estrada DevOps (Co-host)',
      en: 'Na Estrada DevOps Podcast (Co-host)',
    },
    event: 'Na Estrada DevOps',
    articleUrl: '/pt/2017/04/09/novo-podcast-na-estrada-devops/',
    kind: 'podcast',
    summary: {
      pt: 'Podcast em português dedicado a cultura DevOps, SRE, entrega contínua, sistemas distribuídos e histórias reais de operação.',
      en: 'Portuguese technical podcast covering DevOps culture, SRE, continuous delivery, and real-world operations.',
    },
  },
  {
    year: '2016',
    title: {
      pt: 'Podcast PontoCafé: Nuvens Desastradas & Incidentes',
      en: 'PontoCafé Podcast: Cloud Outages & Incidents',
    },
    event: 'PontoCafé Podcast',
    articleUrl: '/pt/2016/12/03/apocaliptic-podcast-nuvens-desastradas/',
    kind: 'podcast',
    summary: {
      pt: 'Episódio comentando incidentes reais de infraestrutura, DDoS em provedores de DNS (Dyn) e resiliência.',
      en: 'Episode discussing real infrastructure incidents, DNS DDoS outages (Dyn), and system resilience.',
    },
  },
  {
    year: '2013',
    title: {
      pt: 'DatabaseCast #38: Vagas de MySQL e PostgreSQL',
      en: 'DatabaseCast #38: MySQL & PostgreSQL Careers',
    },
    event: 'DatabaseCast',
    articleUrl: '/pt/2013/10/21/databasecast-38-vagas-de-mysql-e-postgresql/',
    kind: 'podcast',
    summary: {
      pt: 'Bate-papo técnico sobre mercado, operação e carreira em bancos de dados relacionais open-source.',
      en: 'Technical conversation on open-source relational databases, operations, and engineering careers.',
    },
  },
];
