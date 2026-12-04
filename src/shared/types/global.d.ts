declare global {
  interface Window {
    ym?: (...args: unknown[]) => void;
  }

  const ym: (...args: unknown[]) => void;
}

export {};
