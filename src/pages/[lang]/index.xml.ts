import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { getPostExcerpt, getPostUrl, SITE, sortPostsDesc, type Lang } from '../../data/site';
import { UI } from '../../data/i18n';

export function getStaticPaths() {
  return [{ params: { lang: 'pt' } }, { params: { lang: 'en' } }];
}

export async function GET(context: { params: { lang: string }; site?: URL }) {
  const lang = context.params.lang as Lang;
  const t = UI[lang];
  const posts = sortPostsDesc(
    await getCollection('posts', ({ data }) => data.lang === lang && !data.draft)
  );

  return rss({
    title: t.siteTitle,
    description: t.siteDescription,
    site: context.site || SITE.url,
    customData: `<language>${t.htmlLang}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: getPostExcerpt(post, 240),
      link: getPostUrl(post),
      categories: post.data.tags,
    })),
  });
}
