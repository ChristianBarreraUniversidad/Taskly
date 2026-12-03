import "@testing-library/jest-dom/vitest";

const getJsdomLocalStorage = () => globalThis.jsdom.window.localStorage;

Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  get: getJsdomLocalStorage,
});

if (window !== globalThis) {
  Object.defineProperty(window, "localStorage", {
    configurable: true,
    get: getJsdomLocalStorage,
  });
}

Object.defineProperty(window, "scrollTo", {
  writable: true,
  value: () => {},
});

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});
