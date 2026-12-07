import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Built into /other/champions-speed-calc/ and committed: the site is served straight from
// the repo by branch-based GitHub Pages, so base must match that folder.
export default defineConfig({
  plugins: [react()],
  base: '/other/champions-speed-calc/',
  build: {
    outDir: '../../champions-speed-calc',
    emptyOutDir: true,
  },
});
