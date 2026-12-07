import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Built into /other/gm-sim/ and committed: the site is served straight from
// the repo by branch-based GitHub Pages, so base must match that folder.
export default defineConfig({
  plugins: [react()],

  base: '/other/gm-sim/',

  build: {
    outDir: '../../gm-sim',
    emptyOutDir: true,
  },
});
