import { Link } from "dinou";
import { TableOfContents } from "@/docs/components/table-of-contents";
import { DocsPager } from "@/docs/components/docs-pager";
import { Badge } from "@/docs/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/docs/components/ui/card";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/docs/components/ui/alert";
import {
  Server,
  Laptop,
  Layers,
  Info,
  CheckCircle2,
  XCircle,
  Zap,
  Sparkles,
  Boxes,
  Code2,
} from "lucide-react";
import { CodeBlock } from "@/docs/components/code-block";
import { TabbedCodeBlock } from "@/docs/components/tabbed-code-block";

// Pure React Server Component (no 'use client')
const tocItems = [
  { id: "overview", title: "1. Overview & Dual-Component Model", level: 2 },
  { id: "mental-model", title: "1.1. The RSC Mental Model", level: 3 },
  { id: "server-components", title: "2. Server Components (RSC)", level: 2 },
  { id: "rsc-capabilities", title: "2.1. Capabilities & Backend Access", level: 3 },
  { id: "rsc-constraints", title: "2.2. Constraints & Limitations", level: 3 },
  { id: "client-components", title: "3. Client Components", level: 2 },
  { id: "client-capabilities", title: "3.1. Interactivity & Browser APIs", level: 3 },
  { id: "ssr-prerender-notice", title: "3.2. Server Pre-Rendering Notice", level: 3 },
  { id: "use-client-directive", title: "4. The 'use client' Directive", level: 2 },
  { id: "boundary-rules", title: "4.1. Establishing Module Boundaries", level: 3 },
  { id: "import-cascading", title: "4.2. Import Cascading Behavior", level: 3 },
  { id: "serialization-boundary", title: "5. Data Serialization Boundary", level: 2 },
  { id: "serializable-types", title: "5.1. Supported Data Types", level: 3 },
  { id: "passing-promises", title: "5.2. Passing Promises & React 19 use()", level: 3 },
  { id: "best-practices", title: "6. Architectural Patterns & Best Practices", level: 2 },
  { id: "pattern-leaves", title: "6.1. Interactive Leaves at the Edges (Recommended)", level: 3 },
  { id: "pattern-composition", title: "6.2. Composition: Server Components as Children", level: 3 },
  { id: "pattern-client-first", title: "6.3. Client-First with Server Data (getProps)", level: 3 },
  { id: "pattern-cache-slots", title: "6.4. Granular Caching with <DinouCacheSlot>", level: 3 },
  { id: "pattern-react-cache", title: "6.5. Request Memoization (React.cache) & PPR Metadata Hoisting", level: 3 },
  { id: "anti-patterns", title: "6.6. Common Traps & Anti-Patterns to Avoid", level: 3 },
];

export default function Page() {
  return (
    <div className="flex-1 flex flex-col xl:flex-row w-full max-w-[100vw]">
      <title>Component Architecture | Dinou Docs</title>
      <meta
        name="description"
        content="Master the React 19 dual-component model, serializable flight boundaries, component micro-caching with DinouCacheSlot, and Partial Prerendering."
      />
      <link rel="canonical" href="https://dinou.dev/docs/server-client-components" />

      <div className="flex-1 py-6 lg:py-8 w-full min-w-0">
        <div className="container max-w-4xl px-4 md:px-6 mx-auto">
          {/* Header */}
          <div className="mb-8 space-y-4">
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="font-mono text-xs text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-900"
              >
                React 19 Architecture
              </Badge>
              <Badge variant="outline" className="font-mono text-xs">
                RSC &amp; Client Boundaries
              </Badge>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Component Architecture
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Master the React 19 dual-component model, serializable flight boundaries, component-level micro-caching with &lt;DinouCacheSlot&gt;, Partial Prerendering (PPR), and high-performance rendering strategies in Dinou.
            </p>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none w-full break-words space-y-12">
            {/* Section 1: Overview */}
            <section id="overview" className="scroll-mt-20">
              <h2 className="text-2xl font-bold tracking-tight border-b pb-2 mb-4">
                1. Overview &amp; Dual-Component Model
              </h2>
              <p>
                Dinou is built natively on the <strong>React 19 Server Components (RSC)</strong> specification. Rather than treating your entire application as a single monolithic client-side bundle, Dinou partitions components into two distinct execution environments:
              </p>

              <div className="grid gap-6 md:grid-cols-2 not-prose my-6">
                <Card className="border-blue-500/20 bg-blue-500/5 shadow-sm">
                  <CardHeader>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 mb-2">
                      <Server className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-base text-slate-900 dark:text-slate-100">
                      Server Components (RSC)
                    </CardTitle>
                    <CardDescription className="text-xs">
                      Default component type in Dinou.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground leading-relaxed">
                    Rendered to HTML on the server (SSR) with zero client JavaScript. Never hydrated in the browser, eliminating bundle overhead while providing direct access to databases, filesystem, and private secrets.
                  </CardContent>
                </Card>

                <Card className="border-purple-500/20 bg-purple-500/5 shadow-sm">
                  <CardHeader>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 mb-2">
                      <Laptop className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-base text-slate-900 dark:text-slate-100">
                      Client Components
                    </CardTitle>
                    <CardDescription className="text-xs">
                      Opt-in with <code>&quot;use client&quot;</code>.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground leading-relaxed">
                    Also pre-rendered to HTML on the server (SSR), and then hydrated in the browser. Shipped in the client JavaScript bundle to enable state (<code>useState</code>), event listeners (<code>onClick</code>), and browser APIs.
                  </CardContent>
                </Card>
              </div>

              <div id="mental-model" className="scroll-mt-20 mt-8 space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-indigo-500" />
                  1.1. The RSC Mental Model
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Think of Server Components as the backbone of your application that orchestrates data fetching, layouts, and non-interactive UI (rendering pure HTML with zero client JavaScript). Client Components act as interactive &quot;islands&quot; or leaves embedded inside the server tree.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  On initial page load, Dinou multiplexes the rendered HTML and the segmented React Flight RSC payloads inline in a <strong>single server pass</strong> (with zero extra hydration fetches and zero hydration mismatches). The browser consumes this stream without ever downloading the JavaScript source code of your Server Components.
                </p>
              </div>
            </section>

            {/* Section 2: Server Components */}
            <section id="server-components" className="scroll-mt-20">
              <h2 className="text-2xl font-bold tracking-tight border-b pb-2 mb-4">
                2. Server Components (RSC)
              </h2>
              <p>
                In Dinou, <strong>every component is a Server Component by default</strong> unless explicitly marked with <code>&quot;use client&quot;</code>. They execute exclusively on the server and never ship their implementation code to the browser.
              </p>

              <div id="rsc-capabilities" className="scroll-mt-20 mt-6 space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  2.1. Capabilities &amp; Backend Access
                </h3>
                <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5">
                  <li>
                    <strong>Direct Async Execution:</strong> Server Components can be <code>async</code> functions. You can <code>await</code> database queries, microservices, or files directly inside the component body.
                  </li>
                  <li>
                    <strong>Zero Client Bundle Impact:</strong> Large dependencies imported into Server Components (e.g., Markdown parsers, SQL drivers, encryption packages) are never downloaded or executed by the browser.
                  </li>
                  <li>
                    <strong>Secure Secret Access:</strong> Database credentials, private API keys, and environment variables stay strictly on the server without risk of client exposure.
                  </li>
                  <li>
                    <strong>Synchronous Request Context (<code>getContext()</code>):</strong> Read incoming <code>req.cookies</code>, <code>req.headers</code>, <code>req.query</code>, response helpers (<code>res</code>), unified server/Edge bindings (<code>env</code>), and plugin/middleware data directly on the server via <code>getContext()</code> from <code>&quot;dinou&quot;</code>, <code>&quot;./dinou&quot;</code>, or <code>&quot;dinou/server&quot;</code>.
                  </li>
                  <li>
                    <strong>Automatic Streaming with &lt;Suspense&gt;:</strong> When slow asynchronous operations are wrapped in React <code>&lt;Suspense&gt;</code>, the layout shell and fallback UI can be delivered immediately without waiting for slow queries, while data streams progressively into the HTTP response.
                  </li>
                </ul>

                <CodeBlock language="tsx" containerClassName="rounded-lg mt-4">
                  {`// src/users/page.tsx (Server Component by default)
import { db } from "@/lib/db"; // Never bundled to the client!

export default async function UsersPage() {
  // Direct backend query without an intermediary REST API
  const users = await db.user.findMany({ take: 10 });

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold">Registered Users</h1>
      <ul className="mt-4 divide-y">
        {users.map((user) => (
          <li key={user.id} className="py-2 flex justify-between">
            <span>{user.name}</span>
            <span className="text-xs font-mono text-muted-foreground">{user.email}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}`}
                </CodeBlock>

                <Alert className="not-prose my-4 border-blue-500/20 bg-blue-50/40 dark:bg-blue-950/20">
                  <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <AlertTitle className="text-blue-700 dark:text-blue-300 font-bold">
                    TTFB &amp; Execution Timing Note
                  </AlertTitle>
                  <AlertDescription className="text-xs text-muted-foreground leading-relaxed mt-1 space-y-2">
                    <p>
                      <strong>Static by Default (SSG):</strong> In Dinou, this page is pre-rendered at build time by default. The database query runs during <code>npm run build</code>, serving static HTML to visitors with <strong>instant TTFB (0ms server wait)</strong>.
                    </p>
                    <p>
                      <strong>Dynamic Routes:</strong> If the route is marked dynamic (e.g. <code>revalidate = 0</code> in <code>page_functions.ts</code> or reading cookies), a top-level <code>await</code> blocks the entire HTTP response until the query finishes. To preserve instant TTFB on dynamic routes, delegate the <code>await</code> to a child component wrapped in React <code>&lt;Suspense&gt;</code>.
                    </p>
                  </AlertDescription>
                </Alert>

                {/* Non-blocking Suspense Pattern & Strategy Comparison */}
                <div className="not-prose mt-6 space-y-4">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Non-Blocking Streaming with React &lt;Suspense&gt;
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    By delegating asynchronous queries to child components wrapped in <code>&lt;Suspense&gt;</code>, the outer layout and fallback UI are sent immediately:
                  </p>

                  <CodeBlock language="tsx" containerClassName="rounded-lg">
                    {`// src/users/page.tsx - Non-blocking streaming layout
import { Suspense } from "react";
import { db } from "@/lib/db";
import { UsersSkeleton } from "./skeleton";

export default function UsersPage() {
  return (
    <main className="p-8 max-w-4xl mx-auto">
      {/* 1. The outer shell is sent immediately (instant TTFB) */}
      <h1 className="text-2xl font-bold">Registered Users</h1>

      {/* 2. Displays fallback while the child query resolves */}
      <Suspense fallback={<UsersSkeleton />}>
        <UsersList />
      </Suspense>
    </main>
  );
}

// Child component handles the async query independently
async function UsersList() {
  const users = await db.user.findMany({ take: 10 });
  return (
    <ul className="mt-4 divide-y">
      {users.map((u) => (
        <li key={u.id} className="py-2 flex justify-between">
          <span>{u.name}</span>
          <span className="text-xs font-mono text-muted-foreground">{u.email}</span>
        </li>
      ))}
    </ul>
  );
}`}
                  </CodeBlock>

                  <div className="mt-6 space-y-2">
                    <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      How &lt;Suspense&gt; Behaves Across Rendering Strategies
                    </h5>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      The behavior of <code>&lt;Suspense&gt;</code> and fallback skeletons changes fundamentally depending on whether your route is static, dynamic, or hybrid:
                    </p>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    <Card className="border-emerald-500/20 bg-emerald-50/20 dark:bg-emerald-950/10 shadow-sm">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-sm font-bold text-slate-900 dark:text-slate-100">
                            Pure SSG
                          </CardTitle>
                          <Badge variant="outline" className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                            Static Build
                          </Badge>
                        </div>
                        <CardDescription className="text-xs text-muted-foreground">
                          Static Site Generation (Default: &quot;ppr: false&quot;)
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="text-xs text-muted-foreground leading-relaxed space-y-2">
                        <p>
                          <strong>Build-Time Resolution:</strong> During <code>npm run build</code>, the compiler awaits the <code>&lt;Suspense&gt;</code> promise to resolve completely and writes the final resolved HTML directly into the static file.
                        </p>
                        <p>
                          <strong>Fallback Behavior:</strong> Visitors <strong>never</strong> see the loading skeleton because the fallback is eliminated once the build finishes.
                        </p>
                        <p>
                          <strong>Trade-off:</strong> 0ms TTFB from CDN edge, but data reflects build-time state (stale until next build/revalidation).
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-amber-500/20 bg-amber-50/20 dark:bg-amber-950/10 shadow-sm">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-sm font-bold text-slate-900 dark:text-slate-100">
                            Pure Dynamic SSR
                          </CardTitle>
                          <Badge variant="outline" className="text-[10px] font-mono text-amber-600 dark:text-amber-400 border-amber-500/30">
                            Per Request
                          </Badge>
                        </div>
                        <CardDescription className="text-xs text-muted-foreground">
                          On-Demand Streaming
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="text-xs text-muted-foreground leading-relaxed space-y-2">
                        <p>
                          <strong>On-Demand Streaming:</strong> On every HTTP request, the server executes the route and immediately streams the shell and <code>&lt;Suspense fallback=&#123;&lt;Skeleton /&gt;&#125;&gt;</code> skeleton over the open HTTP connection.
                        </p>
                        <p>
                          <strong>Fallback Behavior:</strong> The user sees the skeleton while waiting, and React streams the resolved HTML chunk when the query finishes.
                        </p>
                        <p>
                          <strong>Trade-off:</strong> 100% fresh data and non-blocking layout, but incurs continuous server compute costs, DB load, and request-time latency.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-purple-500/20 bg-purple-50/20 dark:bg-purple-950/10 shadow-sm">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-sm font-bold text-slate-900 dark:text-slate-100">
                            Partial Prerendering (PPR)
                          </CardTitle>
                          <Badge variant="outline" className="text-[10px] font-mono text-purple-600 dark:text-purple-400 border-purple-500/30">
                            Hybrid
                          </Badge>
                        </div>
                        <CardDescription className="text-xs text-muted-foreground">
                          Static Shell + Live Holes (&quot;ppr: true&quot;)
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="text-xs text-muted-foreground leading-relaxed space-y-2">
                        <p>
                          <strong>Static Shell Prerender:</strong> When <code>ppr = true</code> is enabled on the segment (or globally in <code>dinou.config.ts</code>), the outer layout shell and fallback skeleton are pre-rendered at build time and served immediately with <strong>0ms TTFB</strong> from the CDN edge.
                        </p>
                        <p>
                          <strong>Fallback &amp; Static Opt-Out:</strong> The skeleton renders instantly from static cache while live data streams into the hole—or call <code>noDynamic()</code> synchronously at the top of an async component to resolve that specific <code>&lt;Suspense&gt;</code> boundary at build time inside <code>shell.html</code>.
                        </p>
                        <p>
                          <strong>Trade-off:</strong> Combines the instant delivery of SSG with the fresh, live data of dynamic SSR at minimal server compute cost.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>

              <div id="rsc-constraints" className="scroll-mt-20 mt-8 space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-rose-500" />
                  2.2. Constraints &amp; Limitations
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Because Server Components do not execute in the browser, they cannot use browser-specific or client-interactive features:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-5">
                  <li>Cannot use state or lifecycle hooks (<code>useState</code>, <code>useEffect</code>, <code>useReducer</code>).</li>
                  <li>Cannot add interactive client DOM event listeners (e.g. <code>onClick</code>, <code>onChange</code>, <code>onSubmit</code>).</li>
                  <li>Cannot access browser-only globals (<code>window</code>, <code>document</code>, <code>localStorage</code>, <code>navigator</code>).</li>
                  <li>
                    Cannot create or consume React Context (<code>createContext</code>, <code>useContext</code>, or <code>use(Context)</code>). To share React Context with client subtrees, define the context and provider inside a <code>&quot;use client&quot;</code> wrapper component and render that wrapper from your Server Component, passing Server Components through <code>children</code>.
                  </li>
                </ul>

                <Alert className="not-prose my-3 border-emerald-500/20 bg-emerald-50/40 dark:bg-emerald-950/20">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <AlertTitle className="text-emerald-700 dark:text-emerald-300 font-bold text-xs">
                    Which Hooks ARE Supported in Server Components?
                  </AlertTitle>
                  <AlertDescription className="text-xs text-muted-foreground leading-relaxed mt-1 space-y-1.5">
                    <p>
                      <strong>1. React 19 Stateless Synchronous Hooks:</strong> Inside <strong>synchronous</strong> Server Components (never inside <code>async</code> Server Components), you can freely use <code>useId()</code>, <code>use(promise)</code>, <code>useMemo()</code>, <code>useCallback()</code>, and <code>useDebugValue()</code>. Dinou scopes server-generated <code>useId()</code> values deterministically across layouts, pages, <code>&lt;DinouCacheSlot&gt;</code> boundaries, and PPR dynamic holes with zero hydration mismatches.
                    </p>
                    <p>
                      <strong>2. Dinou Universal Navigation Hooks:</strong> <code>usePathname()</code> and <code>useSearchParams()</code> (imported from <code>&quot;dinou&quot;</code> or <code>&quot;./dinou&quot;</code>) work seamlessly in both Server Components (synchronous or <code>async</code>) and Client Components. Note that calling <code>useSearchParams()</code> inside a <strong>Server Component</strong> reads the live request query string and opts the route into <strong>Dynamic SSR</strong>, whereas calling it inside a <strong>Client Component</strong> reads <code>window.location.search</code> in the browser and preserves static <strong>SSG, ISR, PPR, and <code>export-static</code></strong>.
                    </p>
                  </AlertDescription>
                </Alert>
              </div>
            </section>

            {/* Section 3: Client Components */}
            <section id="client-components" className="scroll-mt-20">
              <h2 className="text-2xl font-bold tracking-tight border-b pb-2 mb-4">
                3. Client Components
              </h2>
              <p>
                Client Components provide rich, real-time client-side interactivity. They enable event handlers, local component state, animations, and access to browser APIs.
              </p>

              <div id="client-capabilities" className="scroll-mt-20 mt-6 space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Zap className="h-5 w-5 text-amber-500" />
                  3.1. Interactivity &amp; Browser APIs
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Client Components have complete access to the client-side React ecosystem:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-5">
                  <li>Full state management with <code>useState</code>, <code>useReducer</code>, and React 19 <code>useActionState</code>.</li>
                  <li>Side effects, timers, and DOM subscriptions via <code>useEffect</code> and <code>useLayoutEffect</code>.</li>
                  <li>DOM event handling (clicks, hovers, drags, keystrokes, form submissions).</li>
                  <li>Browser Web APIs (<code>localStorage</code>, <code>Geolocation</code>, <code>IntersectionObserver</code>, <code>Audio</code>).</li>
                  <li>Consuming React Context providers created on the client.</li>
                </ul>
              </div>

              <div id="ssr-prerender-notice" className="scroll-mt-20 mt-8 space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Info className="h-5 w-5 text-blue-500" />
                  3.2. Server Pre-Rendering Notice
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  A common point of confusion is assuming Client Components execute exclusively in the browser. <strong>Client Components are pre-rendered on the server to HTML</strong> during initial page load to ensure fast First Contentful Paint (FCP) and SEO indexing.
                </p>
                <Alert className="not-prose my-3 border-blue-500/20 bg-blue-50/40 dark:bg-blue-950/20">
                  <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <AlertTitle className="text-blue-700 dark:text-blue-300 font-bold">
                    SSR Execution Safety Rule
                  </AlertTitle>
                  <AlertDescription className="text-xs text-muted-foreground leading-relaxed mt-1">
                    Because Client Components run on the server during pre-rendering, accessing browser globals directly in the root of the component function (e.g. <code>const token = localStorage.getItem(&quot;token&quot;)</code>) will throw a server runtime error. Read browser-only state inside <code>useEffect</code> or event handlers—avoid branching JSX output on <code>typeof window !== &quot;undefined&quot;</code> during render, as rendering different initial HTML on the server and client causes a React hydration mismatch (reserve <code>typeof window !== &quot;undefined&quot;</code> guards for imperative logic that does not alter initial markup).
                  </AlertDescription>
                </Alert>
              </div>
            </section>

            {/* Section 4: The 'use client' Directive */}
            <section id="use-client-directive" className="scroll-mt-20">
              <h2 className="text-2xl font-bold tracking-tight border-b pb-2 mb-4">
                4. The &quot;use client&quot; Directive
              </h2>
              <p>
                To declare a component as a Client Component, add the <code>&quot;use client&quot;</code> directive at the very top of the file, before any <code>import</code> statements or executable code (leading comments are allowed).
              </p>

              <div id="boundary-rules" className="scroll-mt-20 mt-6 space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-indigo-500" />
                  4.1. Establishing Module Boundaries
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The directive is not a runtime function call—it is an instruction to the bundler (esbuild, Rollup, Webpack) that defines the network split point:
                </p>

                <CodeBlock language="tsx" containerClassName="rounded-lg">
                  {`"use client"; // Must appear before any imports or code!

import { useState } from "react";

export function Counter({ initial = 0 }: { initial?: number }) {
  const [count, setCount] = useState(initial);

  return (
    <button
      onClick={() => setCount((c) => c + 1)}
      className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium"
    >
      Count: {count}
    </button>
  );
}`}
                </CodeBlock>
              </div>

              <div id="import-cascading" className="scroll-mt-20 mt-8 space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Layers className="h-5 w-5 text-purple-500" />
                  4.2. Import Cascading Behavior
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Once a file declares <code>&quot;use client&quot;</code>, all components, utility modules, and third-party libraries imported by that file are automatically treated as part of the client bundle. You do not need to add <code>&quot;use client&quot;</code> to child modules imported by a Client Component.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong>Exception — Server Functions (<code>&quot;use server&quot;</code>):</strong> Modules or exported functions marked with <code>&quot;use server&quot;</code> <em>can</em> be imported directly into Client Components. Dinou compiles them into lightweight RPC stubs for the browser while keeping their implementation strictly on the server.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong>Third-Party <code>&quot;use client&quot;</code> Packages in <code>node_modules</code>:</strong> Server Components can also import interactive UI components directly from third-party npm libraries that ship their own <code>&quot;use client&quot;</code> directive—including scoped packages (<code>@scope/ui</code>), ESM (<code>.mjs</code>), CommonJS (<code>.cjs</code>/<code>.js</code>), and wildcard <code>&quot;exports&quot;</code> subpaths (e.g. <code>&quot;./*&quot;: &quot;./components/*.js&quot;</code>). Dinou discovers and registers them automatically across Esbuild, Rollup, and Webpack, refreshing its dependency scan cache automatically whenever <code>package-lock.json</code>, <code>pnpm-lock.yaml</code>, <code>yarn.lock</code>, or <code>bun.lock</code> changes.
                </p>
              </div>
            </section>

            {/* Section 5: Data Serialization Boundary */}
            <section id="serialization-boundary" className="scroll-mt-20">
              <h2 className="text-2xl font-bold tracking-tight border-b pb-2 mb-4">
                5. Data Serialization Boundary
              </h2>
              <p>
                When passing props from a Server Component to a Client Component, data crosses the network boundary (serialized as React Flight JSON). Props passed across this boundary must be <strong>serializable</strong>.
              </p>

              <div id="serializable-types" className="scroll-mt-20 mt-6 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Boxes className="h-5 w-5 text-cyan-500" />
                  5.1. Supported Data Types
                </h3>

                <div className="grid gap-6 md:grid-cols-2 not-prose my-4">
                  <div className="border border-emerald-500/20 bg-emerald-50/30 dark:bg-emerald-950/20 rounded-xl p-5 space-y-3">
                    <div className="flex items-center gap-2 font-bold text-emerald-700 dark:text-emerald-400 text-sm">
                      <CheckCircle2 className="h-5 w-5" />
                      <span>Serializable (Allowed across boundary)</span>
                    </div>
                    <ul className="text-xs space-y-2 list-disc pl-4 text-muted-foreground">
                      <li><strong>Primitives:</strong> <code>string</code>, <code>number</code>, <code>bigint</code>, <code>boolean</code>, <code>null</code>, <code>undefined</code>, and global <code>Symbol.for(...)</code>.</li>
                      <li><strong>Plain Objects &amp; Arrays:</strong> Objects with serializable values (e.g. <code>&#123; id: 1, name: &quot;Dinou&quot; &#125;</code>).</li>
                      <li><strong>Built-in Data Structures:</strong> <code>Date</code>, <code>Map</code>, <code>Set</code>, and <code>TypedArray</code>s (e.g. <code>Uint8Array</code>) are serialized and reconstructed by React 19 Flight.</li>
                      <li><strong>React Elements (JSX):</strong> Server Components passed as <code>children</code> or named slots.</li>
                      <li><strong>Promises (and Arrays of Promises):</strong> Passed directly without <code>await</code> from Server to Client (unwrapped with React 19 <code>use()</code>).</li>
                      <li><strong>Server Functions:</strong> Bound actions declared with <code>&quot;use server&quot;</code>.</li>
                    </ul>
                  </div>

                  <div className="border border-rose-500/20 bg-rose-50/30 dark:bg-rose-950/20 rounded-xl p-5 space-y-3">
                    <div className="flex items-center gap-2 font-bold text-rose-700 dark:text-rose-400 text-sm">
                      <XCircle className="h-5 w-5" />
                      <span>Non-Serializable (Blocked across boundary)</span>
                    </div>
                    <ul className="text-xs space-y-2 list-disc pl-4 text-muted-foreground">
                      <li><strong>Client Functions:</strong> Cannot pass client callbacks (e.g. <code>onClick=&#123;() =&gt; ...&#125;</code>) from Server Components.</li>
                      <li><strong>Class Instances:</strong> Complex prototypes, database connections, and class instances (e.g. Prisma models with methods) will lose their prototype.</li>
                      <li><strong>Local Symbols, WeakMaps &amp; WeakSets:</strong> Unregistered <code>Symbol()</code> instances and memory-bound weak collections.</li>
                      <li><strong>Browser DOM Elements:</strong> Native HTML DOM nodes (<code>window</code>, <code>document.body</code>).</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div id="passing-promises" className="scroll-mt-20 mt-8 space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Zap className="h-5 w-5 text-indigo-500" />
                  5.2. Passing Promises &amp; React 19 use()
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  React 19 and Dinou support passing an unresolved <strong>Promise</strong> (or an <strong>array of Promises</strong>) as a prop from a Server Component to a Client Component without awaiting it on the server. Inside a <code>&lt;Suspense&gt;</code> boundary, the Client Component reads each promise with the <code>use()</code> hook, streaming the resolved data without blocking TTFB:
                </p>

                <div className="not-prose">
                  <TabbedCodeBlock
                    defaultTab="page"
                    tabs={[
                      {
                        id: "page",
                        label: "src/profile/page.tsx (Server Component)",
                        language: "tsx",
                        code: `import { Suspense } from "react";
import { UserProfile } from "./user-profile"; // "use client"

export default function Page() {
  // Start fetching without awaiting!
  const userPromise = fetchUserData();

  return (
    <Suspense fallback={<div>Loading profile skeleton...</div>}>
      <UserProfile userPromise={userPromise} />
    </Suspense>
  );
}`,
                      },
                      {
                        id: "client",
                        label: "src/profile/user-profile.tsx (Client Component)",
                        language: "tsx",
                        code: `"use client";
import { use } from "react";

export function UserProfile({ userPromise }: { userPromise: Promise<{ name: string }> }) {
  // Unwraps the promise value seamlessly
  const user = use(userPromise);
  return <h2>Hello, {user.name}</h2>;
}`,
                      },
                      {
                        id: "client-enhanced",
                        label: "user-profile.tsx (react-enhanced-suspense)",
                        language: "tsx",
                        code: `// Optional alternative: npm i react-enhanced-suspense
// Unwraps the streamed Promise inline via onSuccess with built-in timeouts & onError
"use client";
import Suspense from "react-enhanced-suspense";

export function UserProfile({ userPromise }: { userPromise: Promise<{ name: string }> }) {
  return (
    <Suspense
      fallback={<div>Loading profile skeleton...</div>}
      timeouts={[3000]}
      timeoutFallbacks={[<div>Still loading profile...</div>]}
      onError={(err) => <p>Could not load profile: {err.message}</p>}
      onSuccess={(user) => <h2>Hello, {user.name}</h2>}
    >
      {userPromise}
    </Suspense>
  );
}`,
                      },
                    ]}
                  />
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <strong>Optional <code>react-enhanced-suspense</code> v6:</strong> When only <code>fallback</code> and <code>onSuccess</code> are passed (no client-only props like <code>onError</code> or <code>timeouts</code>), <code>react-enhanced-suspense</code> even stays as a pure Server Component with 0 KB client JS.
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <strong>Behavior with Partial Prerendering (<code>ppr = true</code>):</strong> Wrapping a Client Component that receives an un-awaited <code>Promise</code> prop (or array of <code>Promise</code>s) inside <code>&lt;Suspense&gt;</code> automatically registers that boundary as a <strong>Dynamic PPR Hole</strong>—the outer shell and <code>&lt;Suspense&gt;</code> fallback are pre-rendered at build time for 0ms TTFB, while the promise streams live at request time.
                </p>
              </div>
            </section>

            {/* Section 6: Architectural Patterns & Best Practices */}
            <section id="best-practices" className="scroll-mt-20">
              <h2 className="text-2xl font-bold tracking-tight border-b pb-2 mb-4">
                6. Architectural Patterns &amp; Best Practices
              </h2>
              <p>
                Dinou empowers you to choose the exact architectural balance between server performance and client ergonomics. Follow these battle-tested patterns for optimal architecture:
              </p>

              <div className="space-y-10 not-prose mt-6">
                {/* 6.1 Interactive Leaves */}
                <div id="pattern-leaves" className="scroll-mt-20 p-5 rounded-xl border border-blue-500/20 bg-blue-50/20 dark:bg-blue-950/10">
                  <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100 mb-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 text-xs font-mono">1</span>
                    <h3 className="text-base font-bold">
                      6.1. Interactive Leaves at the Edges (Recommended)
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    Keep your layouts, route pages, and static wrappers as Server Components. Only push the <code>&quot;use client&quot;</code> boundary down to the small, interactive &quot;leaf&quot; components (such as an upvote button, search box, or dropdown menu).
                  </p>

                  <div className="bg-background/80 p-3.5 rounded-lg border font-mono text-xs space-y-1 text-slate-700 dark:text-slate-300">
                    <div>src/dashboard/layout.tsx &rarr; <span className="text-blue-600 dark:text-blue-400 font-bold">Server Component</span> (zero client JS)</div>
                    <div>src/dashboard/page.tsx &rarr; <span className="text-blue-600 dark:text-blue-400 font-bold">Server Component</span> (fetches data directly)</div>
                    <div>src/dashboard/components/search-bar.tsx &rarr; <span className="text-purple-600 dark:text-purple-400 font-bold">&quot;use client&quot;</span> (interactive leaf)</div>
                    <div>src/dashboard/components/action-button.tsx &rarr; <span className="text-purple-600 dark:text-purple-400 font-bold">&quot;use client&quot;</span> (interactive leaf)</div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2.5">
                    <strong>Folder naming note:</strong> Any subfolder without a <code>page.tsx</code> or <code>layout.tsx</code> (such as <code>src/dashboard/components/</code>) is automatically ignored as a URL route. Do <strong>not</strong> prefix active component folders with <code>_</code> (<code>_components/</code>), as <code>_*</code> directories are excluded from Dinou&apos;s router and client manifests for parking inactive code.
                  </p>
                </div>

                {/* 6.2 Composition Pattern */}
                <div id="pattern-composition" className="scroll-mt-20 p-5 rounded-xl border border-indigo-500/20 bg-indigo-50/20 dark:bg-indigo-950/10">
                  <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100 mb-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 text-xs font-mono">2</span>
                    <h3 className="text-base font-bold">
                      6.2. Composition: Server Components as Children
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    A Client Component <strong>cannot directly import a Server Component</strong> (because bundling a Server Component into the client module would defeat the RSC boundary). However, a Client Component can receive Server Components as <code>children</code> or via named props!
                  </p>

                  <TabbedCodeBlock
                    defaultTab="page"
                    tabs={[
                      {
                        id: "page",
                        label: "src/page.tsx (Server Component)",
                        language: "tsx",
                        code: `import { ModalContainer } from "./ModalContainer";
import { HeavyServerProfile } from "./HeavyServerProfile"; // Server Component

export default function Page() {
  return (
    <ModalContainer>
      {/* HeavyServerProfile remains 100% on the server! */}
      <HeavyServerProfile />
    </ModalContainer>
  );
}`,
                      },
                      {
                        id: "modal",
                        label: "src/ModalContainer.tsx (Client Component)",
                        language: "tsx",
                        code: `"use client";
import { useState, type ReactNode } from "react";

export function ModalContainer({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>
      {isOpen && (
        <div className="modal-backdrop">
          {/* children is rendered on the server and passed as pre-rendered JSX! */}
          {children}
        </div>
      )}
    </div>
  );
}`,
                      },
                    ]}
                  />
                </div>

                {/* 6.3 Client-First Model */}
                <div id="pattern-client-first" className="scroll-mt-20 p-5 rounded-xl border border-purple-500/20 bg-purple-50/20 dark:bg-purple-950/10">
                  <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100 mb-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 text-xs font-mono">3</span>
                    <h3 className="text-base font-bold">
                      6.3. Client-First with Server Data (getProps)
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    If you are building an interactive canvas, video editor, or complex SPA dashboard and prefer traditional React where you can use <code>useState</code> and <code>onClick</code> anywhere in the page without boundary splitting, use Dinou&apos;s <strong>Client-First Model</strong>:
                  </p>

                  <TabbedCodeBlock
                    defaultTab="page"
                    tabs={[
                      {
                        id: "page",
                        label: "src/canvas/[id]/page.tsx (Client Component)",
                        language: "tsx",
                        code: `"use client";
import { useState } from "react";
import type { PageProps } from "./dinou";
import type { ProjectData } from "./page_functions";

export default function CanvasPage({
  project,
}: PageProps<ProjectData>) {
  // Full access to state, effects, and events everywhere in the file!
  const [layers, setLayers] = useState(project.initialLayers);

  return (
    <div onClick={() => console.log("clicked")}>
      <Toolbar onAddLayer={(l) => setLayers([...layers, l])} />
      <Stage layers={layers} />
    </div>
  );
}`,
                      },
                      {
                        id: "functions",
                        label: "src/canvas/[id]/page_functions.ts (Server Data)",
                        language: "ts",
                        code: `import type { PageFunctions } from "./dinou";
import { db } from "@/lib/db";

export interface ProjectData {
  project: { id: string; initialLayers: string[] };
}

// Runs securely on the server (params is pre-typed as { id: string } | undefined)
export const getProps: PageFunctions<ProjectData>["getProps"] = async (
  params
) => {
  const project = await db.projects.findById(params?.id ?? "");
  return { project };
};`,
                      },
                    ]}
                  />
                  <div className="text-xs text-muted-foreground mt-2 space-y-1">
                    <p>
                      <strong>Advantage:</strong> Fast development speed and traditional React ergonomics, with secure backend data fetching and SSR pre-rendering intact.
                    </p>
                    <p>
                      <strong>Non-Blocking Streaming Tip:</strong> <code>getProps</code> can also return un-awaited <code>Promise</code>s (e.g. <code>&#123; project, commentsPromise &#125;</code>) so your Client-First page flushes its interactive shell immediately and unwraps slow queries inside <code>&lt;Suspense&gt;</code> via React 19&apos;s <code>use()</code> hook without blocking TTFB.
                    </p>
                  </div>
                </div>

                {/* 6.4 Granular Caching */}
                <div id="pattern-cache-slots" className="scroll-mt-20 p-5 rounded-xl border border-emerald-500/20 bg-emerald-50/20 dark:bg-emerald-950/10 space-y-4">
                  <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 text-xs font-mono">4</span>
                    <h3 className="text-base font-bold">
                      6.4. Granular Caching with &lt;DinouCacheSlot&gt; (Vertical Micro-ISR)
                    </h3>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    A common architectural trap in dynamic RSC applications is converting heavy server widgets into Client Components just to gain client-side memory caching (such as SWR or TanStack Query). In Dinou, <code>&lt;DinouCacheSlot&gt;</code> provides <strong>component-level server caching (Vertical Segmentation)</strong> directly in the RSC layer.
                  </p>

                  <div className="grid gap-4 md:grid-cols-2 text-xs">
                    <div className="p-3.5 rounded-lg border border-amber-500/20 bg-amber-50/30 dark:bg-amber-950/20">
                      <div className="font-bold text-amber-700 dark:text-amber-400 mb-1">
                        The Common Mistake (Demoting to Client)
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        To avoid running an expensive 2-second database query on every dynamic page load, developers often convert the widget to <code>&quot;use client&quot;</code> with a client cache. This bloats the client JS bundle, loses direct database access, exposes internal API endpoints, and introduces client-side network waterfalls.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg border border-emerald-500/20 bg-emerald-50/30 dark:bg-emerald-950/20">
                      <div className="font-bold text-emerald-700 dark:text-emerald-400 mb-1">
                        Dinou&apos;s Solution (&lt;DinouCacheSlot&gt;)
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        Keep the component on the server! <code>&lt;DinouCacheSlot&gt;</code> caches the rendered RSC Flight payload of that specific subtree on the server for a designated TTL (e.g. <code>revalidate=&#123;300&#125;</code>). The rest of the page remains 100% dynamic, while the expensive subtree serves in ~0–2ms.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Can a &lt;DinouCacheSlot&gt; Contain Client Components?
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      <strong>Yes, absolutely.</strong> While <code>&lt;DinouCacheSlot&gt;</code> itself is an async Server Component that executes exclusively on the server, its children can freely render interactive Client Components (and pass <code>&quot;use server&quot;</code> functions as props). Dinou caches the <strong>Client Component reference along with its pre-computed server props</strong>, and the browser hydrates it normally with full interactivity:
                    </p>
                  </div>

                  <TabbedCodeBlock
                    defaultTab="page"
                    tabs={[
                      {
                        id: "page",
                        label: "src/dashboard/page.tsx (Server Component)",
                        language: "tsx",
                        code: `import { Suspense } from "react";
import { DinouCacheSlot } from "dinou/server";
import { db } from "@/lib/db";
import { UserGreeting } from "./UserGreeting"; // Reads user session/cookies
import { GreetingSkeleton, AnalyticsSkeleton } from "./skeletons";
import { InteractiveChart } from "./interactive-chart"; // Client Component

// Server Component performing the heavy query
async function HeavyAnalyticsWidget() {
  const analyticsData = await db.analytics.aggregateBigData(); // 2-second query
  return <InteractiveChart data={analyticsData} />;
}

export default function DashboardPage() {
  return (
    <main className="space-y-6 p-8">
      {/* Dynamic personal component: reads cookies/session without blocking initial layout delivery (preserves fast TTFB) */}
      <Suspense fallback={<GreetingSkeleton />}>
        <UserGreeting />
      </Suspense>

      {/* Micro-ISR slot: wrapped in Suspense so a cold cache miss streams without blocking TTFB */}
      <Suspense fallback={<AnalyticsSkeleton />}>
        <DinouCacheSlot id="analytics-slot" revalidate={300} tags={["analytics"]}>
          <HeavyAnalyticsWidget />
        </DinouCacheSlot>
      </Suspense>
    </main>
  );
}`,
                      },
                      {
                        id: "chart",
                        label: "src/dashboard/interactive-chart.tsx (Client Component)",
                        language: "tsx",
                        code: `"use client";
import { useState } from "react";

export function InteractiveChart({ data }: { data: any }) {
  const [zoom, setZoom] = useState(1);
  return (
    <div className="p-4 border rounded-lg bg-card">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-bold">Metrics (Zoom: {zoom}x)</span>
        <button 
          onClick={() => setZoom((z) => z + 1)}
          className="px-2 py-1 text-xs bg-primary text-primary-foreground rounded"
        >
          Zoom In
        </button>
      </div>
      <canvas data-zoom={zoom} />
    </div>
  );
}`,
                      },
                    ]}
                  />

                  <div className="pt-2 text-xs text-muted-foreground space-y-1.5">
                    <p>
                      <strong>Why wrap in &lt;Suspense&gt;?</strong> On a Dynamic SSR route there is no pre-rendered static HTML—the server renders the response on every request. Wrapping <code>&lt;DinouCacheSlot&gt;</code> in <code>&lt;Suspense&gt;</code> ensures that on a <em>cold cache miss</em> (when the slot is not cached yet), the server streams the page layout and <code>&lt;AnalyticsSkeleton /&gt;</code> immediately instead of blocking TTFB for the 2-second query. On <em>cache hits</em> (and across expired TTLs via Background SWR), <code>&lt;DinouCacheSlot&gt;</code> resolves from the server slot cache (~1–2ms) without suspending, so the SSR response includes the rendered widget directly without showing the skeleton fallback.
                    </p>
                    <p>
                      <strong>What about UserGreeting?</strong> Wrapping <code>UserGreeting</code> in <code>&lt;Suspense&gt;</code> ensures that fetching user session data does not delay flushing the outer page layout during SSR (and on PPR routes, keeps session/cookie access isolated inside a dynamic hole).
                    </p>
                    <p>
                      <strong>In-Place Client Refresh &amp; State Preservation:</strong> Any Client Component can trigger an on-demand re-render of this slot by <code>id</code>, by cache tag, or across all mounted slots (<code>&quot;*&quot;</code>) using <code>await refreshSlot(&quot;analytics-slot&quot;)</code> from <code>&quot;dinou&quot;</code> (or pass <code>&#123; fresh: true &#125;</code> to bypass the server slot cache as well). React reconciles the new server props in place <strong>without unmounting</strong> <code>&lt;InteractiveChart /&gt;</code>, preserving its local <code>zoom</code> state!
                    </p>
                    <p>
                      <strong>On-Demand Server Invalidation:</strong> Server Functions and webhooks can purge and update the slot cache globally via <code>await revalidateTag(&quot;analytics&quot;)</code> from <code>&quot;dinou/server&quot;</code>.
                    </p>
                  </div>

                  <Alert className="not-prose border-emerald-500/20 bg-background/80">
                    <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <AlertTitle className="text-emerald-700 dark:text-emerald-300 font-bold text-xs">
                      Deep Dive: &lt;DinouCacheSlot&gt; + Partial Prerendering (PPR) &amp; Decision Guide
                    </AlertTitle>
                    <AlertDescription className="text-xs text-muted-foreground leading-relaxed mt-1">
                      For the complete architectural guide on using <code>&lt;DinouCacheSlot&gt;</code> across Dynamic SSR, Static/ISR, and Partial Prerendering (including <code>&lt;Suspense&gt;</code> nesting-order semantics, nested slots, and when not to use a slot), see{" "}
                      <Link href="/docs/3d-segmentation#micro-isr" className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
                        Vertical Axis: Micro-ISR (&lt;DinouCacheSlot&gt;)
                      </Link>{" "}
                      and{" "}
                      <Link href="/docs/3d-segmentation#pairwise-slot-ppr" className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
                        Pairwise Synergy #3: Vertical + Temporal (PPR)
                      </Link>.
                    </AlertDescription>
                  </Alert>
                </div>

                {/* 6.5 React.cache() & PPR Document Metadata Hoisting */}
                <div id="pattern-react-cache" className="scroll-mt-20 p-5 rounded-xl border border-sky-500/20 bg-sky-50/20 dark:bg-sky-950/10 space-y-4">
                  <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400 text-xs font-mono">5</span>
                    <h3 className="text-base font-bold">
                      6.5. Request Memoization (<code>React.cache</code>) &amp; PPR Metadata Hoisting
                    </h3>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Dinou supports two core React 19 Server Component ergonomics seamlessly across standard SSR, multi-level layouts, and streamed Partial Prerendering (PPR):
                  </p>

                  <div className="grid gap-4 md:grid-cols-2 text-xs">
                    <div className="p-3.5 rounded-lg border border-border bg-background/80 space-y-1.5">
                      <div className="font-bold text-sky-700 dark:text-sky-400">
                        Request-Scoped Deduplication with <code>React.cache()</code>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        Wrap shared server loaders (such as <code>getCurrentUser()</code> or <code>getTenantConfig()</code>) in <code>cache()</code> from <code>&quot;react&quot;</code>. Dinou scopes the cache per HTTP request via <code>AsyncLocalStorage</code> so Dynamic Layouts, Pages, and sibling PPR <code>&lt;Suspense&gt;</code> holes share a single query result with zero cross-tenant leakage—while automatically isolating cached <code>&lt;DinouCacheSlot&gt;</code> renders. See <Link href="/docs/data-fetching#request-memoization" className="underline">Data Fetching</Link>.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg border border-border bg-background/80 space-y-1.5">
                      <div className="font-bold text-purple-700 dark:text-purple-400">
                        Document Metadata Hoisting Inside PPR Holes
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        React 19 lets any Server Component emit native <code>&lt;title&gt;</code>, <code>&lt;meta&gt;</code>, <code>&lt;link&gt;</code>, and <code>&lt;style precedence=&quot;...&quot;&gt;</code> tags directly in JSX. In Dinou, metadata hoisting works cleanly even inside deferred <strong>PPR dynamic <code>&lt;Suspense&gt;</code> holes</strong>—hoisting tags into <code>document.head</code> with zero <code>#418</code> hydration mismatch.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 6.6 Anti-Patterns */}
                <div id="anti-patterns" className="scroll-mt-20 p-5 rounded-xl border border-rose-500/20 bg-rose-50/20 dark:bg-rose-950/10">
                  <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100 mb-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400 text-xs font-mono">6</span>
                    <h3 className="text-base font-bold">
                      6.6. Common Traps &amp; Anti-Patterns to Avoid
                    </h3>
                  </div>

                  <div className="space-y-4 mt-3 text-xs leading-relaxed text-muted-foreground">
                    <div className="p-3 bg-background/80 rounded-lg border border-rose-500/20">
                      <div className="font-bold text-rose-600 dark:text-rose-400 text-sm mb-1">
                        Trap 1: Placing &quot;use client&quot; at the root layout
                      </div>
                      <p>
                        While child pages passed via <code>&#123;children&#125;</code> remain Server Components, marking <code>src/layout.tsx</code> with <code>&quot;use client&quot;</code> forces every module <strong>imported</strong> by the root layout into the global client JS bundle across all routes, and prevents <code>src/layout.tsx</code> itself from being <code>async</code>, querying databases/secrets directly, or rendering <code>&lt;DinouCacheSlot&gt;</code> directly. Keep <code>src/layout.tsx</code> as a Server Component and extract interactive UI (such as a <code>&lt;Navbar /&gt;</code> or <code>&lt;ThemeProvider&gt;</code>) into dedicated Client Components instead.
                      </p>
                    </div>

                    <div className="p-3 bg-background/80 rounded-lg border border-rose-500/20">
                      <div className="font-bold text-rose-600 dark:text-rose-400 text-sm mb-1">
                        Trap 2: Direct Server Component imports in Client files
                      </div>
                      <p>
                        Never write <code>import ServerComponent from &quot;./ServerComponent&quot;</code> inside a file containing <code>&quot;use client&quot;</code>. Use the Composition Pattern (Section 6.2) and pass it as <code>children</code> instead.
                      </p>
                    </div>

                    <div className="p-3 bg-background/80 rounded-lg border border-rose-500/20">
                      <div className="font-bold text-rose-600 dark:text-rose-400 text-sm mb-1">
                        Trap 3: Accessing browser APIs in component body during SSR
                      </div>
                      <p>
                        Calling <code>window.innerWidth</code> or <code>localStorage.getItem()</code> outside of a <code>useEffect</code> in a Client Component causes server pre-rendering crashes. Always wrap browser calls in <code>useEffect</code> or an event handler.
                      </p>
                    </div>

                    <div className="p-3 bg-background/80 rounded-lg border border-rose-500/20">
                      <div className="font-bold text-rose-600 dark:text-rose-400 text-sm mb-1">
                        Trap 4: Passing non-serializable objects across boundaries
                      </div>
                      <p>
                        Do not pass callback functions or ORM model class instances with methods as props to Client Components. Extract plain JavaScript objects or use Server Functions (<code>&quot;use server&quot;</code>) for actions.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Callout to Data Fetching Strategies */}
                <Alert className="border-blue-500/20 bg-blue-50/40 dark:bg-blue-950/20">
                  <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <AlertTitle className="text-blue-700 dark:text-blue-300 font-bold text-xs">
                    Looking for the 14 Data Fetching &amp; Rendering Strategies Matrix?
                  </AlertTitle>
                  <AlertDescription className="text-xs text-muted-foreground leading-relaxed mt-1">
                    For a complete comparison matrix and side-by-side code examples of all 14 data fetching and rendering patterns in Dinou (comparing TTFB, streaming resolution, server/database load, and network waterfalls), see{" "}
                    <Link href="/docs/data-fetching" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                      Data Fetching: The 14 Strategies
                    </Link>.
                  </AlertDescription>
                </Alert>
              </div>
            </section>

            {/* Documentation Previous / Next Pager */}
            <DocsPager />
          </div>
        </div>
      </div>

      {/* Sidebar TOC - Visible on Desktop */}
      <aside className="hidden xl:block w-64 pl-8 py-6 lg:py-8 shrink-0">
        <div className="sticky top-20">
          <TableOfContents items={tocItems} />
        </div>
      </aside>
    </div>
  );
}
