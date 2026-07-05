import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' — GitHub Pages のプロジェクトページ (https://<user>.github.io/<repo>/) でも動く相対パス
export default defineConfig({
  plugins: [react()],
  base: './',
});
