'use client';

import { useEffect } from 'react';

export default function Panel6() {
  useEffect(() => {
    console.log(`[Panel 6] mounted at ${performance.now().toFixed(2)}`);
  }, []);

  return (
    <div className="mt-3 rounded-md border border-zinc-300 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-900">
      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        Panel 6
      </h3>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        Loaded via{' '}
        <code>dynamic(loadPanel6, {'{ ssr: false, loading }'})</code> with{' '}
        <code>ssr: false</code>, a loading fallback, and NO{' '}
        <code>startTransition</code>.
      </p>
    </div>
  );
}
