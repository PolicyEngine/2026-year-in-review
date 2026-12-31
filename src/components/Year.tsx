'use client';

import { useEffect, useRef } from 'react';
import { start } from '../app/year';

/** The page's text, which the server renders, and the script that runs its state picker. */
export function Year({ html, data }: { html: string; data: object }) {
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    start(data);
  }, [data]);
  return <div className="page" dangerouslySetInnerHTML={{ __html: html }} />;
}
