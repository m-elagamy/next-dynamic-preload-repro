'use client';

import dynamic from 'next/dynamic';
import { startTransition, useEffect, useState, useTransition } from 'react';

type CaseId = 1 | 2 | 3 | 4 | 5 | 6;

const loadPanel1 = () => {
  console.log(`[Case 1] preload started at ${performance.now().toFixed(2)}`);
  return import('@/components/panel-1').then((mod) => {
    console.log(`[Case 1] preload resolved at ${performance.now().toFixed(2)}`);
    return mod;
  });
};

const loadPanel2 = () => {
  console.log(`[Case 2] preload started at ${performance.now().toFixed(2)}`);
  return import('@/components/panel-2').then((mod) => {
    console.log(`[Case 2] preload resolved at ${performance.now().toFixed(2)}`);
    return mod;
  });
};

const loadPanel3 = () => {
  console.log(`[Case 3] preload started at ${performance.now().toFixed(2)}`);
  return import('@/components/panel-3').then((mod) => {
    console.log(`[Case 3] preload resolved at ${performance.now().toFixed(2)}`);
    return mod;
  });
};

const loadPanel4 = () => {
  console.log(`[Case 4] preload started at ${performance.now().toFixed(2)}`);
  return import('@/components/panel-4').then((mod) => {
    console.log(`[Case 4] preload resolved at ${performance.now().toFixed(2)}`);
    return mod;
  });
};

const loadPanel5 = () => {
  console.log(`[Case 5] preload started at ${performance.now().toFixed(2)}`);
  return import('@/components/panel-5').then((mod) => {
    console.log(`[Case 5] preload resolved at ${performance.now().toFixed(2)}`);
    return mod;
  });
};

const loadPanel6 = () => {
  console.log(`[Case 6] preload started at ${performance.now().toFixed(2)}`);
  return import('@/components/panel-6').then((mod) => {
    console.log(`[Case 6] preload resolved at ${performance.now().toFixed(2)}`);
    return mod;
  });
};

const LoadingCase3 = () => {
  console.log(
    `[Case 3] LOADING FALLBACK render at ${performance.now().toFixed(2)}`
  );
  useEffect(() => {
    console.log(
      `[Case 3] LOADING FALLBACK COMMITTED (mounted) at ${performance.now().toFixed(2)}`
    );
  }, []);
  return (
    <div className="mt-3 inline-flex items-center rounded-md border border-amber-300 bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-800 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-200">
      Loading Case 3...
    </div>
  );
};

const LoadingCase4 = () => {
  console.log(
    `[Case 4] LOADING FALLBACK render at ${performance.now().toFixed(2)}`
  );
  useEffect(() => {
    console.log(
      `[Case 4] LOADING FALLBACK COMMITTED (mounted) at ${performance.now().toFixed(2)}`
    );
  }, []);
  return (
    <div className="mt-3 inline-flex items-center rounded-md border border-amber-300 bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-800 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-200">
      Loading Case 4...
    </div>
  );
};

const LoadingCase5 = () => {
  console.log(
    `[Case 5] LOADING FALLBACK render at ${performance.now().toFixed(2)}`
  );
  useEffect(() => {
    console.log(
      `[Case 5] LOADING FALLBACK COMMITTED (mounted) at ${performance.now().toFixed(2)}`
    );
  }, []);
  return (
    <div className="mt-3 inline-flex items-center rounded-md border border-amber-300 bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-800 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-200">
      Loading Case 5...
    </div>
  );
};

const LoadingCase6 = () => {
  console.log(
    `[Case 6] LOADING FALLBACK render at ${performance.now().toFixed(2)}`
  );
  useEffect(() => {
    console.log(
      `[Case 6] LOADING FALLBACK COMMITTED (mounted) at ${performance.now().toFixed(2)}`
    );
  }, []);
  return (
    <div className="mt-3 inline-flex items-center rounded-md border border-amber-300 bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-800 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-200">
      Loading Case 6...
    </div>
  );
};

const DynamicPanel1 = dynamic(loadPanel1);
const DynamicPanel2 = dynamic(loadPanel2);
const DynamicPanel3 = dynamic(loadPanel3, { loading: LoadingCase3 });
const DynamicPanel4 = dynamic(loadPanel4, {
  ssr: false,
  loading: LoadingCase4,
});
const DynamicPanel5 = dynamic(loadPanel5, { loading: LoadingCase5 });
const DynamicPanel6 = dynamic(loadPanel6, {
  ssr: false,
  loading: LoadingCase6,
});

const INITIAL_FLAGS: Record<CaseId, boolean> = {
  1: false,
  2: false,
  3: false,
  4: false,
  5: false,
  6: false,
};

type CaseConfig = {
  id: CaseId;
  title: string;
  optionsLabel: string;
  useTransitionApi: boolean;
  loader: () => Promise<unknown>;
  Panel: React.ComponentType;
};

const CASES: CaseConfig[] = [
  {
    id: 1,
    title: 'dynamic(loadPanel1)',
    optionsLabel: 'loading: false | ssr: true | startTransition: false',
    useTransitionApi: false,
    loader: loadPanel1,
    Panel: DynamicPanel1,
  },
  {
    id: 2,
    title: 'dynamic(loadPanel2)',
    optionsLabel: 'loading: false | ssr: true | startTransition: true',
    useTransitionApi: true,
    loader: loadPanel2,
    Panel: DynamicPanel2,
  },
  {
    id: 3,
    title: 'dynamic(loadPanel3, { loading })',
    optionsLabel: 'loading: true | ssr: true | startTransition: true',
    useTransitionApi: true,
    loader: loadPanel3,
    Panel: DynamicPanel3,
  },
  {
    id: 4,
    title: 'dynamic(loadPanel4, { ssr: false, loading })',
    optionsLabel: 'loading: true | ssr: false | startTransition: true',
    useTransitionApi: true,
    loader: loadPanel4,
    Panel: DynamicPanel4,
  },
  {
    id: 5,
    title: 'dynamic(loadPanel5, { loading })',
    optionsLabel: 'loading: true | ssr: true | startTransition: false',
    useTransitionApi: false,
    loader: loadPanel5,
    Panel: DynamicPanel5,
  },
  {
    id: 6,
    title: 'dynamic(loadPanel6, { ssr: false, loading })',
    optionsLabel: 'loading: true | ssr: false | startTransition: false',
    useTransitionApi: false,
    loader: loadPanel6,
    Panel: DynamicPanel6,
  },
];

export default function Home() {
  const [open, setOpen] = useState<Record<CaseId, boolean>>(INITIAL_FLAGS);
  const [preloaded, setPreloaded] =
    useState<Record<CaseId, boolean>>(INITIAL_FLAGS);
  const [enablePreload, setEnablePreload] = useState(true);
  const [isCase2Pending, startCase2Transition] = useTransition();

  const triggerPreload = (caseId: CaseId, loader: () => Promise<unknown>) => {
    if (!enablePreload) return;
    loader().then(() => {
      setPreloaded((prev) =>
        prev[caseId] ? prev : { ...prev, [caseId]: true }
      );
    });
  };

  const handleClick = (caseId: CaseId, useTransitionApi: boolean) => {
    console.log(`[Case ${caseId}] CLICKED at ${performance.now().toFixed(2)}`);

    if (caseId === 2) {
      startCase2Transition(() => {
        setOpen((prev) => ({ ...prev, 2: true }));
      });
      return;
    }

    if (useTransitionApi) {
      startTransition(() => {
        setOpen((prev) => ({ ...prev, [caseId]: true }));
      });
    } else {
      setOpen((prev) => ({ ...prev, [caseId]: true }));
    }
  };

  const handleReset = () => {
    setOpen(INITIAL_FLAGS);
    setPreloaded(INITIAL_FLAGS);
    console.log(
      `[Reset] panels unmounted and state cleared at ${performance.now().toFixed(2)}`
    );
  };

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 px-6 py-10 font-sans">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-200 pb-4 dark:border-zinc-800">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            next/dynamic Preload Flash Repro
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Hover or focus a button until <code>preloaded: yes</code>, then
            click and compare the Console timestamps.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={enablePreload}
              onChange={(e) => setEnablePreload(e.target.checked)}
              className="h-4 w-4 accent-zinc-900 dark:accent-zinc-100"
            />
            Preload on hover/focus
          </label>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            Reset
          </button>
        </div>
      </header>

      {CASES.map(({ id, title, optionsLabel, useTransitionApi, loader, Panel }) => (
        <section
          key={id}
          className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
        >
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Case {id}: <code>{title}</code>
          </h2>

          <div className="mt-3 flex items-center gap-3">
            <button
              type="button"
              onMouseEnter={() => triggerPreload(id, loader)}
              onFocus={() => triggerPreload(id, loader)}
              onClick={() => handleClick(id, useTransitionApi)}
              className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              {id === 2 && isCase2Pending ? 'Opening...' : `Open Panel ${id}`}
            </button>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                preloaded[id]
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                  : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
              }`}
            >
              preloaded: {preloaded[id] ? 'yes' : 'no'}
            </span>
          </div>

          <p className="mt-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {optionsLabel}
          </p>

          {open[id] && <Panel />}
        </section>
      ))}
    </main>
  );
}
