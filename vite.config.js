import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative asset paths so the built site works from any folder or sub-path
  // (e.g. GitHub Pages, cPanel sub-directory, or opening dist/ on a static host).
  base: './',
});
