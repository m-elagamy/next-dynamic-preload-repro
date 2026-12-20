# next/dynamic Preload Flash Repro

Minimal Next.js App Router reproduction showing `next/dynamic` preloading behavior with and without `startTransition` when `loading` / `ssr: false` are configured.

## Versions

- **Next.js**: `16.5.3`
- **React**: `19.3.1`

## Reproduction Steps

1. `npm install`
2. `npm run build`
3. `npm run start`
4. Open DevTools (`Console` + `Network`).
5. **Preloaded test (no throttle):** hover each button until `preloaded: yes`, then click.
6. **No-preload test (no throttle):** refresh and click Case 3 immediately without hovering (or uncheck `Preload on hover/focus`).
7. **Slow network test (`Slow 3G`):** click immediately before preload finishes.

## Verified Results (Production, No Throttle)

| Preloaded | Case | `loading` | `ssr` | `startTransition` | Fallback committed? | Click → mounted |
| :---: | --- | :---: | :---: | :---: | :---: | --- |
| Yes | **Case 1** (`dynamic(loadPanel1)`) | `false` | `true` | `false` | No | ~5.0ms |
| Yes | **Case 2** (`dynamic(loadPanel2)`) | `false` | `true` | `true` | No | ~2.6ms |
| Yes | **Case 3** (`dynamic(loadPanel3, { loading })`) | `true` | `true` | `true` | No | ~3.8ms |
| Yes | **Case 4** (`dynamic(loadPanel4, { ssr: false, loading })`) | `true` | `false` | `true` | No | ~3.9ms |
| Yes | **Case 5** (`dynamic(loadPanel5, { loading })`) | `true` | `true` | `false` | Yes | ~318.4ms (~314ms after resolve) |
| Yes | **Case 6** (`dynamic(loadPanel6, { ssr: false, loading })`) | `true` | `false` | `false` | Yes | ~309.7ms (~307ms after resolve) |
| No (~21ms download) | **Case 3** (`dynamic(loadPanel3, { loading })`) | `true` | `true` | `true` | Yes (at +8.4ms) | ~327.8ms (~306ms after resolve) |

On `Slow 3G`, before preload completes, Cases 3–6 all show their fallback as expected while the chunk downloads.

## Takeaway

Both `preload` **and** `startTransition` are needed together when using `loading` or `ssr: false` — `preload` alone without `startTransition` or `startTransition` alone without `preload` still commits the fallback and triggers ~300ms Suspense reveal throttling.
