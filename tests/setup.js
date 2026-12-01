// jsdom does not implement a handful of browser APIs the app touches. Stub the
// ones that would otherwise throw so the component logic can be exercised.
import { vi, afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Testing Library only auto-registers this when vitest `globals` is on.
afterEach(cleanup);

class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
globalThis.IntersectionObserver = IntersectionObserverStub;

window.scrollTo = () => {};
window.Element.prototype.scrollIntoView = () => {};
window.open = vi.fn(() => null);

// The loading screen animates via requestAnimationFrame, outside React's act()
// scope by design. Hide only that specific warning; everything else is real.
const originalError = console.error;
console.error = (...args) => {
  if (typeof args[0] === 'string' && args[0].includes('not wrapped in act')) return;
  originalError(...args);
};
