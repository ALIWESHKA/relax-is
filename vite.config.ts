import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The site is a static one-pager. A relative base keeps the build portable:
// it works from a domain root, a subfolder, or a local static server.
export default defineConfig({
  plugins: [react()],
  base: './',
});
