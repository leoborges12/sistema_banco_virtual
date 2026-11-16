import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// Configuração separada do vite.config.ts para não carregar os plugins do
// Cloudflare/vinext durante os testes unitários.
//
// Atenção (Windows): se o terminal estiver em "c:\..." (drive minúsculo), o
// Vitest falha com "failed to find the current suite". Use `npm test`, que
// corrige o caminho, ou abra o terminal em "C:\...".
const frontendDir = fileURLToPath(new URL('../', import.meta.url));

export default defineConfig({
  root: frontendDir,
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    setupFiles: ['tests/vitest.setup.tsx'],
    css: false,
  },
  resolve: {
    alias: {
      '@': frontendDir,
    },
  },
});
