import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = await getCollection('posts', ({ data }) => !data.hidden);
  return rss({
    title: '노아도 알짜정책 포털',
    description: '부모님 세대의 집·돈·안전·기록을 다룹니다. 복지 제도부터 사기 예방, 세금과 집 문제, 기록으로 남은 이야기까지 공식 자료와 원문을 확인해 정리합니다.',
    site: context.site || 'https://blog.noado.kr',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.date),
      description: post.data.description,
      link: `/posts/${post.slug}/`,
    })),
  });
}
