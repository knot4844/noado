import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';

// 비공개 글(frontmatter `hidden: true`)은 사이트맵에서 뺀다 (2026-12-01 형 결정).
// 페이지 자체는 남고 noindex 가 붙는다. 목록은 docs/hidden-posts_20261201.md
const postsDir = path.resolve('src/content/posts');
const hiddenSlugs = new Set(
  fs.readdirSync(postsDir)
    .filter((f) => f.endsWith('.md'))
    .filter((f) => {
      const fm = fs.readFileSync(path.join(postsDir, f), 'utf-8').split(/^---$/m)[1] || '';
      return /^hidden:\s*true\s*$/m.test(fm);
    })
    .map((f) => f.replace(/\.md$/, ''))
);
const isHiddenPage = (page) => {
  const m = decodeURI(new URL(page).pathname).match(/^\/posts\/(.+?)\/?$/);
  return m ? hiddenSlugs.has(m[1]) : false;
};

export default defineConfig({
  site: 'https://blog.noado.kr', // Change this to your domain
  integrations: [sitemap({ filter: (page) => !isHiddenPage(page) })],
  markdown: {
    shikiConfig: {
      theme: 'one-dark-pro',
    },
  },
});
// Note: SITE_URL env can be set in deployment (e.g. Cloudflare / Vercel)
