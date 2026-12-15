import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config.js'

// Run through `npm test` (scripts/test.mjs) rather than `npx vitest` on
// Windows: the launcher fixes the drive-letter casing Vitest is sensitive to.
export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.js'],
      css: false,
      include: ['src/**/*.test.{js,jsx}'],
      testTimeout: 15000,
    },
  }),
)
