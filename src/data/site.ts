import type { CollectionEntry } from 'astro:content';

export type Lang = 'pt' | 'en';

export const SITE = {
  url: 'https://www.fernandoike.com',
  name: 'Fernando Ike',
  handle: 'fike',
  email: 'fike@maburix.com',
  avatar: '/images/fike_foto.png',
  social: {
    github: 'https://github.com/fike',
    linkedin: 'https://www.linkedin.com/in/fernandoike/',
    youtube: 'https://www.youtube.com/channel/UCREewYvRYYQSLlJYEq_ZXvw',
  },
} as const;

export function isLang(value: string | undefined): value is Lang {
  return value === 'pt' || value === 'en';
}

export function hugoUrlize(input: string): string {
  return String(input)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9\s-_.]/g, ' ')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getPostUrl(post: CollectionEntry<'posts'>): string {
  const { lang, year, month, day, postSlug } = post.data;
  return `/${lang}/${year}/${month}/${day}/${postSlug}/`;
}

export function getOgPath(lang: Lang, slugKey: string): string {
  return `/og/${lang}/${slugKey}.png`;
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    timeZone: 'UTC',
  }).format(date);
}

export function formatIsoDate(year: string, month: string, day: string): string {
  return `${year}-${month}-${day}`;
}

export function getReadingTimeMinutes(body: string | undefined): number {
  if (!body) return 1;
  const plain = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#*_`>~-]/g, ' ');
  const words = plain.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function getPostExcerpt(post: CollectionEntry<'posts'>, maxLength = 165): string {
  const desc = post.data.description?.trim();
  if (desc && desc.toLowerCase() !== 'em revisão') {
    return desc;
  }
  const body = post.body || '';
  const cleaned = body
    .replace(/^>\s*Em revisão.*$/gim, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#*_`>~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return post.data.title;
  if (cleaned.length <= maxLength) return cleaned;
  return `${cleaned.slice(0, maxLength).replace(/\s+\S*$/, '')}…`;
}

export function sortPostsDesc(posts: CollectionEntry<'posts'>[]): CollectionEntry<'posts'>[] {
  return [...posts].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
