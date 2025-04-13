import type { Config } from 'tailwindcss'

export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
    'node_modules/wf-components/src/**/*.astro',
    'dist/**/*.html',
  ],
} satisfies Config