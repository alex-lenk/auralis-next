import { useSyncExternalStore } from 'react';

const noopSubscribe = () => () => {};

export const useWindowWidth = () => {
  return useSyncExternalStore(
    (callback) => {
      window.addEventListener('resize', callback);
      return () => window.removeEventListener('resize', callback);
    },
    () => document.documentElement.clientWidth,
    () => 0 // SSR fallback
  );
};

/**
 * `true` только после гидратации. Нужен там, где разметка зависит от того,
 * что доступно исключительно в браузере (тема, localStorage и т.п.).
 */
export const useMounted = (): boolean =>
  useSyncExternalStore(noopSubscribe, () => true, () => false);
