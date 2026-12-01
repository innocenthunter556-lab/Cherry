import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Dev/preview server settings so the app can be opened through a proxied
  // preview host as well as localhost. No effect on `vite build`.
  server: { host: true, allowedHosts: true },
  preview: { host: true, allowedHosts: true },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.js'],
    // Tailwind is irrelevant to the component logic under test.
    css: false,
  },
});
