import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { execSync } from 'child_process';
import path from 'path';

const resolveConfig = {
  alias: {
    '@': path.resolve(__dirname, './src'),
  },
  extensions: ['.ts', '.tsx', '.js', '.jsx', '.json', '.mjs'],
  conditions: ['import', 'module', 'browser', 'default'],
};

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt'],
      manifest: {
        name: 'Alex Chen Portfolio',
        short_name: 'Alex Chen',
        description: 'Senior Software Engineer Portfolio - Building beautiful, performant web experiences',
        theme_color: '#000000',
        background_color: '#000000',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: '/favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable'
          }
        ]
      }
    }),
    {
      name: 'generate-sitemap',
      closeBundle: {
        order: 'post',
        handler: () => {
          try {
            execSync('node scripts/generate-sitemap.js', { stdio: 'inherit' });
          } catch (error) {
            console.error('Failed to generate sitemap:', error.message);
          }
        }
      }
    }
  ],
  resolve: resolveConfig,
  server: {
    open: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    globals: true,
    resolve: resolveConfig,
  },
});