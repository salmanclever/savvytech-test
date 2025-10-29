// src/test/setup.ts
import '@testing-library/jest-dom';

// --- Mocks ---

// Mock HTMLDialogElement.prototype.showModal
// JSDOM doesn't implement showModal, so we mock it to avoid errors.
// We only need to test that our component logic (e.g., isOpen) works.
if (typeof HTMLDialogElement.prototype.showModal === 'undefined') {
  HTMLDialogElement.prototype.showModal = function() {
    this.setAttribute('open', '');
  };
}

if (typeof HTMLDialogElement.prototype.close === 'undefined') {
  HTMLDialogElement.prototype.close = function() {
    this.removeAttribute('open');
  };
}

// Mock localStorage
// Our useLocalStorage hook depends on this.
const localStorageMock = (() => {
  let store: { [key: string]: string } = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    clear: () => {
      store = {};
    },
    removeItem: (key: string) => {
      delete store[key];
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Mock window.confirm
Object.defineProperty(window, 'confirm', {
  value: vi.fn(() => true), // Default to 'true' (user clicked "OK")
});
