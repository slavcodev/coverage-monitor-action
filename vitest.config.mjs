import {defineConfig} from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    clearMocks: true,
    coverage: {
      enabled: true,
      provider: 'istanbul',
      reportsDirectory: '.coverage',
      reporter: ['clover', 'json-summary', 'html'],
      include: ['**/src/**/*.ts'],
      exclude: ['**/node_modules/**', '**/tests/**', '**/*tests*', '**/*tests*/**'],
    },
    include: ['**/*.test.ts'],
  },
});
