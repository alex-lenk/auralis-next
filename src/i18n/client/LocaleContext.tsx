'use client';

import { createContext, useContext } from 'react';
import type { Dict } from '../server';

const LocaleDictCtx = createContext<Dict | null>(null);

export function LocaleProvider({
  dict,
  children,
}: {
  dict: Dict;
  children: React.ReactNode;
}) {
  return <LocaleDictCtx.Provider value={dict}>{children}</LocaleDictCtx.Provider>;
}

export function useL(): Dict {
  const ctx = useContext(LocaleDictCtx);
  if (!ctx) throw new Error('LocaleProvider is missing in the tree');
  return ctx;
}
