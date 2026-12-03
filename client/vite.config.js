import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    // jsdom pretends to be a browser so React components can be tested
    environment: 'jsdom',
    // lets tests use describe/it/expect without importing them
    globals: true,
    // runs once before the tests (created in the next step)
    setupFiles: './src/setupTests.js',
    // Cypress tests are run by Cypress, not by Vitest
    exclude: ['**/node_modules/**', 'dist/**', 'cypress/**'],
  },
})