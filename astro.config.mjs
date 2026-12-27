// @ts-check
import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://phuocbaohuynh.dev',
  base: '/',
  integrations: [mdx()],
  // Old addresses of renamed posts, so links people already shared keep working.
  redirects: {
    '/blog/the-python-gil-a-love-hate-story-and-its-wild-new': '/blog/pythons-gil-explained-at-a-vietnamese-beer-joint',
    '/blog/the-python-gil-a-love-hate-story-and-its-wild-new/vi': '/blog/pythons-gil-explained-at-a-vietnamese-beer-joint/vi',
  },
  markdown: { shikiConfig: { theme: 'github-light' } },
});
