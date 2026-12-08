import { renderOgPng } from '../../lib/og';
import { UI } from '../../data/i18n';
import type { Lang } from '../../data/site';

export function getStaticPaths() {
  return [{ params: { lang: 'pt' } }, { params: { lang: 'en' } }];
}

export async function GET(context: { params: { lang: string } }) {
  const lang = context.params.lang as Lang;
  const t = UI[lang];
  const png = await renderOgPng({
    title: t.home.headline,
    subtitle: t.siteDescription,
    meta: lang === 'pt' ? 'PORTUGUÊS · /pt/' : 'ENGLISH · /en/',
  });

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
