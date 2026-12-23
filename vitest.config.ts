import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.ts'],
    // Some tests live through minutes of simulated time. Shared CI machines need longer than the default 5 s.
    testTimeout: 60_000,
  },
});
