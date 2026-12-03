import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    // the address where the site runs while testing
    baseUrl: 'http://localhost:5173',
    // saves a video of every test run
    video: true,
    // saves a picture if a test fails
    screenshotOnRunFailure: true,
    // no extra support file is needed for these tests
    supportFile: false,
  },
});