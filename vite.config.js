import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project site base path. Must equal '/<repo-name>/'.
// Repo is "Profile" -> live at https://astronkirax.github.io/Profile
export default defineConfig({
  base: '/Profile/',
  plugins: [react()],
});
