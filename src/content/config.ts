import { defineCollection, z } from 'astro:content';

const postsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    updated: z.string().optional(),
    category: z.string(),
    image: z.string().optional(),
    keywords: z.array(z.string()).optional(),
    hideCalculator: z.boolean().optional(),
    // 비공개: 페이지는 남기되 noindex + 목록·사이트맵·RSS·관련 글에서 뺀다 (2026-12-01 형 결정)
    hidden: z.boolean().optional(),
  }),
});

export const collections = {
  'posts': postsCollection,
};
