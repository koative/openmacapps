import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { site, basePath } from './src/lib/site.ts';

export default defineConfig({
  site: new URL(site.url).origin,
  base: basePath,
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  integrations: [react()],
  // Bun's linked node_modules hide React's CommonJS entries from Vite's
  // dependency scan in dev; naming them gets them pre-bundled.
  vite: {
    optimizeDeps: {
      include: ['react-dom/client', 'react/jsx-runtime', 'glisse'],
    },
  },
});
