import React, { createContext, useContext, useEffect, useState } from 'react';

export interface OctoContextValue {
  content: Record<string, any>;
  strings: Record<string, Record<string, any>>;
  locale: string;
  setLocale: (loc: string) => void;
  loading: boolean;
  t: (path: string, fallback?: string) => string;
}

const OctoContext = createContext<OctoContextValue>({
  content: {},
  strings: {},
  locale: 'EN',
  setLocale: () => {},
  loading: false,
  t: (_path, fallback = '') => fallback,
});

function getByPath(obj: any, path: string): any {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

export function getLocalized(val: any, locale: string, fallbackLocale = 'EN'): string {
  if (!val) return '';
  if (typeof val === 'string') return val;
  return val[locale] || val[fallbackLocale] || Object.values(val).find((v) => typeof v === 'string' && v) || '';
}

export const OctoProvider: React.FC<{
  apiBase?: string;
  defaultLocale?: string;
  fallbackContent?: Record<string, any>;
  fallbackStrings?: Record<string, Record<string, any>>;
  children: React.ReactNode;
}> = ({
  apiBase = '/api/site',
  defaultLocale = 'EN',
  fallbackContent = {},
  fallbackStrings = {},
  children,
}) => {
  const [locale, setLocale] = useState(defaultLocale);
  const [content, setContent] = useState<Record<string, any>>(fallbackContent);
  const [strings, setStrings] = useState<Record<string, Record<string, any>>>(fallbackStrings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch(`${apiBase}/content`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch(`${apiBase}/strings`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]).then(([cData, sData]) => {
      if (!active) return;
      if (cData && typeof cData === 'object') setContent((prev) => ({ ...prev, ...(cData.data || cData) }));
      if (sData && typeof sData === 'object') setStrings((prev) => ({ ...prev, ...(sData.data || sData) }));
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [apiBase]);

  const t = (path: string, fallback = ''): string => {
    const val = getByPath(strings[locale], path) ?? getByPath(strings[defaultLocale], path);
    return typeof val === 'string' && val.length > 0 ? val : fallback;
  };

  return (
    <OctoContext.Provider value={{ content, strings, locale, setLocale, loading, t }}>
      {children}
    </OctoContext.Provider>
  );
};

export const useOctoContent = () => useContext(OctoContext);
