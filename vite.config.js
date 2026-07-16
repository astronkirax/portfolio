import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project site base path. Must equal '/<repo-name>/'.
// Repo is "portfolio" -> live at https://astronkirax.github.io/portfolio
export default defineConfig({
  base: '/portfolio/',
  plugins: [react()],
});
