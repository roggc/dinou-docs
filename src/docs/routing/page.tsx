import { Link } from "./dinou";
import { DocsPager } from "@/docs/components/docs-pager";
import { TableOfContents } from "@/docs/components/table-of-contents";
import { Badge } from "@/docs/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/docs/components/ui/card";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/docs/components/ui/alert";
import { TabbedCodeBlock } from "@/docs/components/tabbed-code-block";
import {
  Split,
  Layers,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  FolderTree,
  ShieldAlert,
  Ghost,
  Info,
  Route,
  Sparkles,
  ArrowRight,
  FolderLock,
  Compass,
  FileCode,
  ShieldCheck,
  Flag,
  AlertCircle,
} from "lucide-react";
import { CodeBlock } from "@/docs/components/code-block";

// Pure React Server Component (no 'use client')
const tocItems = [
  { id: "overview", title: "1. Overview & Directory Conventions", level: 2 },
  { id: "core-conventions", title: "1.1. Core File Conventions", level: 3 },
  { id: "route-resolution", title: "1.2. In-Memory Route Resolution", level: 3 },
  { id: "route-types", title: "2. Route Types & Pattern Matching", level: 2 },
  { id: "static-dynamic", title: "2.1. Static & Dynamic Segments", level: 3 },
  { id: "catch-all", title: "2.2. Catch-All & Optional Catch-All", level: 3 },
  { id: "no-gap-rule", title: "2.3. The Strict No-Gap Rule", level: 3 },
  { id: "route-precedence", title: "2.4. Precedence & Branch Backtracking", level: 3 },
  { id: "route-props", title: "3. Route Parameters & Validation", level: 2 },
  { id: "params-injection", title: "3.1. Dynamic Params Prop Injection", level: 3 },
  { id: "validate-params", title: "3.2. Route Validation (validateParams)", level: 3 },
  { id: "query-params", title: "3.3. Query Parameters Access", level: 3 },
  { id: "layouts-special-files", title: "4. Layouts & Special Files", level: 2 },
  { id: "root-layout", title: "4.1. Root Layout (src/layout.tsx)", level: 3 },
  { id: "nested-layouts", title: "4.2. Nested Layouts (layout.tsx)", level: 3 },
  { id: "layout-flags", title: "4.3. Layout Control Flags (reset_layout, no_layout)", level: 3 },
  { id: "error-handling", title: "4.4. Error Pages (error.tsx)", level: 3 },
  { id: "not-found-pages", title: "4.5. Custom 404 Pages (not_found.tsx)", level: 3 },
  { id: "route-organization", title: "5. Route Organization & Parallel Slots", level: 2 },
  { id: "route-groups", title: "5.1. Route Groups (folder)", level: 3 },
  { id: "private-folders", title: "5.2. Escaping Route & Bundler Scanning (_folder)", level: 3 },
  { id: "parallel-routes", title: "5.3. Parallel Routes & Slots (@slot)", level: 3 },
  { id: "parallel-slot-patterns", title: "5.4. Deep Dive: Parallel Slot Patterns (vs. Next.js)", level: 3 },
  { id: "error-containment", title: "5.5. Slot Error Containment Architecture", level: 3 },
];

export default function Page() {
  return (
    <div className="flex-1 flex flex-col xl:flex-row w-full max-w-[100vw]">
      <title>Routing & Layouts | Dinou Docs</title>
      <meta
        name="description"
        content="Master Dinou's file-system router: root and nested layouts, parallel slots with error isolation, route parameters, and layout control flags."
      />
      <link rel="canonical" href="https://dinou.dev/docs/routing" />

      <main className="flex-1 py-6 lg:py-8 w-full min-w-0">
        <div className="container max-w-4xl px-4 md:px-6 mx-auto">
          {/* Header */}
          <div className="mb-8 space-y-4">
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="font-mono text-xs text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-900"
              >
                File-System Architecture
              </Badge>
              <Badge variant="outline" className="font-mono text-xs">
                Dinou Complete Guide
              </Badge>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Routing &amp; Layouts
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Master Dinou&apos;s file-system router: root and nested layouts, parallel slots with error isolation, route parameters, and layout control flags.
            </p>

            {/* Type-Safe Routing Callout */}
            <div className="not-prose rounded-xl border border-blue-500/20 bg-blue-50/50 dark:bg-blue-950/20 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 my-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Looking for Type-Safe Routing?
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Dinou provides zero-boilerplate contextual <code>&quot;./dinou&quot;</code> modules with auto-inferred <code>PageProps</code>, <code>LayoutProps</code> (including <code>@slots</code>), <code>NotFoundProps</code>, and compile-time validated <code>&lt;Link&gt;</code> navigation.
                  </p>
                </div>
              </div>
              <Link
                href="/docs/type-safe-routing"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline shrink-0"
              >
                <span>Type-Safe Guide</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none w-full break-words space-y-12">
            {/* Section 1: Overview */}
            <section id="overview" className="scroll-mt-20">
              <h2 className="text-2xl font-bold tracking-tight border-b pb-2 mb-4">
                1. Overview &amp; Directory Conventions
              </h2>
              <p>
                Every public route in Dinou maps directly to a folder inside <code>src/</code> containing an entrypoint file (<code>page.tsx</code>, <code>page.jsx</code>, <code>page.ts</code>, or <code>page.js</code>). By default, pages are React Server Components (RSC) rendered natively on the server with zero client bundle overhead.
              </p>

              <div id="core-conventions" className="scroll-mt-20 space-y-4 mt-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <FolderTree className="h-5 w-5 text-blue-500" />
                  1.1. Core File Conventions
                </h3>
                <div className="not-prose bg-muted/50 rounded-xl p-5 border border-border flex items-center gap-5">
                  <div className="font-mono text-xs sm:text-sm space-y-2 text-slate-800 dark:text-slate-200">
                    <div>
                      <code>src/page.tsx</code> &rarr;{" "}
                      <span className="text-blue-600 dark:text-blue-400 font-bold">/</span>
                    </div>
                    <div>
                      <code>src/blog/page.tsx</code> &rarr;{" "}
                      <span className="text-blue-600 dark:text-blue-400 font-bold">/blog</span>
                    </div>
                    <div>
                      <code>src/blog/[slug]/page.tsx</code> &rarr;{" "}
                      <span className="text-blue-600 dark:text-blue-400 font-bold">/blog/hello-world</span>
                    </div>
                    <div>
                      <code>src/dashboard/settings/page.tsx</code> &rarr;{" "}
                      <span className="text-blue-600 dark:text-blue-400 font-bold">/dashboard/settings</span>
                    </div>
                  </div>
                </div>
              </div>

              <div id="route-resolution" className="scroll-mt-20 mt-8 space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Compass className="h-5 w-5 text-indigo-500" />
                  1.2. In-Memory Route Resolution
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  You never write central routing tables or configure URL maps manually. The folder structure inside <code>src/</code> is your single source of truth.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  When a request arrives (for example, <code>/blog/hello-world</code>), Dinou matches it entirely in memory:
                </p>
                <ul className="text-xs sm:text-sm text-muted-foreground space-y-1.5 list-disc pl-5 leading-relaxed">
                  <li>
                    <strong>Instant matching:</strong> Directly locates <code>src/blog/[slug]/page.tsx</code> in memory with zero subprocess overhead or disk I/O latency.
                  </li>
                  <li>
                    <strong>Parameter extraction:</strong> Automatically parses dynamic segments into typed <code>params</code> (e.g. <code>&#123; slug: &quot;hello-world&quot; &#125;</code>).
                  </li>
                  <li>
                    <strong>Layout nesting:</strong> Automatically wraps the page inside its parent layouts (<code>src/layout.tsx</code> &rarr; <code>src/blog/layout.tsx</code>).
                  </li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  You can use <code>.tsx</code>, <code>.ts</code>, <code>.jsx</code>, or <code>.js</code> interchangeably across all pages and layouts.
                </p>
              </div>
            </section>

            {/* Section 2: Route Types & Pattern Matching */}
            <section id="route-types" className="scroll-mt-20">
              <h2 className="text-2xl font-bold tracking-tight border-b pb-2 mb-4">
                2. Route Types &amp; Pattern Matching
              </h2>
              <p>
                Dinou provides expressive pattern matching for static, dynamic, optional, and catch-all URL segments:
              </p>

              <div id="static-dynamic" className="scroll-mt-20 mt-6 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Route className="h-5 w-5 text-cyan-500" />
                  2.1. Static &amp; Dynamic Segments
                </h3>

                <div className="not-prose overflow-x-auto rounded-xl border border-border shadow-sm">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-muted text-muted-foreground font-medium text-xs uppercase tracking-wider">
                      <tr>
                        <th className="p-3.5">Pattern</th>
                        <th className="p-3.5">Folder Structure</th>
                        <th className="p-3.5">URL Match Example</th>
                        <th className="p-3.5">Parsed <code>params</code></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-card text-xs sm:text-sm">
                      <tr>
                        <td className="p-3.5 font-semibold">Static</td>
                        <td className="p-3.5 font-mono text-xs">src/about/page.tsx</td>
                        <td className="p-3.5 font-mono text-xs">/about</td>
                        <td className="p-3.5 font-mono text-xs text-muted-foreground"><code>&#123;&#125;</code></td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold">Dynamic</td>
                        <td className="p-3.5 font-mono text-xs">src/blog/[slug]/page.tsx</td>
                        <td className="p-3.5 font-mono text-xs">/blog/hello</td>
                        <td className="p-3.5 font-mono text-xs text-blue-600 dark:text-blue-400"><code>&#123; slug: &quot;hello&quot; &#125;</code></td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold">Optional Single</td>
                        <td className="p-3.5 font-mono text-xs">src/shop/[[category]]/page.tsx</td>
                        <td className="p-3.5 font-mono text-xs">
                          <div className="space-y-1.5">
                            <div>/shop</div>
                            <div>/shop/shoes</div>
                          </div>
                        </td>
                        <td className="p-3.5 font-mono text-xs text-blue-600 dark:text-blue-400">
                          <div className="space-y-1.5">
                            <div><code>&#123; category: undefined &#125;</code></div>
                            <div><code>&#123; category: &quot;shoes&quot; &#125;</code></div>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div id="catch-all" className="scroll-mt-20 mt-8 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Layers className="h-5 w-5 text-purple-500" />
                  2.2. Catch-All &amp; Optional Catch-All
                </h3>

                <div className="not-prose overflow-x-auto rounded-xl border border-border shadow-sm">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-muted text-muted-foreground font-medium text-xs uppercase tracking-wider">
                      <tr>
                        <th className="p-3.5">Pattern</th>
                        <th className="p-3.5">Folder Structure</th>
                        <th className="p-3.5">URL Match Example</th>
                        <th className="p-3.5">Parsed <code>params</code></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-card text-xs sm:text-sm">
                      <tr>
                        <td className="p-3.5 font-semibold">Catch-all (Required)</td>
                        <td className="p-3.5 font-mono text-xs">src/docs/[...slug]/page.tsx</td>
                        <td className="p-3.5 font-mono text-xs">/docs/routing/params</td>
                        <td className="p-3.5 font-mono text-xs text-purple-600 dark:text-purple-400"><code>&#123; slug: [&quot;routing&quot;, &quot;params&quot;] &#125;</code></td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold">Optional Catch-all</td>
                        <td className="p-3.5 font-mono text-xs">src/docs/[[...slug]]/page.tsx</td>
                        <td className="p-3.5 font-mono text-xs">
                          <div className="space-y-1.5">
                            <div>/docs</div>
                            <div>/docs/a/b</div>
                          </div>
                        </td>
                        <td className="p-3.5 font-mono text-xs text-purple-600 dark:text-purple-400">
                          <div className="space-y-1.5">
                            <div><code>&#123; slug: [] &#125;</code></div>
                            <div><code>&#123; slug: [&quot;a&quot;, &quot;b&quot;] &#125;</code></div>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-sm text-muted-foreground">
                  Catch-all segments (<code>[...slug]</code>) consume remaining path segments into a string array. While they are most commonly used as the terminal segment of a route, Dinou&apos;s route matcher also supports <strong>backtracking</strong> over <code>[[param]]</code>, <code>[...param]</code>, and <code>[[...param]]</code> directories when more specific descendant routes exist beneath them (for example, <code>src/docs/[...section]/view/page.tsx</code> or <code>src/opt/[[locale]]/about/page.tsx</code>). Dynamic parameters and <code>&lt;DinouCacheSlot&gt;</code> IDs also support Unicode characters, spaces, and percent-encoded URL segments canonically across SSG, ISG, RSC, and client navigation.
                </p>
              </div>

              <div id="no-gap-rule" className="scroll-mt-20 mt-8 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  2.3. The Strict No-Gap Rule
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Dinou enforces a strict <strong>No-Gap Rule</strong> when resolving nested optional segments such as <code>/inventory/[[warehouse]]/[[aisle]]</code>:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose my-4 min-w-0">
                  <Card className="border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/20 min-w-0">
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-sm">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Allowed: Trailing Omission</span>
                      </div>
                    </CardHeader>
                    <CardContent className="text-xs space-y-2">
                      <p className="text-muted-foreground">
                        You can omit optional segments only if they are omitted from the <strong>tail end</strong> of the URL:
                      </p>
                      <div className="font-mono bg-background/80 p-2.5 rounded-lg border text-xs">
                        /inventory/main/a1 ✅ (both provided)<br />
                        /inventory/main ✅ (aisle omitted)<br />
                        /inventory ✅ (both omitted)
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-rose-500/30 bg-rose-50/40 dark:bg-rose-950/20 min-w-0">
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-semibold text-sm">
                        <XCircle className="h-4 w-4" />
                        <span>Forbidden: Intercalated Gaps</span>
                      </div>
                    </CardHeader>
                    <CardContent className="text-xs space-y-2">
                      <p className="text-muted-foreground">
                        You cannot omit an earlier optional parameter while setting a later one:
                      </p>
                      <div className="font-mono bg-background/80 p-2.5 rounded-lg border text-xs">
                        /inventory//a1 ❌ (empty gap)<br />
                        (Skip warehouse, set aisle: ambiguous URL structure)
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div id="route-precedence" className="scroll-mt-20 mt-8 space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Compass className="h-5 w-5 text-blue-500" />
                  2.4. Precedence &amp; Deterministic Branch Backtracking
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  When multiple sibling folders could match a URL segment, Dinou evaluates candidates in a strict, deterministic specificity order:
                </p>
                <div className="not-prose p-3.5 rounded-xl border border-border bg-muted/40 font-mono text-xs sm:text-sm text-center text-slate-800 dark:text-slate-200">
                  <span className="font-bold text-blue-600 dark:text-blue-400">Static</span> &gt;{" "}
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">[param]</span> &gt;{" "}
                  <span className="font-bold text-cyan-600 dark:text-cyan-400">[[param]]</span> &gt;{" "}
                  <span className="font-bold text-purple-600 dark:text-purple-400">[...param]</span> &gt;{" "}
                  <span className="font-bold text-amber-600 dark:text-amber-400">[[...param]]</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Crucially, Dinou performs <strong>full multi-branch backtracking</strong> across route trees and <code>(group)</code> folders. For example, if both <code>src/en/contact/page.tsx</code> and <code>src/[lang]/about/page.tsx</code> exist, a request to <code>/en/about</code> checks the higher-priority static <code>src/en/</code> branch first, sees no <code>about</code> child there, and cleanly backtracks to match <code>src/[lang]/about/page.tsx</code> with <code>&#123; lang: &quot;en&quot; &#125;</code> instead of returning a false 404.
                </p>
              </div>
            </section>

            {/* Section 3: Route Parameters & Validation */}
            <section id="route-props" className="scroll-mt-20">
              <h2 className="text-2xl font-bold tracking-tight border-b pb-2 mb-4">
                3. Route Parameters &amp; Validation
              </h2>
              <p>
                Dinou provides a clean, unified data contract. Route parameters are extracted from the URL and injected directly into components and server functions.
              </p>

              <div id="params-injection" className="scroll-mt-20 mt-6 space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <FileCode className="h-5 w-5 text-blue-500" />
                  3.1. Dynamic Params Prop Injection
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Every route and <code>@slot</code> directory can import zero-boilerplate segment types directly from its auto-generated contextual <code>&quot;./dinou&quot;</code> module (or import explicit pattern generics from <code>&quot;dinou&quot;</code>):
                </p>
                <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-5">
                  <li><code>page.tsx</code> components: <code>Page(&#123; params &#125;: PageProps)</code> (or <code>PageProps&lt;&#123; post: Post &#125;&gt;</code> with server props)</li>
                  <li><code>layout.tsx</code> components: <code>Layout(&#123; params, children &#125;: LayoutProps)</code> (auto-includes sibling <code>@slots</code>)</li>
                  <li><code>error.tsx</code> boundaries: <code>Error(&#123; error, params &#125;: ErrorProps)</code></li>
                  <li><code>not_found.tsx</code> 404 boundaries: <code>NotFound(&#123; params &#125;: NotFoundProps)</code></li>
                  <li>Parallel slot pages (<code>@slot/page.tsx</code>): <code>SlotPage(&#123; params &#125;: SlotProps)</code></li>
                  <li>Server data fetching: <code>getProps(params: RouteParams)</code> (or <code>PageFunctions</code> / <code>LayoutFunctions</code>) in <code>page_functions.ts</code> / <code>layout_functions.ts</code></li>
                </ul>

                <TabbedCodeBlock
                  defaultTab="contextual"
                  tabs={[
                    {
                      id: "contextual",
                      label: 'Contextual "./dinou" (Recommended)',
                      language: "tsx",
                      code: `// src/blog/[slug]/page.tsx
import type { PageProps } from "./dinou";

interface PostData {
  post?: { title: string; content: string };
}

export default function BlogPost({ params, post }: PageProps<PostData>) {
  // ✅ params.slug is auto-inferred as string with zero route string literals!
  return (
    <article className="p-6">
      <h1 className="text-2xl font-bold">{post?.title ?? params.slug}</h1>
      <p className="mt-2 text-muted-foreground">{post?.content}</p>
    </article>
  );
}`,
                    },
                    {
                      id: "explicit",
                      label: 'Explicit Pattern ("dinou")',
                      language: "tsx",
                      code: `// src/blog/[slug]/page.tsx
import type { PageProps } from "dinou";

interface PostData {
  post?: { title: string; content: string };
}

export default function BlogPost({
  params,
  post,
}: PageProps<"/blog/[slug]", PostData>) {
  // ✅ Equivalent explicit route pattern generic from "dinou"
  return (
    <article className="p-6">
      <h1 className="text-2xl font-bold">{post?.title ?? params.slug}</h1>
      <p className="mt-2 text-muted-foreground">{post?.content}</p>
    </article>
  );
}`,
                    },
                  ]}
                />

                <Alert className="not-prose mt-4">
                  <AlertCircle className="h-4 w-4 text-indigo-500" />
                  <AlertTitle>Strict Signature Rule</AlertTitle>
                  <AlertDescription className="text-xs text-muted-foreground mt-1">
                    In <code>page_functions.ts</code> and <code>layout_functions.ts</code>, Dinou passes the parameters dictionary directly as the <strong>first argument</strong>: use <code>getProps(params)</code> and <code>validateParams(params)</code> (do <strong>not</strong> write <code>getProps(&#123; params &#125;)</code>). However, in React components (<code>page.tsx</code>, <code>layout.tsx</code>, <code>error.tsx</code>, <code>not_found.tsx</code>, <code>@slot/page.tsx</code>), <code>params</code> is passed as a component prop: <code>export default function Page(&#123; params &#125;)</code>.
                  </AlertDescription>
                </Alert>
              </div>

              <div id="validate-params" className="scroll-mt-20 mt-8 space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-emerald-500" />
                  3.2. Route Validation (validateParams)
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Exporting a <code>validateParams(params)</code> function from <code>page_functions.ts</code> or <code>layout_functions.ts</code> lets you enforce semantic validation rules in strict <strong>root-to-child order</strong> (ancestor layouts before child pages) before data fetching, rendering, or even serving cached HTML/RSC payloads. Returning <code>false</code> (or a Promise resolving to <code>false</code>) immediately vetoes the request and issues a clean 404 response:
                </p>

                <CodeBlock language="typescript" containerClassName="w-full rounded-lg mt-2">
                  {`// src/product/[id]/page_functions.ts
import type { RouteParams } from "./dinou";

export function validateParams(params: RouteParams) {
  // Ensure the product ID is strictly numeric; otherwise render 404
  return /^\\d+$/.test(params.id);
}

export async function getProps(params: RouteParams) {
  // Only called if validateParams returned true
  const product = await db.products.findById(params.id);
  return { product };
}`}
                </CodeBlock>
                <div className="rounded-xl border border-border/80 bg-muted/30 p-3.5 space-y-2 text-xs text-muted-foreground mt-3">
                  <div className="font-semibold text-foreground">
                    Guaranteed behavior across all rendering &amp; navigation modes:
                  </div>
                  <ul className="space-y-1.5 list-disc pl-4 leading-relaxed">
                    <li>
                      <strong>Dynamic SSR &amp; SPA RSC Navigation:</strong> Returns an instant 404 on both hard HTML loads and client-side SPA fetches (<code>/____rsc_page____/*</code>, <code>/____rsc_layout____/*</code>) without running <code>getProps</code> or serving stale cached payloads.
                    </li>
                    <li>
                      <strong>Incremental Static Generation (ISG / ISR):</strong> Prevents invalid URLs from triggering on-demand page generation or polluting edge caches with broken pages. (To disable on-demand ISG entirely and serve <em>only</em> paths returned by <code>getStaticPaths</code>, set <code>allowISG = false</code> in the segment or globally in <code>dinou.config.ts</code>—see{" "}
                      <Link href="/docs/page-functions" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                        Page &amp; Layout Functions
                      </Link>
                      .)
                    </li>
                    <li>
                      <strong>Static Site Exports (SSG):</strong> Only valid parameter combinations generate HTML files during <code>dinou export-static</code>.
                    </li>
                  </ul>
                </div>
              </div>

              <div id="query-params" className="scroll-mt-20 mt-8 space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Compass className="h-5 w-5 text-emerald-500" />
                  3.3. Query Parameters Access
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Query parameters (e.g. <code>?search=react&amp;sort=asc</code>) are deliberately isolated from static route matching to preserve edge cache stability. In Dinou, <code>useSearchParams()</code> is a <strong>universal hook</strong> that works seamlessly in <strong>both Server Components and Client Components</strong>:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose mt-3 min-w-0">
                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-card min-w-0">
                    <div className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 mb-1">
                      Universal: Server &amp; Client Components
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">
                      Use <code>useSearchParams()</code> anywhere. It returns a standard Web <code>URLSearchParams</code> instance:
                    </p>
                    <CodeBlock language="tsx" containerClassName="w-full rounded-lg">
                      {`import { useSearchParams } from "./dinou";

// Works in Server Components & "use client" components!
export default function SearchPage() {
  const searchParams = useSearchParams();
  const q = searchParams.get("search") ?? "";
  return <div>Search: {q}</div>;
}`}
                    </CodeBlock>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-card min-w-0">
                    <div className="text-xs font-mono font-semibold text-purple-600 dark:text-purple-400 mb-1">
                      page_functions.ts &amp; Server Functions
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">
                      Outside React components (where hooks cannot run), access the active query synchronously via <code>getContext().req.query</code>:
                    </p>
                    <TabbedCodeBlock
                      defaultTab="page-functions"
                      tabs={[
                        {
                          id: "page-functions",
                          label: "page_functions.ts",
                          language: "tsx",
                          code: `import { getContext } from "dinou"; // also in "./dinou", "dinou/server", "dinou/config"

// src/search/page_functions.ts
// getContext() always returns RequestContextStore (never null/undefined)
export async function getProps() {
  const ctx = getContext();
  const search = ctx.req.query.search;
  return { search };
}`,
                        },
                        {
                          id: "server-functions",
                          label: 'Server Functions ("use server")',
                          language: "tsx",
                          code: `"use server"; // Declared at the top of the file

import { getContext } from "dinou";

// src/actions/items.ts
export async function filterItems() {
  const ctx = getContext();
  const search = ctx.req.query.search;
  return db.items.find({ q: search });
}`,
                        },
                      ]}
                    />
                  </div>
                </div>

                <Alert className="not-prose mt-4 border-emerald-500/20 bg-emerald-50/40 dark:bg-emerald-950/20">
                  <Info className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <AlertTitle className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Static Optimization: Client vs. Server <code>useSearchParams()</code>
                  </AlertTitle>
                  <AlertDescription className="text-xs text-muted-foreground leading-relaxed mt-1">
                    Calling <code>useSearchParams()</code> inside a <strong>Server Component</strong> (or reading <code>getContext().req.query</code> on the server) opts that route into <strong>Dynamic SSR</strong>. Calling <code>useSearchParams()</code> inside a <strong>Client Component (<code>&quot;use client&quot;</code>)</strong> preserves <strong>SSG, ISR, PPR, and <code>dinou export-static</code></strong> without dynamic bailout—hydrating cleanly with an empty <code>URLSearchParams</code> first and immediately syncing live <code>window.location.search</code> on the client with zero hydration mismatch.
                  </AlertDescription>
                </Alert>
              </div>
            </section>

            {/* Section 4: Layouts & Special Files */}
            <section id="layouts-special-files" className="scroll-mt-20">
              <h2 className="text-2xl font-bold tracking-tight border-b pb-2 mb-4">
                4. Layouts &amp; Special Files
              </h2>
              <p>
                Dinou provides special files that cascade down the directory hierarchy. They allow you to define the root document shell, compose nested layouts that preserve client state across navigations, isolate runtime errors, and break out of layout hierarchies using control flags.
              </p>

              <div id="root-layout" className="scroll-mt-20 mt-6 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Layers className="h-5 w-5 text-indigo-500" />
                  4.1. Root Layout (src/layout.tsx)
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The top-level <code>src/layout.tsx</code> file is the <strong>Root Layout</strong> of your application. It is responsible for rendering the outer HTML document shell (<code>&lt;html&gt;</code>, <code>&lt;head&gt;</code>, and <code>&lt;body&gt;</code>), importing global stylesheets or fonts, and wrapping all child routes and nested layouts (unless explicitly bypassed with <code>reset_layout</code> or <code>no_layout</code>, or partitioned into multiple root layouts via <a href="#route-groups">Route Groups</a>):
                </p>

                <CodeBlock language="tsx" containerClassName="w-full rounded-lg">
                  {`// src/layout.tsx
import type { LayoutProps } from "./dinou";
import "./globals.css";

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="/styles.css" precedence="default" />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}`}
                </CodeBlock>
              </div>

              <div id="nested-layouts" className="scroll-mt-20 mt-8 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Layers className="h-5 w-5 text-blue-500" />
                  4.2. Nested Layouts (layout.tsx)
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Placing a <code>layout.tsx</code> file inside any route directory (e.g. <code>src/dashboard/[teamId]/layout.tsx</code>) creates a <strong>nested layout</strong> that wraps all child pages and deeper sub-layouts in that subtree. Unlike the root layout, nested layouts do not include <code>&lt;html&gt;</code> or <code>&lt;body&gt;</code> tags—they mount directly inside their parent layout&apos;s <code>&#123;children&#125;</code> slot.
                </p>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  On client navigation between sibling pages, parent layouts preserve their React state, input fields, scroll position, and DOM tree without re-mounting. With <code>LayoutProps</code> from <code>&quot;./dinou&quot;</code>, each layout automatically receives <code>children</code>, strongly typed cumulative <code>params</code>, auto-inferred sibling parallel slots (e.g. <code>@sidebar</code> &rarr; <code>sidebar?: ReactNode</code>), and any custom server props passed via <code>LayoutProps&lt;TProps&gt;</code> from an optional companion <code>layout_functions.ts</code> file:
                </p>

                <CodeBlock language="tsx" containerClassName="w-full rounded-lg">
                  {`// src/dashboard/[teamId]/layout.tsx
import type { LayoutProps } from "./dinou";

export default function DashboardLayout({
  children,
  params,
  sidebar,
}: LayoutProps) {
  // ✅ params.teamId (string) & sidebar?: ReactNode (@sidebar) are auto-inferred!
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r p-4">{sidebar}</aside>
      <main className="flex-1 p-6">
        <h1 className="text-xl font-bold">Team: {params.teamId}</h1>
        {children}
      </main>
    </div>
  );
}`}
                </CodeBlock>

                <Alert className="not-prose border-indigo-500/20 bg-indigo-50/40 dark:bg-indigo-950/20">
                  <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  <AlertTitle className="text-indigo-700 dark:text-indigo-300 font-bold text-xs">
                    Independent Layout Data Fetching &amp; Caching (layout_functions.ts)
                  </AlertTitle>
                  <AlertDescription className="text-xs text-muted-foreground leading-relaxed mt-1">
                    Both root and nested layouts can pair with a companion <code>layout_functions.ts</code> file for server data fetching (<code>getProps</code>), independent ISR lifetimes (<code>revalidate</code>), segment-isolated <code>ppr</code>, build-time path generation (<code>getStaticPaths</code> across <code>[p]</code>, <code>[[p]]</code>, <code>[...s]</code>, <code>[[...s]]</code>), <code>allowISG</code> / <code>validateParams</code> guards, cache tags (<code>getCacheTags</code>), and O(1) surgical revalidation via <code>revalidateLayout()</code>. See{" "}
                    <Link href="/docs/page-functions" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                      Page &amp; Layout Functions
                    </Link>{" "}
                    and{" "}
                    <Link href="/docs/3d-segmentation#horizontal-segmentation" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                      3D Segmentation (Horizontal Axis)
                    </Link>{" "}
                    for details.
                  </AlertDescription>
                </Alert>
              </div>

              <div id="layout-flags" className="scroll-mt-20 mt-8 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Flag className="h-5 w-5 text-amber-500" />
                  4.3. Layout Control Flags (reset_layout, no_layout)
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Dinou allows you to break out of the nested layout hierarchy using <strong>empty flag files</strong> (files without extensions) placed in the route directory:
                </p>

                <div className="not-prose overflow-x-auto rounded-xl border border-border shadow-sm mt-3">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-muted text-muted-foreground font-medium text-xs uppercase tracking-wider">
                      <tr>
                        <th className="p-3.5">Flag File</th>
                        <th className="p-3.5">Applies To</th>
                        <th className="p-3.5">Architectural Effect</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-card text-xs sm:text-sm">
                      <tr>
                        <td className="p-3.5 font-mono font-bold text-blue-600 dark:text-blue-400">reset_layout</td>
                        <td className="p-3.5 font-mono text-xs">layout.tsx</td>
                        <td className="p-3.5 text-muted-foreground leading-relaxed">
                          Resets the layout tree. This layout becomes the new root layout, completely ignoring all parent layouts (including <code>src/layout.tsx</code>). Perfect for marketing landing pages, auth portals, or white-label multi-tenant storefronts paired with <Link href="/docs/plugins#url-rewrites" className="text-blue-500 hover:underline font-medium"><code>context.rewrite()</code></Link> (e.g. <code>src/storefront/[shop]/reset_layout</code>).
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-mono font-bold text-purple-600 dark:text-purple-400">no_layout</td>
                        <td className="p-3.5 font-mono text-xs">
                          <div className="space-y-0.5">
                            <div>page.tsx</div>
                            <div>not_found.tsx</div>
                            <div>error.tsx</div>
                          </div>
                        </td>
                        <td className="p-3.5 text-muted-foreground leading-relaxed">
                          Bypasses all layouts entirely across the route. The page, custom 404, and error boundary render raw without any parent layout wrappers (ideal for embeddable widgets, checkout modals, or pure HTML canvas views—also fully supported as a <code>context.rewrite()</code> target across SSR and soft SPA navigation).
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-mono font-bold text-rose-600 dark:text-rose-400">no_layout_error</td>
                        <td className="p-3.5 font-mono text-xs">error.tsx</td>
                        <td className="p-3.5 text-muted-foreground leading-relaxed">
                          Granular override: prevents parent layouts from wrapping the error boundary UI only, while preserving layouts for the regular page.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-mono font-bold text-amber-600 dark:text-amber-400">no_layout_not_found</td>
                        <td className="p-3.5 font-mono text-xs">not_found.tsx</td>
                        <td className="p-3.5 text-muted-foreground leading-relaxed">
                          Granular override: prevents parent layouts from wrapping the custom 404 page only, while preserving layouts for the regular page.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="p-4 rounded-xl border border-blue-500/20 bg-blue-50/30 dark:bg-blue-950/20 not-prose mt-3">
                  <div className="font-semibold text-xs text-blue-700 dark:text-blue-300 mb-1">
                    Example: Standalone Landing Page
                  </div>
                  <div className="font-mono text-xs text-muted-foreground">
                    src/landing/layout.tsx<br />
                    src/landing/reset_layout (empty file)<br />
                    src/landing/page.tsx<br />
                    &rarr; The landing page ignores the root <code>src/layout.tsx</code> header and navigation bar.
                  </div>
                </div>
              </div>

              <div id="error-handling" className="scroll-mt-20 mt-8 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5 text-rose-500" />
                  4.4. Error Pages (error.tsx)
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Create an <code>error.tsx</code> file in any route directory to catch and isolate runtime errors locally. If an exception occurs in a child component, Dinou bubbles up to the closest <code>error.tsx</code>, rendering it while keeping all parent layouts interactive—and <strong>preserving cached static/PPR ancestor layouts without re-executing them</strong>. When <code>error.tsx</code> is a Client Component (<code>&quot;use client&quot;</code>), Dinou automatically injects a <strong><code>reset()</code></strong> recovery callback that evicts the failed route/layout from the client router cache and retries rendering cleanly. You can even render <code>&lt;DinouCacheSlot&gt;</code> fragments inside <code>error.tsx</code>.
                </p>

                <TabbedCodeBlock
                  tabs={[
                    {
                      id: "contextual-error-props",
                      label: 'Contextual "./dinou" (Recommended)',
                      language: "tsx",
                      code: `// src/dashboard/[teamId]/error.tsx
"use client";

import type { ErrorProps } from "./dinou";

// Auto-infers params.teamId, error.digest, and the injected reset() recovery callback
export default function DashboardError({ error, params, reset }: ErrorProps) {
  return (
    <div className="p-6 rounded-xl border border-rose-500/20 bg-rose-50/20 space-y-3">
      <h3 className="text-rose-600 font-bold">Failed to load team {params.teamId}</h3>
      <p className="text-xs text-muted-foreground">{error.message}</p>
      {error.digest && (
        <p className="text-[11px] font-mono text-muted-foreground">
          Reference ID: {error.digest}
        </p>
      )}
      {reset && (
        <button
          type="button"
          onClick={reset}
          className="px-3 py-1.5 text-xs font-medium rounded-md bg-rose-600 text-white hover:bg-rose-700"
        >
          Try Again
        </button>
      )}
      {error.stack && (
        <pre className="mt-3 p-3 bg-slate-900 text-slate-100 rounded text-xs overflow-auto">
          {error.stack}
        </pre>
      )}
    </div>
  );
}`,
                    },
                    {
                      id: "explicit-error-props",
                      label: 'Explicit Pattern ("dinou")',
                      language: "tsx",
                      code: `// src/dashboard/[teamId]/error.tsx
"use client";

import type { ErrorProps } from "dinou";

// Explicit segment pattern generic (supports page, intermediate, and @slot boundaries)
export default function DashboardError({
  error,
  params,
  reset,
}: ErrorProps<"/dashboard/[teamId]">) {
  return (
    <div className="p-6 rounded-xl border border-rose-500/20 bg-rose-50/20 space-y-3">
      <h3 className="text-rose-600 font-bold">Failed to load team {params.teamId}</h3>
      <p className="text-xs text-muted-foreground">{error.message}</p>
      {error.digest && (
        <p className="text-[11px] font-mono text-muted-foreground">
          Reference ID: {error.digest}
        </p>
      )}
      {reset && (
        <button type="button" onClick={reset} className="btn-primary text-xs">
          Try Again
        </button>
      )}
    </div>
  );
}`,
                    },
                    {
                      id: "inline-errorparams",
                      label: "Inline ErrorParams",
                      language: "tsx",
                      code: `// src/dashboard/[teamId]/error.tsx
"use client";

import type { ErrorParams } from "dinou";

// Alternative: inline typing using the ErrorParams utility
export default function DashboardError({
  error,
  params,
  reset,
}: {
  error: Error & { digest?: string };
  params: ErrorParams<"/dashboard/[teamId]">;
  reset?: () => void;
}) {
  return (
    <div className="p-6 rounded-xl border border-rose-500/20 bg-rose-50/20 space-y-3">
      <h3 className="text-rose-600 font-bold">Failed to load team {params.teamId}</h3>
      <p className="text-xs text-muted-foreground">{error.message}</p>
      {reset && (
        <button type="button" onClick={reset} className="btn-primary text-xs">
          Try Again
        </button>
      )}
    </div>
  );
}`,
                    },
                  ]}
                />

                <p className="text-xs text-muted-foreground">
                  <strong>Production Security &amp; Hydration Parity:</strong> In production deployments (<code>NODE_ENV=production</code>), Dinou automatically strips <code>error.stack</code> and redacts untrusted <code>error.message</code> values to prevent internal file paths or database details from leaking. Intentional server errors carrying a non-empty <code>error.digest</code> (or <code>error.expose = true</code>) preserve their message and propagate <code>error.digest</code> seamlessly from SSR through client hydration with zero React <code>#418</code> mismatches.
                </p>
              </div>

              <div id="not-found-pages" className="scroll-mt-20 mt-8 space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Ghost className="h-5 w-5 text-amber-500" />
                  4.5. Custom 404 Pages (not_found.tsx)
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Define custom 404 views by placing <code>not_found.tsx</code> in any route or intermediate directory (with or without a sibling <code>page.tsx</code>). When an unmatched URL segment is requested or <code>validateParams</code> / <code>allowISG: false</code> rejects a request, Dinou bubbles up to render the closest <code>not_found.tsx</code> template inside its enclosing layout—reusing cached static/PPR ancestor layouts without re-executing healthy ancestor layouts.
                </p>

                <TabbedCodeBlock
                  tabs={[
                    {
                      id: "scoped-404",
                      label: "Scoped 404 (Dynamic Route)",
                      language: "tsx",
                      code: `// src/blog/[slug]/not_found.tsx (Scoped to /blog/[slug])
import { Link, type NotFoundProps } from "./dinou";

// Automatically types params.slug as string
export default function NotFound({ params }: NotFoundProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <h2 className="text-3xl font-bold">404 - Article Not Found</h2>
      <p className="mt-2 text-muted-foreground">
        The article "{params.slug}" could not be located.
      </p>
      <Link
        href="/"
        className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm"
      >
        Back to Home
      </Link>
    </div>
  );
}`,
                    },
                    {
                      id: "global-404",
                      label: "Global Root 404 (src/not_found.tsx)",
                      language: "tsx",
                      code: `// src/not_found.tsx (Global Root Fallback)
import { Link, type NotFoundProps } from "./dinou";

// Root NotFoundProps strictly ensures no dynamic params are accidentally accessed
export default function GlobalNotFound(_props: NotFoundProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <h2 className="text-3xl font-bold">404 - Page Not Found</h2>
      <p className="mt-2 text-muted-foreground">
        The requested page does not exist on this server.
      </p>
      <Link
        href="/"
        className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm"
      >
        Back to Home
      </Link>
    </div>
  );
}`,
                    },
                    {
                      id: "server-props-404",
                      label: "With Server Props (page_functions.ts)",
                      language: "tsx",
                      code: `// 1. Sibling server contract: src/blog/[slug]/page_functions.ts
import type { RouteParams } from "./dinou";

export async function getProps(params: RouteParams) {
  const suggestions = await db.posts.findMany({ take: 3 });
  return { suggestions };
}

// 2. 404 Page: src/blog/[slug]/not_found.tsx
import { Link, type NotFoundProps } from "./dinou";

interface SuggestionsData {
  suggestions: { id: string; title: string; slug: string }[];
}

export default function NotFound({
  params,
  suggestions,
}: NotFoundProps<SuggestionsData>) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <h2 className="text-3xl font-bold">404 - Article Not Found</h2>
      <p className="mt-2 text-muted-foreground">
        Could not find "{params.slug}". Here are some recommended articles:
      </p>
      {suggestions && (
        <ul className="mt-4 space-y-1">
          {suggestions.map((item) => (
            <li key={item.id}>
              <Link
                href="/blog/[slug]"
                params={{ slug: item.slug }}
                className="text-primary hover:underline text-sm font-medium"
              >
                &rarr; {item.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}`,
                    },
                  ]}
                />

                <p className="text-xs text-muted-foreground">
                  Importing <code>NotFoundProps</code> from <code>&quot;./dinou&quot;</code> automatically binds the cumulative parameters for that directory (including intermediate folders without a sibling <code>page.tsx</code>). Alternatively, you can import <code>NotFoundProps</code> from <code>&quot;dinou&quot;</code> and pass the explicit pattern generic (e.g. <code>NotFoundProps&lt;&quot;/blog/[slug]&quot;&gt;</code> or <code>NotFoundProps&lt;&quot;/&quot;&gt;</code>).
                </p>

                <Alert className="not-prose border-blue-500/20 bg-blue-50/40 dark:bg-blue-950/20">
                  <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <AlertTitle className="text-blue-700 dark:text-blue-300 font-bold text-xs">
                    Can 404 Pages Receive Server Props via getProps?
                  </AlertTitle>
                  <AlertDescription className="text-xs text-muted-foreground leading-relaxed mt-2 space-y-2">
                    <p>
                      <strong>Yes.</strong> If you define a <code>page_functions.{`{ts,js,tsx,jsx,mjs}`}</code> file in the same route directory as <code>not_found.tsx</code>, Dinou executes its <code>getProps(params)</code> server lifecycle and merges the returned data directly into the component&apos;s props alongside <code>params</code> (as demonstrated in the <em>With Server Props</em> tab above).
                    </p>
                    <p>
                      This allows 404 views to dynamically query databases or external APIs (such as recommended articles, related categories, or search fallbacks) and type them cleanly via <code>NotFoundProps&lt;SuggestionsData&gt;</code> from <code>&quot;./dinou&quot;</code> (or <code>NotFoundProps&lt;&quot;/blog/[slug]&quot;, SuggestionsData&gt;</code> from <code>&quot;dinou&quot;</code>).
                    </p>
                    <p className="text-[11px] text-muted-foreground/80">
                      <strong>Difference with <code>error.tsx</code>:</strong> While <code>not_found.tsx</code> can safely execute <code>getProps</code>, <code>error.tsx</code> pages never invoke server contracts (they receive strictly <code>ErrorProps</code>) to prevent compounding unhandled server exceptions.
                    </p>
                  </AlertDescription>
                </Alert>
              </div>
            </section>

            {/* Section 5: Route Organization & Parallel Slots */}
            <section id="route-organization" className="scroll-mt-20">
              <h2 className="text-2xl font-bold tracking-tight border-b pb-2 mb-4">
                5. Route Organization &amp; Parallel Slots
              </h2>
              <p>
                Dinou provides dedicated directory conventions to organize enterprise codebases cleanly and compose parallel UI slots without impacting URL ergonomics:
              </p>

              <div id="route-groups" className="scroll-mt-20 mt-6 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Layers className="h-5 w-5 text-indigo-500" />
                  5.1. Route Groups <code>(folder)</code>
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Folders wrapped in parentheses (e.g. <code>(auth)</code>, <code>(marketing)</code>) are <strong>omitted from the public URL path</strong>. They serve two fundamental architectural purposes in Dinou:
                </p>

                <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-5">
                  <li>
                    <strong>Logical Organization:</strong> Group related routes together without introducing unwanted segment prefixes in the URL.
                  </li>
                  <li>
                    <strong>Multiple Root Layouts:</strong> Apply completely different top-level layout wrappers to different areas of your application without URL changes.
                  </li>
                </ul>

                {/* Multiple Root Layouts Feature Card */}
                <div className="space-y-4 mt-4">
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-card p-5 not-prose space-y-4">
                    <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white">
                      <Sparkles className="h-4 w-4 text-indigo-500" />
                      Multiple Root Layouts in Practice
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      In conventional file-system routers, a single global layout forces all pages to share the same top navigation bar and footer. With Dinou Route Groups, you can create <strong>independent root layouts</strong> for marketing pages versus authentication screens:
                    </p>

                    <div className="grid lg:grid-cols-2 gap-4">
                      {/* Directory Tree */}
                      <div className="p-4 rounded-lg bg-muted/60 border font-mono text-xs space-y-1.5">
                        <div className="text-slate-500 dark:text-slate-400 font-semibold mb-2">// Directory Structure</div>
                        <div>src/</div>
                        <div className="pl-3">
                          <span className="text-indigo-600 dark:text-indigo-400 font-semibold">├── (marketing)/</span>
                          <span className="text-muted-foreground"> &mdash; Public layout branch</span>
                        </div>
                        <div className="pl-6">├── layout.tsx <span className="text-slate-400">(Navbar, Footer, Hero)</span></div>
                        <div className="pl-6">├── page.tsx <span className="text-blue-600 dark:text-blue-400 font-bold">&rarr; /</span></div>
                        <div className="pl-6">├── about/page.tsx <span className="text-blue-600 dark:text-blue-400 font-bold">&rarr; /about</span></div>
                        <div className="pl-6">└── pricing/page.tsx <span className="text-blue-600 dark:text-blue-400 font-bold">&rarr; /pricing</span></div>
                        <div className="pl-3 mt-2">
                          <span className="text-purple-600 dark:text-purple-400 font-semibold">└── (auth)/</span>
                          <span className="text-muted-foreground"> &mdash; Minimalist auth branch</span>
                        </div>
                        <div className="pl-6">├── layout.tsx <span className="text-slate-400">(Centered card, no Navbar)</span></div>
                        <div className="pl-6">├── login/page.tsx <span className="text-blue-600 dark:text-blue-400 font-bold">&rarr; /login</span></div>
                        <div className="pl-6">└── register/page.tsx <span className="text-blue-600 dark:text-blue-400 font-bold">&rarr; /register</span></div>
                      </div>

                      {/* Layout Resolution Breakdown */}
                      <div className="flex flex-col justify-between p-4 rounded-lg bg-muted/60 border text-xs">
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
                            How Dinou Resolves Layouts:
                          </div>
                          <ul className="space-y-2 text-muted-foreground">
                            <li className="flex items-start gap-2">
                              <span className="text-indigo-500 font-bold">&bull;</span>
                              <span>
                                <strong>Independent Filesystem Paths:</strong> <code>src/(marketing)/layout.tsx</code> and <code>src/(auth)/layout.tsx</code> live in distinct disk directories, so there is zero file collision.
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-blue-500 font-bold">&bull;</span>
                              <span>
                                <strong>Request to <code>/pricing</code>:</strong> Dinou crawls into <code>(marketing)</code>, matches <code>pricing/page.tsx</code>, and wraps it exclusively with the marketing layout.
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-purple-500 font-bold">&bull;</span>
                              <span>
                                <strong>Request to <code>/login</code>:</strong> Dinou crawls into <code>(auth)</code>, matches <code>login/page.tsx</code>, and wraps it exclusively with the auth layout.
                              </span>
                            </li>
                          </ul>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-[11px] text-muted-foreground">
                          💡 <em>Root Hierarchy:</em> If you also place a top-level <code>src/layout.tsx</code>, both groups nest inside it (e.g. for HTML <code>&lt;head&gt;</code> or global fonts). If omitted, each group acts as a completely separate root layout.
                        </div>
                      </div>
                    </div>
                  </div>

                  <Alert className="not-prose border-amber-500/20 bg-amber-50/50 dark:bg-amber-950/20">
                    <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    <AlertTitle>Avoid URL Path Collisions</AlertTitle>
                    <AlertDescription className="text-xs text-muted-foreground leading-relaxed mt-1">
                      Because parenthesized folder names are stripped from the public URL, different route groups cannot define identical URL paths. For example, creating both <code>src/(marketing)/about/page.tsx</code> and <code>src/(auth)/about/page.tsx</code> would cause a build/resolution collision because both map to <code>/about</code>.
                    </AlertDescription>
                  </Alert>
                </div>
              </div>

              <div id="private-folders" className="scroll-mt-20 mt-8 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <FolderLock className="h-5 w-5 text-slate-500" />
                  5.2. Escaping Route &amp; Bundler Scanning with Underscore (<code>_folder</code>)
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  In Dinou, you <strong>do not need</strong> to prefix folders like <code>components/</code>, <code>hooks/</code>, <code>actions/</code>, or <code>utils/</code> with an underscore. Any directory that simply does not contain a <code>page.tsx</code> (or <code>page.jsx</code>) is already completely ignored by the router and will never register a route.
                </p>

                <Alert className="not-prose my-4 border-slate-500/20 bg-slate-50/50 dark:bg-slate-900/10">
                  <FolderLock className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                  <AlertTitle>The Real Purpose of &quot;_&quot;: Parked, Draft &amp; Legacy Code</AlertTitle>
                  <AlertDescription className="text-xs text-muted-foreground leading-relaxed mt-1">
                    The <strong>sole and specific purpose</strong> of prefixing a directory with an underscore (<code>_folderName</code>) is to <strong>completely exclude that directory tree from both Dinou&apos;s router and Dinou&apos;s bundlers</strong> when parking legacy code, drafts, experiments, or archived routes that you want to keep in the repository without compiling or shipping them.
                  </AlertDescription>
                </Alert>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    How it Works in Practice:
                  </p>
                  <div className="not-prose bg-muted/60 p-4 rounded-xl font-mono text-xs space-y-2 border">
                    <div className="text-slate-500 dark:text-slate-400">src/blog/</div>
                    <div className="pl-4">├── page.tsx <span className="text-blue-600 dark:text-blue-400 font-bold">&rarr; /blog (Active public route)</span></div>
                    <div className="pl-4 text-emerald-600 dark:text-emerald-400 font-semibold">├── components/ <span className="text-muted-foreground font-normal">(No page.tsx &rarr; safe active colocation without &quot;_&quot;)</span></div>
                    <div className="pl-8 text-muted-foreground">└── post-card.tsx</div>
                    <div className="pl-4 text-amber-600 dark:text-amber-400 font-semibold">└── _legacy_v1/ <span className="text-muted-foreground font-normal">(Completely ignored by router &amp; bundlers!)</span></div>
                    <div className="pl-8 text-muted-foreground">├── page.tsx <span className="text-red-500 font-semibold">(SKIPPED &mdash; NOT routed or bundled)</span></div>
                    <div className="pl-8 text-muted-foreground">├── widget.tsx <span className="text-red-500 font-semibold">(&quot;use client&quot; SKIPPED &mdash; 0 client chunks)</span></div>
                    <div className="pl-8 text-muted-foreground">└── actions.ts <span className="text-red-500 font-semibold">(&quot;use server&quot; SKIPPED &mdash; NOT exposed)</span></div>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  Whenever Dinou encounters a folder starting with <code>_</code>, it completely bypasses that directory tree across RSC/SSR compilation, <code>&quot;use client&quot;</code> chunk generation, <code>&quot;use server&quot;</code> endpoint registration, and CSS/asset scanning. If a parked route folder uses contextual <code>&quot;./dinou&quot;</code> imports, Dinou still emits permissive fallback <code>.d.ts</code> shims in <code>.dinou/routes/_...</code> so those parked files remain error-free in your IDE—while excluding the parked routes from <code>.dinou/types/routes.d.ts</code> so any active <code>&lt;Link&gt;</code> pointing to them fails at compile time.
                </p>

                <Alert className="not-prose border-amber-500/20 bg-amber-50/50 dark:bg-amber-950/20">
                  <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <AlertTitle>Coming from Next.js? Do Not Use <code>_components</code> or <code>_actions</code> for Active Code</AlertTitle>
                  <AlertDescription className="text-xs text-muted-foreground leading-relaxed mt-1">
                    Unlike Next.js Private Folders, a <code>_folder</code> in Dinou is <strong>fully excluded from bundling</strong>—not just from URL routing. Active files cannot import modules from a <code>_</code>-prefixed directory (Dinou&apos;s bundler will immediately report an explicit compile-time error if attempted). Always name active colocated directories cleanly without a leading underscore, such as <code>components/</code>, <code>hooks/</code>, or <code>actions/</code>.
                  </AlertDescription>
                </Alert>
              </div>

              <div id="parallel-routes" className="scroll-mt-20 mt-8 space-y-3">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Split className="h-5 w-5 text-purple-500" />
                  5.3. Parallel Routes &amp; Slots (<code>@slot</code>)
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Parallel slots allow you to render multiple independent UI regions simultaneously inside the same parent layout (e.g., <code>@sidebar</code>, <code>@analytics</code>, <code>@gallery</code>). In Dinou, every <code>@slot</code> folder is <strong>layout-scoped</strong>: its <code>@slot/page.tsx</code> is bound directly to its sibling <code>layout.tsx</code> and injected as a named prop alongside <code>children</code>:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose mt-3 min-w-0">
                  <div className="bg-card border rounded-xl p-4 text-xs min-w-0">
                    <div className="font-bold mb-2 text-slate-900 dark:text-slate-100">Folder Structure</div>
                    <ul className="space-y-1.5 font-mono text-muted-foreground">
                      <li>src/dashboard/@sidebar/page.tsx</li>
                      <li>src/dashboard/@analytics/page.tsx</li>
                      <li>src/dashboard/page.tsx (main children)</li>
                      <li>src/dashboard/layout.tsx</li>
                    </ul>
                  </div>

                  <div className="bg-card border rounded-xl p-4 text-xs min-w-0">
                    <div className="font-bold mb-2 text-slate-900 dark:text-slate-100">Layout Prop Injection</div>
                    <p className="text-muted-foreground mb-2">
                      Slots are passed as named props alongside <code>children</code> and are automatically typed on <code>LayoutProps</code>:
                    </p>
                    <CodeBlock language="tsx" containerClassName="w-full rounded-lg">
                      {`// src/dashboard/layout.tsx
import type { LayoutProps } from "./dinou";

export default function Layout({
  children,
  sidebar,
  analytics,
}: LayoutProps) {
  // sidebar?: ReactNode & analytics?: ReactNode are auto-inferred!
  return (
    <div className="flex">
      <aside>{sidebar}</aside>
      <main>{children}</main>
      <section>{analytics}</section>
    </div>
  );
}`}
                    </CodeBlock>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  Parallel <code>@slot</code> folders can also live inside <code>(group)</code> directories and underneath dynamic parent segments (e.g. <code>src/dashboard/[teamId]/@sidebar/page.tsx</code>). Inside any slot page, import <code>SlotProps</code> from its own contextual <code>&quot;./dinou&quot;</code> module to receive strongly typed cumulative route parameters. Because Dinou slots are <strong>layout-scoped</strong> (not nested sub-routers with subpaths inside <code>@slot/</code>), you <strong>never need <code>default.tsx</code> fallback files</strong>: adding sibling pages under a layout never causes 404s, and navigating between siblings triggers <strong>0 layout fetches</strong> thanks to Horizontal Segmentation.
                </p>
              </div>

              <div id="parallel-slot-patterns" className="scroll-mt-20 mt-8 space-y-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Compass className="h-5 w-5 text-indigo-500" />
                  5.4. Deep Dive: Parallel Slot Patterns (Dinou vs. Next.js)
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  If you are coming from Next.js App Router, it helps to know that Dinou&apos;s <code>@slot</code> model is intentionally simpler and faster: rather than turning every <code>@slot/</code> directory into an independent sub-router matching nested URL subpaths (which requires mandatory <code>default.tsx</code> fallbacks to avoid hard-reload 404s), Dinou binds every <code>@slot/page.tsx</code> directly to its owning <code>layout.tsx</code>.
                </p>

                {/* Mental Model Comparison Table */}
                <div className="not-prose overflow-x-auto rounded-xl border border-border shadow-sm">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-muted text-muted-foreground font-semibold uppercase tracking-wider">
                      <tr>
                        <th className="p-3.5 w-44">Dimension</th>
                        <th className="p-3.5">Next.js App Router</th>
                        <th className="p-3.5">Dinou (Layout-Scoped <code>@slot</code>)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-card text-muted-foreground">
                      <tr>
                        <td className="p-3.5 font-semibold text-foreground align-top">Core Model</td>
                        <td className="p-3.5 align-top leading-relaxed">
                          <strong>Route-driven parallel trees:</strong> every <code>@slot/</code> acts as a mini-router matching nested subpaths (e.g. <code>@panel/invoices/page.tsx</code>).
                        </td>
                        <td className="p-3.5 align-top leading-relaxed">
                          <strong>Layout-scoped slots:</strong> each <code>@slot/page.tsx</code> belongs to its sibling <code>layout.tsx</code>, combined with Route Groups <code>(group)</code> and nested layouts for per-section slots.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-foreground align-top"><code>default.tsx</code> Fallback</td>
                        <td className="p-3.5 align-top leading-relaxed">
                          <strong>Mandatory</strong> whenever a sibling route has no matching file inside <code>@slot/</code> (forgetting it causes build errors or hard-reload 404s).
                        </td>
                        <td className="p-3.5 align-top leading-relaxed">
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400">Never needed.</span> Adding sibling routes under a layout always works with zero 404 risk.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-foreground align-top">Soft-Nav Cost</td>
                        <td className="p-3.5 align-top leading-relaxed">
                          Re-evaluates active parallel route segments in the RSC payload.
                        </td>
                        <td className="p-3.5 align-top leading-relaxed">
                          <strong>0 layout fetches</strong> across sibling pages via Horizontal Segmentation—<code>@slot</code> is neither re-executed on the server nor remounted on the client.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-foreground align-top">Caching &amp; PPR</td>
                        <td className="p-3.5 align-top leading-relaxed">
                          Every route &times; slot subpath multiplies cache branches.
                        </td>
                        <td className="p-3.5 align-top leading-relaxed">
                          <strong>O(1) per-level layout caching</strong> (<code>layout.rsc</code> / <code>shell.layout.own.json</code>) with zero cross-subroute cache collisions.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-foreground align-top">Route Modals</td>
                        <td className="p-3.5 align-top leading-relaxed">
                          Uses <code>@modal/(.)route/page.tsx</code> Intercepting Routes + <code>default.tsx</code>.
                        </td>
                        <td className="p-3.5 align-top leading-relaxed">
                          Uses <strong>inverted <code>@slot</code> + <code>&#123;children&#125;</code></strong> (section modals) or <strong><code>?modal=...</code> query params</strong> (app-wide modals).
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Pattern 1 */}
                <div className="rounded-xl border border-border bg-card p-5 not-prose space-y-3">
                  <div className="flex items-center gap-2 font-bold text-sm text-foreground">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-mono">1</span>
                    <span>Persistent Slot Shared Across Sibling Routes (<code>@sidebar</code>)</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong>Goal:</strong> Keep a persistent <code>@sidebar</code> rendered inside a dashboard layout while <code>&#123;children&#125;</code> switches between <code>/dashboard/overview</code>, <code>/dashboard/reports</code>, and <code>/dashboard/settings</code>.
                  </p>
                  <div className="p-3.5 rounded-lg bg-muted/60 border font-mono text-xs space-y-1 text-muted-foreground">
                    <div className="text-foreground font-semibold">src/dashboard/</div>
                    <div className="pl-3">├── layout.tsx <span className="text-slate-500"># receives &#123; sidebar, children &#125;</span></div>
                    <div className="pl-3">├── <span className="text-purple-600 dark:text-purple-400 font-semibold">@sidebar/page.tsx</span> <span className="text-emerald-600 dark:text-emerald-400"># always rendered for /dashboard/* — NO default.tsx needed!</span></div>
                    <div className="pl-3">├── overview/page.tsx</div>
                    <div className="pl-3">├── reports/page.tsx</div>
                    <div className="pl-3">└── settings/page.tsx</div>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Why it shines:</strong> Zero <code>default.tsx</code> boilerplate, zero hard-reload 404 pitfalls, and clicking from <code>/dashboard/overview</code> &rarr; <code>/dashboard/reports</code> &rarr; <code>/dashboard/settings</code> triggers <strong>0 layout network requests</strong>—keeping sidebar scroll position and client state untouched.
                  </p>
                </div>

                {/* Pattern 2 */}
                <div className="rounded-xl border border-border bg-card p-5 not-prose space-y-3">
                  <div className="flex items-center gap-2 font-bold text-sm text-foreground">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-mono">2</span>
                    <span>Contextual Side Panel Changing per Subroute (<code>@panel</code>)</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong>Goal:</strong> Keep a persistent outer dashboard shell (navbar, tabs, client state) while showing a different main view <em>and</em> contextual right panel on <code>/dashboard</code>, <code>/dashboard/invoices</code>, and <code>/dashboard/clients/[id]</code>—and no panel at all on <code>/dashboard/settings</code>. Pick whichever option fits your error-isolation needs:
                  </p>
                  <TabbedCodeBlock
                    defaultTab="option-a"
                    tabs={[
                      {
                        id: "option-a",
                        label: "Option A: Route Group + 3-Line Sub-Layouts (Isolated @panel)",
                        language: "tsx",
                        code: `// Folder Structure:
// src/dashboard/
// ├── components/split-view.tsx     # Active helper (NO leading "_"!)
// ├── layout.tsx                    # Persistent shell (navbar, tabs, Context). Renders {children}
// ├── (overview)/                   # Transparent Route Group -> URL stays /dashboard!
// │   ├── layout.tsx                # 3 lines: <SplitView main={children} panel={panel} />
// │   ├── page.tsx                  # /dashboard main
// │   └── @panel/page.tsx           # /dashboard right panel (+ optional @panel/error.tsx)
// ├── invoices/
// │   ├── layout.tsx                # 3 lines: <SplitView main={children} panel={panel} />
// │   ├── page.tsx                  # /dashboard/invoices main
// │   └── @panel/page.tsx           # /dashboard/invoices right panel
// ├── clients/[id]/
// │   ├── layout.tsx                # 3 lines: <SplitView main={children} panel={panel} />
// │   ├── page.tsx                  # /dashboard/clients/[id] main
// │   └── @panel/page.tsx           # /dashboard/clients/[id] right panel (receives params.id!)
// └── settings/
//     └── page.tsx                  # /dashboard/settings — NO panel & NO default.tsx needed!

// src/dashboard/invoices/layout.tsx (just 3 lines!)
import type { LayoutProps } from "./dinou";
import { SplitView } from "../components/split-view";

export default function InvoicesLayout({ children, panel }: LayoutProps) {
  return <SplitView main={children} panel={panel} />;
}`,
                      },
                      {
                        id: "option-b",
                        label: "Option B: Direct Composition in page.tsx (Zero Extra Files)",
                        language: "tsx",
                        code: `// When the right panel does NOT need its own @panel/error.tsx boundary or
// separate layout-level cache granularity, skip @panel altogether and compose
// <SplitView> directly inside each page.tsx -> 0 layout fetches across ALL subroutes!

// src/dashboard/
// ├── components/split-view.tsx
// ├── layout.tsx                    # Persistent shell (0 layout fetches across all tabs!)
// ├── page.tsx                      # <SplitView main={<Overview />} panel={<OverviewPanel />} />
// ├── invoices/page.tsx             # <SplitView main={<Invoices />} panel={<InvoicesPanel />} />
// ├── clients/[id]/page.tsx         # <SplitView main={<Client id={id} />} panel={<Activity id={id} />} />
// └── settings/page.tsx             # <SettingsForm />

// src/dashboard/clients/[id]/page.tsx
import type { PageProps } from "./dinou";
import { SplitView } from "../../components/split-view";
import { ClientProfile, ClientActivity } from "../../components/client-views";

export default function ClientPage({ params }: PageProps) {
  return (
    <SplitView
      main={<ClientProfile id={params.id} />}
      panel={<ClientActivity id={params.id} />}
    />
  );
}`,
                      },
                    ]}
                  />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Tip:</strong> Wrapping the index route in a transparent Route Group <code>(overview)/</code> keeps its public URL at <code>/dashboard</code> while preventing its <code>@panel</code> from leaking into sibling sections like <code>/dashboard/settings</code>. If <code>&lt;SplitView&gt;</code> holds shared client UI state (such as a draggable splitter width), lift that state into a React Context provider inside the outer persistent <code>src/dashboard/layout.tsx</code>.
                  </p>
                </div>

                {/* Pattern 3 */}
                <div className="rounded-xl border border-border bg-card p-5 not-prose space-y-3">
                  <div className="flex items-center gap-2 font-bold text-sm text-foreground">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-mono">3</span>
                    <span>URL-Driven Modal Over a Known Section (<code>/photos</code> &rarr; <code>/photos/42</code>) — Inverted Roles</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong>Goal:</strong> Display a photo gallery at <code>/photos</code>. Clicking a photo navigates to <code>/photos/42</code>, opening a modal dialog <em>on top of the gallery</em> without reloading the gallery or losing scroll position. In Dinou, simply <strong>invert the roles</strong>: put the persistent background gallery inside <code>@gallery/page.tsx</code> and let <code>&#123;children&#125;</code> render the modal overlay!
                  </p>
                  <TabbedCodeBlock
                    defaultTab="photos-tree"
                    tabs={[
                      {
                        id: "photos-tree",
                        label: "Folder Tree & Layout",
                        language: "tsx",
                        code: `// src/photos/
// ├── components/photo-modal.tsx   # Dialog overlay component
// ├── layout.tsx                   # Renders {gallery} in background + {children} on top
// ├── @gallery/page.tsx            # Photo grid (always mounted & cached at layout level)
// ├── page.tsx                     # At /photos: returns null (no modal open)
// └── [id]/page.tsx                # At /photos/42: returns <PhotoModal photoId={params.id} />

// src/photos/layout.tsx
import type { LayoutProps } from "./dinou";

export default function PhotosLayout({ gallery, children }: LayoutProps) {
  return (
    <div className="relative">
      {gallery}
      {children}
    </div>
  );
}`,
                      },
                      {
                        id: "photos-pages",
                        label: "page.tsx & [id]/page.tsx",
                        language: "tsx",
                        code: `// src/photos/page.tsx (URL: /photos — no modal open)
export default function PhotosIndex() {
  return null;
}

// src/photos/[id]/page.tsx (URL: /photos/42 — modal rendered on top of @gallery!)
import type { PageProps } from "./dinou";
import { PhotoModal } from "../components/photo-modal";

export default function PhotoDetailModal({ params }: PageProps) {
  // Closing the modal simply navigates back to "/photos" (or calls router.back())
  return <PhotoModal photoId={params.id} />;
}`,
                      },
                    ]}
                  />
                  <div className="text-xs text-muted-foreground space-y-1.5 leading-relaxed">
                    <p>
                      <strong className="text-foreground">Why this shines in Dinou:</strong> Because <code>src/photos/[id]/</code> has no <code>layout.tsx</code> of its own, clicking <code>&lt;Link href=&quot;/photos/42&quot; scroll=&#123;false&#125;&gt;</code> triggers <strong>0 layout fetches</strong>—<code>@gallery</code> stays mounted with scroll, filters, and loaded images intact, with zero <code>default.tsx</code> or <code>(.)</code> syntax.
                    </p>
                    <p className="text-[11px] text-muted-foreground/90">
                      <em>Note on hard reload (F5):</em> Reloading <code>/photos/42</code> renders the modal on top of the gallery (matching soft-nav behavior). If you need a standalone full-page view without the gallery on hard reload, see Pattern 4 below.
                    </p>
                  </div>
                </div>

                {/* Pattern 4 */}
                <div className="rounded-xl border border-border bg-card p-5 not-prose space-y-3">
                  <div className="flex items-center gap-2 font-bold text-sm text-foreground">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-mono">4</span>
                    <span>App-Wide Modal Over <em>Any</em> Arbitrary Page (<code>?modal=login</code> + Standalone <code>/login</code>)</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong>Goal:</strong> Open a shareable login modal on top of <em>whichever</em> page the user is currently visiting (<code>/</code>, <code>/pricing</code>, <code>/docs</code>), while still offering a standalone <code>/login</code> route for direct links. Dinou intentionally omits <code>(.)</code> Intercepting Routes; the idiomatic equivalent is a lightweight <code>&quot;use client&quot;</code> modal host in your root <code>src/layout.tsx</code> driven by query parameters:
                  </p>
                  <TabbedCodeBlock
                    defaultTab="modal-host"
                    tabs={[
                      {
                        id: "modal-host",
                        label: "src/components/global-modal-host.tsx",
                        language: "tsx",
                        code: `// src/components/global-modal-host.tsx
"use client";

import { usePathname, useRouter, useSearchParams } from "dinou";
import { LoginForm } from "./login-form";

export function GlobalModalHost() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  if (searchParams.get("modal") !== "login") {
    return null;
  }

  const closeModal = () => {
    const next = new URLSearchParams(searchParams.toString());
    next.delete("modal");
    const qs = next.toString();
    router.replace(qs ? \`\${pathname}?\${qs}\` : pathname, { scroll: false });
  };

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-background rounded-xl p-6 shadow-xl">
        <LoginForm onSuccess={closeModal} />
        <button type="button" onClick={closeModal}>Close</button>
      </div>
    </div>
  );
}`,
                      },
                      {
                        id: "root-and-trigger",
                        label: "Root Layout & Trigger Links",
                        language: "tsx",
                        code: `// src/layout.tsx
import type { LayoutProps } from "./dinou";
import { GlobalModalHost } from "./components/global-modal-host";

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <body>
        {children}
        <GlobalModalHost />
      </body>
    </html>
  );
}

// Anywhere in the app (e.g. navbar on /pricing -> /pricing?modal=login, 0 layout fetches!):
// <Link href="?modal=login" scroll={false}>Sign in</Link>
//
// Direct link or bookmark to the standalone full-page view (src/login/page.tsx):
// <Link href="/login">Full login page</Link>`,
                      },
                    ]}
                  />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Honest trade-off:</strong> Using <code>?modal=login</code> works on <em>every</em> page, keeps static/ISR/PPR pages static (because <code>useSearchParams()</code> runs inside a Client Component), triggers <strong>0 layout fetches</strong>, supports browser Back/Forward, and even preserves the underlying page on <code>F5</code> reload (e.g. <code>/pricing?modal=login</code>). The only behavior unique to Next.js <code>(.)</code> Intercepting Routes is rendering two completely different screens for the exact path-only URL <code>/login</code> depending on whether the user arrived via soft navigation or a hard reload.
                  </p>
                </div>

                {/* Quick Summary Equivalence Matrix */}
                <div className="not-prose overflow-x-auto rounded-xl border border-border shadow-sm">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-muted text-muted-foreground font-semibold uppercase tracking-wider">
                      <tr>
                        <th className="p-3">UI Pattern</th>
                        <th className="p-3">Idiomatic Dinou Approach</th>
                        <th className="p-3">Key Benefit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-card text-muted-foreground">
                      <tr>
                        <td className="p-3 font-semibold text-foreground">Persistent <code>@sidebar</code> across siblings</td>
                        <td className="p-3"><code>layout.tsx</code> + <code>@sidebar/page.tsx</code></td>
                        <td className="p-3">Zero <code>default.tsx</code>, 0 layout fetches across sibling pages.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-foreground">Contextual <code>@panel</code> per subroute</td>
                        <td className="p-3">Shell <code>layout.tsx</code> + <code>(overview)/</code> + 3-line sub-layouts (or direct composition in <code>page.tsx</code>)</td>
                        <td className="p-3">Zero 404 risks when adding panel-less pages; <code>O(1)</code> caching.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-foreground">Modal over a known section (<code>/photos/[id]</code>)</td>
                        <td className="p-3">Inverted: <code>@gallery/page.tsx</code> + <code>page.tsx</code> (<code>null</code>) + <code>[id]/page.tsx</code> (<code>&lt;Dialog&gt;</code>)</td>
                        <td className="p-3">0 layout fetches; background gallery stays mounted and cached.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-foreground">App-wide modal over any page</td>
                        <td className="p-3"><code>&lt;GlobalModalHost /&gt;</code> in root <code>layout.tsx</code> + <code>?modal=login</code> + standalone <code>/login</code></td>
                        <td className="p-3">Works over every page even on F5; preserves SSG/ISR/PPR cleanly.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div id="error-containment" className="scroll-mt-20 mt-8 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-emerald-500" />
                  5.5. Slot Error Containment Architecture
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Dinou isolates errors within parallel slots to prevent a single widget failure from crashing the entire page:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 not-prose min-w-0">
                  <Card className="border-l-4 border-l-blue-500 min-w-0">
                    <CardHeader className="p-4 pb-2">
                      <div className="flex items-center gap-2 font-bold text-xs">
                        <ShieldAlert className="h-4 w-4 text-blue-500" />
                        Slot with error.tsx
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 pt-2 text-xs text-muted-foreground">
                      If the slot fails, only that specific slot renders its local error UI. The rest of the page and sibling slots remain completely operational.
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-amber-500">
                    <CardHeader className="p-4 pb-2">
                      <div className="flex items-center gap-2 font-bold text-xs">
                        <Ghost className="h-4 w-4 text-amber-500" />
                        Slot without error.tsx
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 pt-2 text-xs text-muted-foreground">
                      If an unhandled exception occurs in a slot with no <code>error.tsx</code>, Dinou safely falls back to rendering <code>null</code> for that slot without taking down the page.
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-emerald-500">
                    <CardHeader className="p-4 pb-2">
                      <div className="flex items-center gap-2 font-bold text-xs">
                        <Layers className="h-4 w-4 text-emerald-500" />
                        Layout &amp; Sibling Resilience
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 pt-2 text-xs text-muted-foreground">
                      Sibling slots, the main <code>children</code> page, and parent layouts remain fully mounted and interactive even if an individual slot fails to render.
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>

            {/* Documentation Previous / Next Pager */}
            <DocsPager />
          </div>
        </div>
      </main>

      {/* Sidebar TOC - Visible on Desktop */}
      <aside className="hidden xl:block w-64 pl-8 py-6 lg:py-8 shrink-0">
        <div className="sticky top-20">
          <TableOfContents items={tocItems} />
        </div>
      </aside>
    </div>
  );
}
