'use client';
import { useEffect } from 'react';

/** On paper a page is black on white, whatever the theme, and what is folded is open. Both come back after printing. */
export function Print() {
  useEffect(() => {
    let dark = false;
    let opened: HTMLDetailsElement[] = [];
    const before = () => {
      dark = document.documentElement.classList.contains('dark');
      document.documentElement.classList.remove('dark');
      opened = [...document.querySelectorAll<HTMLDetailsElement>('details:not([open])')];
      for (const details of opened) details.open = true;
    };
    const after = () => {
      if (dark) document.documentElement.classList.add('dark');
      for (const details of opened) details.open = false;
    };
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, []);
  return null;
}
