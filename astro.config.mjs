// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://phuocbaohuynh.dev',
  base: '/',
  markdown: { shikiConfig: { theme: 'github-light' } },
});
