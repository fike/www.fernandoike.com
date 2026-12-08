import { getCollection } from 'astro:content';
import { renderOgPng } from '../../../lib/og';
import { formatIsoDate, getPostExcerpt } from '../../../data/site';

export async function getStaticPaths() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.map((post) => ({
    params: {
      lang: post.data.lang,
      slug: `${post.data.year}/${post.data.month}/${post.data.day}/${post.data.postSlug}`,
    },
    props: { post },
  }));
}

export async function GET(context: { props: { post: any } }) {
  const { post } = context.props;
  const iso = formatIsoDate(post.data.year, post.data.month, post.data.day);
  const png = await renderOgPng({
    title: post.data.title,
    subtitle: getPostExcerpt(post, 145),
    meta: `${iso} · ${post.data.lang.toUpperCase()}`,
  });

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
