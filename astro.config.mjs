// @ts-check
import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://phuocbaohuynh.dev',
  base: '/',
  integrations: [mdx()],
  markdown: { shikiConfig: { theme: 'github-light' } },
});
