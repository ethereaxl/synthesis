import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  testMatch: '**/*.spec.ts',
  use: { baseURL: 'http://localhost:4184' },
  webServer: {
    command: 'npm run build && npx vite preview --port 4184 --strictPort',
    url: 'http://localhost:4184',
    reuseExistingServer: false,
    timeout: 120000
  }
});