# Dinou Documentation Upgrade & Alignment Plan (`dinou-docs`)

This document tracks every required fix, API addition, and high-value enhancement needed to bring `dinou-docs` into full parity with the work completed across **Series Y (Phases 2–8)**, **Performance Optimizations (`OPT-1`–`OPT-8`)**, and **Series Z (Phase 1)** of Dinou (`10.0.3` → `10.0.7`).

Source references reviewed in `mds/`:
- `y-changelog-cube-phase2.md` through `y-changelog-cube-phase8.md`
- `y-optimizations.md` & `y-optimizations-changelog.md`
- `z-phase1-tests.md` & `z-changelog-phase1.md`

---

## Priority 1 — Urgent Corrections (Outdated or Contradicted Statements)

These items currently state behavior that has changed or been hardened in recent releases and must be corrected first.

### 1.1 Server Function CSRF, `X-Forwarded-Host`, Body Caps & No-JS Forms
- **Target file:** `src/docs/server-functions/page.tsx` (around lines 630–632, Security section)
- **Current claim:** States that Server Functions validate `Origin` against `Host` / `X-Forwarded-Host` in production and always require `x-server-function-call: "1"`.
- **Required update (`#Z2`, `#Z3`):**
  - Clarify that **`X-Forwarded-Host` is NOT trusted by default** (to prevent header spoofing). It is honored only when `security.trustProxy: true` in `dinou.config.ts` or `DINOU_TRUST_PROXY=true` is explicitly enabled.
  - Document exact case-insensitive host equality validation against `new URL(origin).host`, optional `security.allowedOrigins` allowlist, and **`Sec-Fetch-Site: cross-site` blocking** in production.
  - Document streaming request body size limits returning **`413 Payload Too Large`** (`1 MB` default for JSON RPC, `10 MB` default for `multipart/form-data`, configurable via `security.maxServerFunctionBodyBytes` or `DINOU_MAX_SERVER_FUNCTION_BODY_BYTES`).
  - Clarify that **native No-JS `<form action={serverAction}>` submissions** do not send `x-server-function-call: "1"`; instead they are protected by strict `Origin`/`Referer`/`Sec-Fetch-Site` CSRF checks, action-ID manifest allowlisting, 413 body caps, and respond with `303 See Other` (Post/Redirect/Get).

### 1.2 Production Error Sanitization in Server Functions
- **Target files:**
  - `src/docs/pattern/page.tsx` (around line 645, Security Tip)
  - `src/docs/server-functions/page.tsx` (Error Handling / Security sections)
- **Current claim (`pattern/page.tsx`):** States that throwing `new Error("...")` inside a Server Function responds with HTTP `500` and forwards `error.message` to the client.
- **Required update (`#Z2`):**
  - Clarify that in `NODE_ENV=production`, Dinou **automatically redacts** uncaught Server Function errors to `{ error: "Internal Server Error" }` so stack traces, database errors, and internal details never leak.
  - Document the two explicit opt-in mechanisms for user-facing errors in production:
    1. Attaching `err.expose = true` (forwards `err.message`).
    2. Attaching a non-empty `err.digest` string (forwards `err.message` and `err.digest` consistently to the client).

### 1.3 Ambient Types Location for Custom `assetExtensions` (`.dinou/types/assets.d.ts`)
- **Target files:**
  - `src/docs/plugins/page.tsx` (line 312)
  - `src/docs/assets/page.tsx` (lines 122, 464)
  - `src/docs/type-safe-routing/page.tsx` (lines 1473, 1555)
  - `src/docs/getting-started/page.tsx` (line 365)
  - `src/docs/api-reference/server-context-config/define-config.tsx` (line 101)
- **Current claim:** States that ambient `declare module "*.glb"` declarations for custom `assetExtensions` are emitted inside `.dinou/types/routes.d.ts`.
- **Required update (`#Z4`):**
  - Update all references to state that custom `assetExtensions` ambient declarations are emitted into a dedicated ambient script **`.dinou/types/assets.d.ts`** (referenced via `/// <reference path="./assets.d.ts" />` from `.dinou/types/routes.d.ts`, and automatically pruned when no custom extensions are configured) to ensure zero `TS2307` errors under `tsc --noEmit --strict`.

### 1.4 Static Route `params` Type (`Record<never, never>`)
- **Target file:** `src/docs/type-safe-routing/page.tsx` (line 619, Parameter Mapping Reference Table)
- **Current claim:** Shows `Record<string, never>` for static routes.
- **Required update (`#Z4`):**
  - Update to **`Record<never, never>`**, noting that accessing any nonexistent property on static route `params` (e.g. `params.foo`) fails cleanly at compile time with `TS2339` under strict TypeScript.

### 1.5 Catch-All & Optional Segment Backtracking Clarification
- **Target file:** `src/docs/routing/page.tsx` (line 290)
- **Current claim:** States that catch-all segments (`[...slug]`) must *always* be the terminal (last) segment of a path definition.
- **Required update (Phase 5 `#75`):**
  - Clarify that while catch-all segments are typically terminal, Dinou's route matcher supports backtracking over `[[param]]`, `[...param]`, and `[[...param]]` segments when more specific descendant routes exist beneath them (e.g. `ca/[...section]/view/page.tsx`, `opt/[[locale]]/about/page.tsx`, `oca/[[...seg]]/doc/page.tsx`).

---

## Priority 2 — Essential New APIs, Configuration & Behavior Upgrades

### 2.1 New `security` Configuration (`DinouSecurityConfig`)
- **Target files:**
  - `src/docs/plugins/page.tsx`:
    - Add `security` to the top `defineConfig()` showcase (Section 2).
    - Update Section 3 overview from 8 to 9 top-level controls and add a dedicated **`3.8 Security & HTTP Hardening (security)`** subsection documenting:
      - `trustProxy?: boolean` (default `false`; also controllable via `DINOU_TRUST_PROXY=true`)
      - `allowedOrigins?: string[]` (explicit allowlist of origins/hosts permitted to call Server Functions)
      - `maxServerFunctionBodyBytes?: number` (overrides `1 MB` JSON / `10 MB` multipart default; also controllable via `DINOU_MAX_SERVER_FUNCTION_BODY_BYTES`)
    - Mention `configureServer` `Set-Cookie` merging with Dinou responses (`#Z5`) in the Node/Bun `configureServer` section.
  - `src/docs/api-reference/server-context-config/define-config.tsx`:
    - Add a `security` row (`DinouSecurityConfig`) to the Configuration Schema Reference table and include a `security` block in the production config example.
  - `src/docs/cheatsheet/page.tsx` (lines 243, 1093), `src/docs/page.tsx` (line 390), `src/docs/getting-started/page.tsx` (line 284), `src/docs/eject/page.tsx` (line 303):
    - Include `security` wherever top-level `DinouConfig` options are listed.
  - `src/docs/deployment/page.tsx` (around line 846, Production Checklist — *"HTTPS & Reverse Proxy Headers"*):
    - Add an explicit callout advising developers running behind Nginx, Caddy, Traefik, AWS ALB, Railway, or Cloudflare to configure `security: { trustProxy: true }` (or `DINOU_TRUST_PROXY=true`) so Server Function CSRF validation trusts `X-Forwarded-Host`.

### 2.2 New Built-In Environment Variables & Hardened Path/Symlink Security
- **Target files:**
  - `src/docs/env-vars/page.tsx` (around lines 341–354 & 524):
    - Add **Security Environment Variables** (`#Z2`):
      - `DINOU_TRUST_PROXY` (`"true"` to trust `X-Forwarded-Host` behind a reverse proxy)
      - `DINOU_MAX_SERVER_FUNCTION_BODY_BYTES` (overrides default 1 MB JSON / 10 MB multipart Server Function body limit)
    - Add an optional **Server Memory-Bounds & LRU Tuning Variables** subsection/table (`#Z1`):
      - `DINOU_MAX_SLOT_REGISTRY_ENTRIES` (default `1000`)
      - `DINOU_MAX_RECENT_FRESH_SLOTS` (default `256`)
      - `DINOU_MAX_SLOT_GENERATIONS` (default `2000`)
      - `DINOU_MAX_IS_DYNAMIC_ENTRIES` (default `1000`)
      - `DINOU_MAX_CSS_MODULE_CACHE_ENTRIES` (default `1000`)
    - Expand the Anti-Leak Security & Bot Shield section to mention **double-encoded path traversal blocking** (`%252e%252e`, `%255c`, `%2500`, double-encoded dotfiles) and **`fs.realpathSync()` symlink-escape containment** (`#Z2`).
  - `src/docs/public/page.tsx` (lines 319–324):
    - Mention double-encoded traversal blocking and `fs.realpathSync()` symlink containment preventing files outside `public/` from ever being served through symlinks.

### 2.3 Advanced React 19 Server Functions, Progressive Enhancement & Client Cache Sync
- **Target files:**
  - `src/docs/server-functions/page.tsx`:
    - **Isomorphic Rich-Type Argument Codec & Binary-Safe Returns (`#Z3`):** Document that client → server arguments (JSON RPC, `multipart/form-data` extra args, and `useActionState` `prevState`) preserve `Date`, `Map`, `Set`, `BigInt`, `Uint8Array` (and all TypedArrays, `ArrayBuffer`, `DataView`), `RegExp`, `URL`, `undefined`, `-0`, `NaN`, `Infinity`, and `-Infinity`; and return values containing binary buffers (`Uint8Array` / `ArrayBuffer`) round-trip without UTF-8 corruption.
    - **True No-JS Progressive Enhancement (`#Z3`):** Document that `<form action={serverAction}>` (including `.bind()` bound actions and `useActionState`) works natively with JavaScript disabled via standard `POST` (`$ACTION_ID_` / `$ACTION_REF_`), returning `303 See Other` PRG while preserving `Set-Cookie` headers.
    - **Immutable Caller `FormData` & Multi-File Binary Uploads (`#Z3`):** Note that Dinou clones caller-owned `FormData` before attaching internal metadata (never polluting it with `__dinou_*` keys) and preserves UTF-8 filenames and raw binary bytes across multi-file uploads.
    - **Production Error Redaction (`err.expose` / `err.digest`) (`#Z2`):** Add concrete example showing how to surface controlled validation errors in production while letting unexpected errors redact automatically.
    - **Automatic Client Router Cache Invalidation (`#87`):** Document that calling `revalidatePage()`, `revalidateLayout()`, `revalidatePath()`, or `revalidateTag()` inside a Server Function automatically emits `X-Dinou-Revalidated` (or streaming `D:{"type":"revalidate"}`) hints to purge matching browser `pageCache`/`layoutCache` entries (including prefetched ones) — and calling `redirect()` from a Server Function automatically navigates with `{ fresh: true }`.
    - **`res.clearCookie()` Default `Path=/` (`#Z3`):** Note that `clearCookie(name)` now defaults to `path: "/"` when omitted.
  - `src/docs/request-context/page.tsx` & `src/docs/api-reference/server-context-config/get-context.tsx`:
    - Note `res.clearCookie()` defaults to `path: "/"` (`#Z3`).
    - Note `res.redirect()` open-redirect hardening (`#Z2`) and support inside PPR dynamic holes (`#55`).
  - `src/docs/api-reference/hooks-navigation/redirect.tsx`:
    - Expand Built-in Open-Redirect Protection (`#Z2`) to mention blocking `///`, `/\`, `\/`, `vbscript:`, and CRLF control characters across `redirect()`, `res.redirect()`, and `<ClientRedirect>`.
    - Update Mode 3 (Server Functions) to note automatic `{ fresh: true }` SPA transition and `303 See Other` PRG behavior for No-JS `<form action>` submissions.
  - `src/docs/navigation/page.tsx` & `src/docs/api-reference/hooks-navigation/use-router.tsx`:
    - Document automatic client router cache invalidation triggered by Server Functions (`X-Dinou-Revalidated`, `#87`).
    - Document that forward navigations (`<Link>`, `router.push`) to PPR routes automatically bypass stale `pageCache` promises so dynamic PPR holes re-evaluate fresh on `A → B → A` re-visits (`#87`).

### 2.4 Error Boundaries (`error.tsx`): `reset()`, `error.digest`, Redaction & Ancestor Layout Preservation
- **Target files:**
  - `src/docs/routing/page.tsx` (lines 746–838)
  - `src/docs/type-safe-routing/page.tsx` (lines 529, 770–828)
  - `src/docs/api-reference/type-safe-routing/error-props.tsx`
  - `src/docs/cheatsheet/page.tsx` (line 187)
- **Required updates (`#66`, `#77`, `#90`, `#Z2`):**
  - Document the **`reset()`** callback prop automatically injected into `"use client"` `error.tsx` boundaries via `DinouErrorResetWrapper`, which evicts failed `pageCache`/`layoutCache` entries and retries rendering cleanly.
  - Document **`error.digest`** (propagated consistently across SSR, RSC, and client hydration via `window.__DINOU_ERROR_DIGEST__` with zero `#418` mismatch) and production redaction of untrusted `error.message` values.
  - Note that both `error.tsx` (500) and `not_found.tsx` (404, including `validateParams() === false` and `allowISG === false`) **preserve cached static/PPR ancestor layouts** without re-executing healthy ancestor layouts.
  - Mention that `<DinouCacheSlot>` works inside `error.tsx` boundaries as well (including cold-server discovery).

### 2.5 Per-Parameter `revalidate(params)` & Mid-ISR / Multi-Level Revalidation Guarantees
- **Target files:**
  - `src/docs/page-functions/page.tsx` (lines 272, 2211)
  - `src/docs/rendering/page.tsx` (line 404)
  - `src/docs/api-reference/contracts/revalidate.tsx` (lines 73–80, 221–237)
  - `src/docs/revalidation/page.tsx`
  - `src/docs/api-reference/server-cache/revalidate-tag.tsx`
- **Required updates (`#37`, `#53`, `#79`, `#80`, `#83`, `#85`, `#87`, `OPT-8`):**
  - **Per-param `revalidate(params)` (`#83`):** Document that when exported as a function, `revalidate` receives route `params` (`(params) => number | false | Promise<number | false>`), enabling per-entity TTLs or per-entity dynamic SSR (`0`). Note that 0-arg functions evaluate eagerly before `getStaticPaths`, while parameterized functions evaluate per concrete path/request.
  - **Mid-ISR Non-200 Outcome Transitions (`#85`):** Document in `revalidation/page.tsx` that when a cached static/PPR route transitions during ISR to `404`/`410`, `redirect()`, or `validateParams() === false`, Dinou atomically transitions it to live/tombstoned status (preserving `_old` snapshots for in-flight hydration and writing distributed tombstones so sibling pods/Edge isolates never resurrect stale `200` artifacts) — and automatically recovers back to cached static/PPR if it later returns `200`.
  - **Multi-Level Layout Revalidation (`recomposeOnly`, Phase 2 `#37`):** Document that `revalidateLayout(L1)` recomposes nested static sub-layouts (`L2`, `L3`) from cached per-level fragments without re-executing `L2`/`L3` or resetting their independent ISR TTLs.
  - **`revalidateTag()` Resilience & Performance (`#53`, `#80`, `OPT-8`):** Document last-known-good rollback if slot regeneration throws during `revalidateTag()`, `O(1)` inverted tag indexes on `FileSystemStorage`/`MemoryStorage`, zero-`kv.get` `kv.list()` metadata discovery on `CloudflareKVStorage`, and full support for route groups `(group)` and 0-segment `[[...slug]]` co-located layouts (`#79`).
  - **Automatic Server-to-Client Cache Sync (`#87`):** Reflect `X-Dinou-Revalidated` automatic client invalidation in the Client Refresh section and Strategy Matrix of `revalidation/page.tsx` and in `revalidate-tag.tsx`.

---

## Priority 3 — High-Value Architecture & Feature Enhancements

### 3.1 Request-Scoped `React.cache()` & `<DinouCacheSlot>` Isolation (`#90`)
- **Target files:**
  - `src/docs/data-fetching/page.tsx` (add a dedicated section or callout on Request Memoization with `React.cache()`)
  - `src/docs/server-client-components/page.tsx` (Server Component deduplication pattern)
  - `src/docs/3d-segmentation/page.tsx` (interaction between `React.cache()`, Dynamic Layouts, PPR holes, and `<DinouCacheSlot>`)
- **What to document:**
  - Dinou installs a request-scoped `AsyncLocalStorage` cache dispatcher so **`React.cache()`** deduplicates repeated database/API calls cleanly across Dynamic Layouts, Pages, and sibling PPR `<Suspense>` holes within a single request.
  - Guarantees **zero cross-tenant leakage** between concurrent requests AND **automatic cache isolation** inside cached `<DinouCacheSlot>` renders so request-private memoized data can never bleed into shared cached slot fragments.

### 3.2 Advanced PPR Dynamic Hole & 3D Segmentation Capabilities
- **Target files:**
  - `src/docs/3d-segmentation/page.tsx`
  - `src/docs/server-client-components/page.tsx` (metadata hoisting note)
- **What to document (`#52`, `#55`, `#66`, `#70`, `#74`, `#76`, `#86`, `#87`, `#90`):**
  - **React 19 Document Metadata Hoisting inside PPR Holes (`#86`):** `<title>`, `<meta>`, `<link>`, and `<style data-precedence>` rendered inside streamed PPR `<Suspense>` holes hoist cleanly into `document.head` with zero `#418` hydration mismatch.
  - **Safe HTTP & React Primitives inside PPR Holes (`#55`, `#66`, `#76`):**
    - `redirect()` and `getContext().res.redirect()` work inside PPR dynamic holes even after the static shell has flushed.
    - Non-HttpOnly `res.cookie()` / `res.clearCookie()` and `res.status(404)` operate safely inside PPR holes without poisoning the cached static shell.
    - Individual PPR hole failures are isolated via `PprDynamicHoleBoundary` without breaking the static shell or healthy sibling holes.
    - Full Server/Client `React.useId()` TreeId parity inside PPR holes.
  - **Asymmetric Multi-Level Chains (Phases 2–3):** Explicitly highlight mixed chains such as `S → D → S`, `S → S → D`, and `L1 PPR → L2 Dynamic → Page PPR` (including implicit bailout layouts and parallel `@slots`), where cached static/PPR ancestors and child pages are preserved without cascading re-renders.
  - **Shared `<DinouCacheSlot>` Cross-Route Propagation & Multi-Tenant `revalidate={0}` Slots (`#52`, `#70`, `#90`):**
    - Refreshing a shared `<DinouCacheSlot>` on Route A propagates immediately on first hit to Route B without re-executing Route B.
    - Multiple mounted instances of the same slot `id` deduplicate into a single network request and update together.
    - Slots with `revalidate={0}` bypass stampede coalescing for strict per-request multi-tenant isolation while preserving custom `plugin.onRequest` context properties (`context.user`, `context.tenant`, etc.).
    - `refreshSlot()` behaves as a graceful no-op in static exports (`dinou export-static`, `#74`).

### 3.3 RFC 9110 `HEAD` Semantics & Unicode / Percent-Encoded Routes & Slots (`#88`, `#89`)
- **Target files:**
  - `src/docs/rendering/page.tsx` and/or `src/docs/deployment/page.tsx`
  - `src/docs/routing/page.tsx`
- **What to document:**
  - **RFC 9110 `HEAD` Support (`#89`):** Static, Pure PPR, Asymmetric 3D PPR, Dynamic, Tombstoned, RSC, and plugin routes all respond to `HEAD` with 0-byte bodies and exact headers/status codes — without triggering cold ISG writes, background SWR refreshes, or executing Pure PPR dynamic holes (ideal for health checks, uptime monitors, and link crawlers).
  - **Unicode, Spaces & Percent-Encoding (`#88`):** Full canonical support for Unicode characters, spaces, and percent-encoded segments in dynamic route params, `<DinouCacheSlot id="...">`, `revalidate*()` APIs, and non-Latin-1 HTTP headers across SSG/ISG, RSC, and client navigation.

### 3.4 Deterministic Memory Bounds (LRU/TTL), Distributed Edge Storage Hardening & `configureServer` Parity
- **Target files:**
  - `src/docs/deployment/page.tsx`
  - `src/docs/navigation/page.tsx`
  - `src/docs/plugins/page.tsx`
- **What to document (`#Z1`, `#Z5`, `#63`, `#68`, `#84`, `OPT-1`–`OPT-8`):**
  - **Bounded Memory in Production Containers & Long-Lived SPA Tabs (`#Z1`):**
    - Server caches (`slotRegistry`, `recentFreshSlotRenders`, `slotGenerations`, `isDynamic` cache, route-match LRU, CSS module cache) enforce bounded LRU/TTL eviction caps, and scanner-bot `404` bursts incur zero cache allocations.
    - Client router caches enforce bounded LRU eviction (`pageCache` 50, `layoutCache` 50, `scrollCache` 100, unmounted `knownClientSlots` 50) so long-running SPA sessions never leak memory.
  - **Distributed Edge Storage Hardening (`#63`, `#68`, `#84`, `OPT-8`):**
    - `CloudflareKVStorage`: cross-isolate distributed tombstones, cross-isolate tag invalidations, zero-`kv.get` metadata tag discovery via `kv.list()`, and automatic `>1024 B` KV metadata overflow handling.
    - `DenoKVStorage`: cross-isolate distributed tombstones, tag invalidations, and atomic multi-chunk cleanup.
  - **`configureServer` Middleware Parity (`#Z5`):**
    - Express/Connect middlewares registered via `configureServer` merge their `Set-Cookie` headers cleanly with Dinou's own response cookies (and abort/error cleanup is hardened across Node & Netlify v2).

---

## Master File-by-File Execution Checklist

Organize implementation into four focused waves so each batch of edits is cohesive and easy to verify:

### Wave 1 — Config, Security & Environment Variables
- [x] `src/docs/plugins/page.tsx` — Add `3.8 Security (security)`, update `DinouConfig` example & count, fix `.dinou/types/assets.d.ts`, note `configureServer` `Set-Cookie` merge.
- [x] `src/docs/api-reference/server-context-config/define-config.tsx` — Add `security` schema row & example, fix `.dinou/types/assets.d.ts`.
- [x] `src/docs/env-vars/page.tsx` — Add `DINOU_TRUST_PROXY`, `DINOU_MAX_SERVER_FUNCTION_BODY_BYTES`, `DINOU_MAX_*` memory-bound env vars, double-encoded traversal & symlink security.
- [x] `src/docs/public/page.tsx` — Update static file security callout with double-encoded traversal & `fs.realpathSync()` symlink containment.
- [x] `src/docs/deployment/page.tsx` — Add `security.trustProxy` / `DINOU_TRUST_PROXY` to Reverse Proxy checklist; document RFC 9110 `HEAD`, bounded server LRU memory / 404 bot protection, and Cloudflare KV / Deno KV distributed hardening.

### Wave 2 — Server Functions, Routing, Error Boundaries & Request Context
- [x] `src/docs/server-functions/page.tsx` — Fix CSRF / `X-Forwarded-Host` / `x-server-function-call`, add 413 body caps, No-JS progressive enhancement (`303 See Other` PRG), isomorphic rich-type codec & binary-safe returns, immutable `FormData` & UTF-8 multi-file uploads, production error redaction (`err.expose`/`err.digest`), automatic client cache invalidation (`X-Dinou-Revalidated`), and `res.clearCookie()` default `Path=/`.
- [x] `src/docs/pattern/page.tsx` — Fix Server Function production error message redaction tip (`err.expose` / `err.digest`).
- [x] `src/docs/routing/page.tsx` — Clarify catch-all/optional backtracking, add `reset()` prop + `error.digest` + production redaction + cached ancestor layout preservation + `<DinouCacheSlot>` inside `error.tsx`, note Unicode/percent-encoded dynamic params.
- [x] `src/docs/request-context/page.tsx` & `src/docs/api-reference/server-context-config/get-context.tsx` — Document `res.clearCookie()` default `Path=/`, hardened `res.redirect()`, and PPR hole support.
- [x] `src/docs/api-reference/hooks-navigation/redirect.tsx` — Expand open-redirect sanitization (`///`, `/\`, `\/`, `vbscript:`, CRLF), Server Function `{ fresh: true }` redirect & No-JS `303 See Other` PRG.

### Wave 3 — Revalidation, `page_functions`, Rendering, Data Fetching & 3D Segmentation/PPR
- [x] `src/docs/page-functions/page.tsx` — Document `revalidate(params)` signature & 0-arg vs parameterized behavior.
- [x] `src/docs/api-reference/contracts/revalidate.tsx` — Update `revalidate` function row & add parameterized `revalidate(params)` example.
- [x] `src/docs/rendering/page.tsx` — Update `revalidate(params)` example and add RFC 9110 `HEAD` note.
- [x] `src/docs/revalidation/page.tsx` & `src/docs/api-reference/server-cache/revalidate-tag.tsx` — Document mid-ISR non-200 transitions & distributed tombstones, multi-level `revalidateLayout` (`recomposeOnly`), `revalidateTag()` last-known-good rollback & `O(1)` tag index / CF KV metadata discovery, route group & `[[...slug]]` support, and automatic client cache sync (`X-Dinou-Revalidated`).
- [x] `src/docs/3d-segmentation/page.tsx` — Document React 19 metadata hoisting in PPR holes, safe HTTP effects & `useId()` parity & error isolation in PPR holes, asymmetric multi-level chains, shared cross-route slots, multi-tenant `revalidate={0}` slot isolation + plugin context, `React.cache()` slot isolation, and `export-static` `refreshSlot()` no-op.
- [x] `src/docs/data-fetching/page.tsx` & `src/docs/server-client-components/page.tsx` — Add `React.cache()` request-scoped memoization & isolation; add React 19 metadata hoisting in PPR holes note.

### Wave 4 — Type-Safe Routing, Assets, Navigation & Cross-Doc Reference Sync
- [x] `src/docs/type-safe-routing/page.tsx` — Fix `Record<never, never>`, fix `.dinou/types/assets.d.ts`, update `error.tsx` examples with `reset()` and `error.digest`.
- [x] `src/docs/api-reference/type-safe-routing/error-props.tsx` — Update `ErrorProps<T>` docs & snippet with `reset?: () => void` and `error.digest`.
- [x] `src/docs/assets/page.tsx` — Fix `.dinou/types/assets.d.ts` references.
- [x] `src/docs/navigation/page.tsx` & `src/docs/api-reference/hooks-navigation/use-router.tsx` — Document automatic `X-Dinou-Revalidated` client cache invalidation, PPR `A → B → A` forward-nav freshness, and client LRU memory caps.
- [x] `src/docs/cheatsheet/page.tsx`, `src/docs/page.tsx`, `src/docs/getting-started/page.tsx`, `src/docs/eject/page.tsx` — Sync `security` in `DinouConfig` summaries, `.dinou/types/assets.d.ts`, and `error.tsx` `reset()` in cheatsheet.

### Final Verification
- [x] Run `npm run typegen` (`dinou typegen`) and `npm run search:index` to refresh generated types and the docs search index (630 indexed items).
- [x] Run `npm run build` to verify static/RSC compilation succeeds cleanly across the entire documentation app (37 pages & 2 layouts pre-rendered + Node.js bundle built cleanly).
- [x] Verify zero leftover stale references in `src/docs/` (`Record<string, never>`, catch-all terminal-only claim, outdated production `error.message` tip). *(Note: standalone `tsc` binary is not installed in this workspace's `node_modules`.)*
