import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Removes whatever a test put on the page, so tests don't affect each other
afterEach(() => {
  cleanup();
});