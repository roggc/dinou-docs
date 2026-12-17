import { Link } from "dinou";
import { TableOfContents } from "@/docs/components/table-of-contents";
import { DocsPager } from "@/docs/components/docs-pager";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/docs/components/ui/alert";
import { Card, CardContent, CardHeader } from "@/docs/components/ui/card";
import { Badge } from "@/docs/components/ui/badge";
import {
  RefreshCw,
  Tag,
  Info,
  Zap,
  AlertTriangle,
  Layers,
  Database,
  Server,
  Sparkles,
  Sliders,
  FileCode,
  CheckCircle2,
  Workflow,
  Cpu,
  Globe,
  FileText,
} from "lucide-react";
import { CodeBlock } from "@/docs/components/code-block";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/docs/components/ui/table";

const tocItems = [
  {
    id: "overview",
    title: "Overview & Multi-Tier Architecture",
    level: 2,
  },
  {
    id: "revalidate-page",
    title: "1. revalidatePage (Surgical Page Invalidation)",
    level: 2,
  },
  {
    id: "revalidate-page-usage",
    title: "1.1. Usage in Server Functions",
    level: 3,
  },
  {
    id: "revalidate-layout",
    title: "2. revalidateLayout (Surgical Layout Invalidation)",
    level: 2,
  },
  {
    id: "lazy-html-recomposition",
    title: "2.1. O(1) Layout Update & Lazy HTML Re-composition",
    level: 3,
  },
  {
    id: "revalidate-path",
    title: "3. revalidatePath & Granularity Comparison",
    level: 2,
  },
  {
    id: "revalidate-path-usage",
    title: "3.1. Combined Segment Purge (revalidatePath)",
    level: 3,
  },
  {
    id: "revalidate-page-vs-path",
    title: "3.2. revalidatePage vs. revalidateLayout vs. revalidatePath",
    level: 3,
  },
  {
    id: "absolute-and-relative",
    title: "3.3. Absolute & Relative Route Paths",
    level: 3,
  },
  {
    id: "revalidate-tag",
    title: "4. revalidateTag (Cross-Cutting Invalidation)",
    level: 2,
  },
  {
    id: "tag-assignment",
    title: "4.1. Tag Assignment (getCacheTags)",
    level: 3,
  },
  {
    id: "targeted-tag-resolution",
    title: "4.2. Targeted Resolution (Layout vs Page vs Slot)",
    level: 3,
  },
  {
    id: "golden-rules",
    title: "4.3. Golden Rules of Invalidation",
    level: 3,
  },
  {
    id: "cache-slot-revalidation",
    title: "4.4. Invalidating <DinouCacheSlot> Subtrees",
    level: 3,
  },
  {
    id: "mid-isr-transitions",
    title: "4.5. Mid-ISR Status Transitions, Tombstones & Rollback Safety",
    level: 3,
  },
  {
    id: "client-side-refresh",
    title: "5. Client-Side Surgical Revalidation",
    level: 2,
  },
  {
    id: "router-caches",
    title: "5.1. The Router Caches (pageCache & layoutCache)",
    level: 3,
  },
  {
    id: "link-fresh",
    title: "5.2. Bypassing Client Cache with <Link fresh>",
    level: 3,
  },
  {
    id: "router-refresh",
    title: "5.3. router.refresh() & Layout Invalidation",
    level: 3,
  },
  {
    id: "refresh-slot",
    title: "5.4. refreshSlot & router.refreshSlot",
    level: 3,
  },
  {
    id: "auto-client-cache-sync",
    title: "5.5. Automatic Client Cache Sync (X-Dinou-Revalidated)",
    level: 3,
  },
  {
    id: "storage-adapters",
    title: "6. Pluggable Storage Adapters",
    level: 2,
  },
  {
    id: "distributed-problem",
    title: "6.1. Why Adapters Matter for Revalidation",
    level: 3,
  },
  {
    id: "adapter-catalog",
    title: "6.2. Supported Storage Adapters & Configuration",
    level: 3,
  },
  {
    id: "security-and-webhooks",
    title: "7. Webhook Integrations (Headless CMS)",
    level: 2,
  },
  {
    id: "strategy-matrix",
    title: "8. Strategy Comparison Matrix",
    level: 2,
  },
  {
    id: "server-matrix",
    title: "8.1. Server-Side Invalidation",
    level: 3,
  },
  {
    id: "client-matrix",
    title: "8.2. Client-Side Router Refresh",
    level: 3,
  },
];

export default function Page() {
  return (
    <div className="flex-1 flex flex-col xl:flex-row w-full max-w-[100vw]">
      <title>On-Demand Revalidation | Dinou Docs</title>
      <meta
        name="description"
        content="Purge, regenerate, and promote static page caches, layout shells, and component subtrees on-demand in production when mutative events occur."
      />
      <link rel="canonical" href="https://dinou.dev/docs/revalidation" />

      <div className="flex-1 py-6 lg:py-8 w-full min-w-0">
        <div className="container max-w-4xl px-4 md:px-6 mx-auto">
          {/* Header */}
          <div className="mb-8 space-y-4">
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="font-mono text-xs text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-900"
              >
                Cache Invalidation
              </Badge>
              <Badge variant="outline" className="font-mono text-xs">
                Dinou Complete Guide
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                On-Demand Revalidation
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Purge, regenerate, and promote static page caches, layout shells, and
              component subtrees on-demand in production when mutative events occur,
              with zero hydration mismatches and full Edge/Node runtime parity.
            </p>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none w-full break-words">
            {/* Overview */}
            <section id="overview" className="scroll-mt-20">
              <h2>Overview &amp; Multi-Tier Architecture</h2>
              <p>
                Building on Dinou&apos;s{" "}
                <Link href="/docs/rendering">Rendering &amp; Caching (SSG, ISR &amp; PPR)</Link>{" "}
                and <Link href="/docs/3d-segmentation">3D Route Segmentation</Link> engines,
                Dinou implements a strictly decoupled <strong>two-tier caching architecture</strong>:
              </p>

              <div className="grid gap-6 md:grid-cols-2 not-prose my-6">
                <Card className="border-blue-500/20 bg-blue-50/30 dark:bg-blue-950/20">
                  <CardHeader>
                    <div className="flex items-center gap-2 font-semibold text-blue-600 dark:text-blue-400">
                      <Server className="h-5 w-5" />
                      <span>1. Server Tier (Persistence &amp; Artifacts)</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-2">
                    <p>
                      Controls pre-rendered static artifacts (<code>page.rsc</code>,{" "}
                      <code>index.html</code>, <code>layout.rsc</code>) stored on disk (
                      <code>.dinou/dist2/</code>) or Edge KV storage (Cloudflare Workers, Deno KV).
                    </p>
                    <p>
                      Managed via <code>revalidate</code> (time-based ISR) and server APIs:{" "}
                      <code>revalidatePage</code>, <code>revalidateLayout</code>,{" "}
                      <code>revalidatePath</code>, and <code>revalidateTag</code>.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-purple-500/20 bg-purple-50/30 dark:bg-purple-950/20">
                  <CardHeader>
                    <div className="flex items-center gap-2 font-semibold text-purple-600 dark:text-purple-400">
                      <Globe className="h-5 w-5" />
                      <span>2. Client Tier (In-Memory SPA Router)</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-2">
                    <p>
                      Caches React Server Component (RSC) payloads and layout segments in browser tab
                      memory (<code>pageCache</code> and <code>layoutCache</code>), automatically mirroring
                      each route&apos;s server <code>revalidate</code> policy (volatile on <code>0</code>/PPR,
                      timed TTL on ISR <code>N &gt;= 1</code>, indefinite on static <code>false</code>).
                    </p>
                    <p>
                      Synchronized via <code>X-Dinou-Revalidated</code> and controllable on demand with{" "}
                      <code>&lt;Link fresh&gt;</code>, <code>router.refresh()</code>, and{" "}
                      <code>refreshSlot()</code>.
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* 4 Invalidation Levels */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 not-prose my-6">
                <Card className="border-amber-500/20 bg-amber-50/30 dark:bg-amber-950/20">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2 font-semibold text-amber-600 dark:text-amber-400 text-sm">
                      <FileText className="h-4 w-4" />
                      <span>Surgical Page</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-xs text-muted-foreground">
                    <code>revalidatePage(path)</code> regenerates only <code>page.rsc</code> and{" "}
                    <code>index.html</code>, leaving all layouts intact.
                  </CardContent>
                </Card>

                <Card className="border-blue-500/20 bg-blue-50/30 dark:bg-blue-950/20">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2 font-semibold text-blue-600 dark:text-blue-400 text-sm">
                      <Layers className="h-4 w-4" />
                      <span>Surgical Layout</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-xs text-muted-foreground">
                    <code>revalidateLayout(path)</code> regenerates only <code>layout.rsc</code> in O(1); child pages lazily re-compose HTML on demand (or use <code>revalidatePath(path)</code> for both).
                  </CardContent>
                </Card>

                <Card className="border-emerald-500/20 bg-emerald-50/30 dark:bg-emerald-950/20">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2 font-semibold text-emerald-600 dark:text-emerald-400 text-sm">
                      <Tag className="h-4 w-4" />
                      <span>Cross-Cutting Tag</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-xs text-muted-foreground">
                    <code>revalidateTag(tag)</code> selectively updates layouts, pages, or micro-slots based
                    on where the tag was defined.
                  </CardContent>
                </Card>

                <Card className="border-purple-500/20 bg-purple-50/30 dark:bg-purple-950/20">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2 font-semibold text-purple-600 dark:text-purple-400 text-sm">
                      <Sliders className="h-4 w-4" />
                      <span>Micro-Slot</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-xs text-muted-foreground">
                    <code>&lt;DinouCacheSlot&gt;</code> isolates component subtrees refreshed via{" "}
                    <code>refreshSlot()</code> or <code>revalidateTag()</code>.
                  </CardContent>
                </Card>
              </div>

              <p>
                Server revalidation APIs are exported from the server-only endpoint{" "}
                <code>&quot;dinou/server&quot;</code>, keeping browser client bundles clean, lightweight,
                and secure.
              </p>

              <Alert className="not-prose border-amber-500/20 bg-amber-50/50 dark:bg-amber-950/20 my-6">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
                <AlertTitle className="text-sm font-semibold text-amber-900 dark:text-amber-200">
                  Strict Execution Rules: Where to Call Revalidation APIs
                </AlertTitle>
                <AlertDescription className="text-xs text-muted-foreground mt-2 space-y-2 leading-relaxed">
                  <p>
                    <strong>Only in Mutative Event Contexts:</strong> Revalidation APIs (<code>revalidatePage</code>,{" "}
                    <code>revalidateLayout</code>, <code>revalidatePath</code>, <code>revalidateTag</code>) are mutative side-effects. They must only be invoked
                    inside{" "}
                    <Link href="/docs/server-functions" className="font-semibold underline underline-offset-2 text-foreground">
                      Server Functions
                    </Link>{" "}
                    (<code>&quot;use server&quot;</code>) or <strong>HTTP Webhook endpoints</strong> (such as Headless CMS publishing events via{" "}
                    <Link href="/docs/plugins" className="font-semibold underline underline-offset-2 text-foreground">
                      Plugins
                    </Link>
                    ).
                  </p>
                  <p>
                    <strong>Never Inside Components or <code>getProps</code>:</strong> Calling revalidation during the component render phase or within{" "}
                    <code>getProps</code> creates an <strong>infinite regeneration loop</strong>, causing severe CPU exhaustion and server crashes.
                  </p>
                </AlertDescription>
              </Alert>
            </section>

            {/* 1. revalidatePage */}
            <section
              id="revalidate-page"
              className="mt-12 pt-8 border-t scroll-mt-20"
            >
              <div className="flex items-center gap-3">
                <h2 className="m-0">
                  1. <code>revalidatePage</code> (Surgical Page Invalidation)
                </h2>
              </div>

              <p className="mt-4">
                Exported from <code>&quot;dinou/server&quot;</code>, <code>revalidatePage(path)</code> is
                specifically designed for scenarios where <strong>only the leaf page content has changed</strong>:
              </p>
              <ul>
                <li>
                  <strong>Zero Layout Overhead:</strong> It avoids the CPU and disk/KV I/O costs of re-rendering and recompiling unaffected parent layouts (<code>layout.rsc</code>).
                </li>
                <li>
                  <strong>Atomic Page &amp; HTML Promotion:</strong> It re-renders <code>page.rsc</code> (or PPR <code>shell.rsc</code>) and composes it with the existing cached parent <code>layout.rsc</code> to atomically update the route&apos;s <code>index.html</code> (or PPR <code>shell.html</code>).
                </li>
              </ul>

              {/* 1.1 Usage in Server Functions */}
              <section id="revalidate-page-usage" className="mt-6 scroll-mt-20">
                <h3>1.1. Usage in Server Functions</h3>
                <p>
                  Call <code>revalidatePage</code> directly inside your Server Functions or route handlers:
                </p>

                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// src/blog/server-functions.ts
"use server";

import { revalidatePage } from "dinou/server";
import db from "@/lib/db";

export async function updateArticle(slug: string, newContent: string) {
  await db.articles.update({
    where: { slug },
    data: { content: newContent, updatedAt: new Date() },
  });

  // Regenerates ONLY page.rsc and index.html for this blog post
  // Parent layout.rsc is NOT touched!
  await revalidatePage(\`/blog/\${slug}\`);
}`}
                </CodeBlock>

                <div className="border border-amber-500/20 bg-amber-50/30 dark:bg-amber-950/20 rounded-lg p-4 not-prose my-6">
                  <div className="flex items-center gap-2 font-semibold text-amber-600 dark:text-amber-400 mb-2">
                    <Sparkles className="h-5 w-5" />
                    <span>What does revalidatePage do internally?</span>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-5">
                    <li>
                      <strong>Regenerates <code>page.rsc</code>:</strong> Runs the server component renderer
                      for that route&apos;s <code>page.tsx</code> and atomically promotes the new RSC payload.
                    </li>
                    <li>
                      <strong>Regenerates <code>index.html</code>:</strong> Re-renders the complete HTML (or PPR static shell) for
                      initial visits and SEO crawlers by combining the fresh page with the cached layout chain.
                    </li>
                    <li>
                      <strong>Zero Layout Execution:</strong> Leaves all layout files (<code>layout.rsc</code>)
                      completely untouched, saving valuable CPU cycles on complex or shared layouts.
                    </li>
                    <li>
                      <strong>Full Edge KV Parity:</strong> In Edge runtimes (Cloudflare Workers, Deno KV),
                      it updates the KV keys for <code>page.rsc</code> and <code>index.html</code> atomically.
                    </li>
                  </ul>
                </div>
              </section>
            </section>

            {/* 2. revalidateLayout */}
            <section
              id="revalidate-layout"
              className="mt-12 pt-8 border-t scroll-mt-20"
            >
              <h2>
                2. <code>revalidateLayout</code> (Surgical Layout Invalidation)
              </h2>
              <p>
                Exported from <code>&quot;dinou/server&quot;</code>, <code>revalidateLayout(path)</code> is the horizontal counterpart to <code>revalidatePage</code>. It surgically regenerates <strong>only the <code>layout.rsc</code> artifact</strong> for that route segment in <strong>O(1) time</strong>, executing <strong>0 <code>page.tsx</code> files</strong>:
              </p>

              <CodeBlock
                language="typescript"
                containerClassName="w-full overflow-hidden rounded-lg my-4"
              >
{`// src/dashboard/server-functions.ts
"use server";

import { revalidateLayout } from "dinou/server";
import db from "@/lib/db";

export async function updateWorkspaceBranding(newTitle: string) {
  await db.settings.updateBranding({ title: newTitle });

  // Regenerates ONLY /dashboard's layout.rsc in O(1) time (0 child pages executed!)
  await revalidateLayout("/dashboard");
}`}
              </CodeBlock>

              {/* 2.1 Lazy On-Demand HTML Re-composition */}
              <section id="lazy-html-recomposition" className="mt-8 scroll-mt-20">
                <div className="flex items-center gap-3">
                  <h3 className="m-0">
                    2.1. O(1) Layout Update &amp; Lazy HTML Re-composition (Zero Hydration Mismatch)
                  </h3>
                  <span className="inline-flex items-center rounded-md bg-blue-500/10 px-2 py-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400 ring-1 ring-inset ring-blue-500/20">
                    Automatic Scale Safety
                  </span>
                </div>

                <p className="mt-4">
                  In traditional static frameworks, updating a layout shared by 100,000 child pages forces an impossible choice: either eagerly rebuild all 100,000 child HTML files at once (saturating CPU and crashing the server), or update only the layout payload and suffer <strong>Hydration Mismatches</strong> when a user hard-reloads (F5) a child page whose <code>index.html</code> still contains the old layout markup.
                </p>
                <p>
                  Dinou solves this automatically through <strong>Lazy On-Demand HTML Re-composition</strong>:
                </p>

                <div className="border border-blue-500/20 bg-blue-50/30 dark:bg-blue-950/20 rounded-lg p-4 not-prose my-6">
                  <div className="flex items-center gap-2 font-semibold text-blue-600 dark:text-blue-400 mb-2">
                    <Workflow className="h-5 w-5" />
                    <span>How revalidateLayout Operates Internally</span>
                  </div>
                  <ol className="text-sm text-muted-foreground space-y-2 list-decimal pl-5">
                    <li>
                      <strong>O(1) Layout Regeneration:</strong> Calling <code>revalidateLayout(&quot;/dashboard&quot;)</code> re-executes only <code>src/dashboard/layout.tsx</code> (and its <code>layout_functions.ts</code>), atomically writes the new <code>layout.rsc</code>, and increments <code>layout.metadata.json</code>&apos;s monotonic <code>generatedAt</code> timestamp. Zero child pages are executed.
                    </li>
                    <li>
                      <strong>Lazy Multi-Level Sub-Layout Recomposition (0 Child Layout Runs):</strong> If nested static sub-layouts exist under <code>/dashboard</code> (e.g. <code>/dashboard/team/layout.tsx</code>), Dinou detects the newer parent timestamp when a route under <code>/dashboard/team</code> is visited and lazily recomposes the nested <code>layout.rsc</code> from its cached per-level own fragment—<strong>without re-executing the child layout or resetting its independent ISR TTL</strong>. Likewise, calling <code>revalidateLayout(&quot;/dashboard/team&quot;)</code> updates only the nested sub-layout without touching <code>/dashboard</code>.
                    </li>
                    <li>
                      <strong>Lazy <code>index.html</code> Re-composition (0 <code>page.tsx</code> Executions):</strong> The next time any child route (e.g. <code>/dashboard/analytics</code>) is requested via hard reload (F5) or direct URL visit, Dinou sees that <code>layout.metadata.json</code> is newer than the page&apos;s <code>metadata.json</code>. It immediately re-composes a fresh <code>index.html</code> (or PPR <code>shell.html</code>) by combining the <strong>already-cached <code>page.rsc</code></strong> with the <strong>new <code>layout.rsc</code></strong>—without re-executing the child <code>page.tsx</code> or its <code>getProps()</code>!
                    </li>
                  </ol>
                </div>
              </section>
            </section>

            {/* 3. revalidatePath & Granularity Comparison */}
            <section
              id="revalidate-path"
              className="mt-12 pt-8 border-t scroll-mt-20"
            >
              <h2>
                3. <code>revalidatePath</code> &amp; Granularity Comparison
              </h2>
              <p>
                Having introduced <code>revalidatePage</code> (page only) and <code>revalidateLayout</code> (layout only), this section covers <code>revalidatePath</code> (both together), compares all three APIs, and shows how relative paths are resolved.
              </p>

              {/* 3.1 revalidatePath */}
              <section id="revalidate-path-usage" className="mt-6 scroll-mt-20">
                <h3>3.1. Combined Segment Purge (<code>revalidatePath</code>)</h3>
                <p>
                  Exported from <code>&quot;dinou/server&quot;</code>, <code>revalidatePath(path)</code> is a convenience helper for when a mutation updates <strong>both the layout and the page</strong> located at that exact route path. Internally, it runs <code>revalidateLayout(path)</code> (if a layout exists in that segment) followed by <code>revalidatePage(path)</code>:
                </p>

                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg my-4"
                >
{`// src/dashboard/server-functions.ts
"use server";

import { revalidatePath } from "dinou/server";

export async function refreshDashboardSegment() {
  // Revalidates /dashboard's layout.rsc (if present in that folder) AND /dashboard's page.rsc + index.html
  await revalidatePath("/dashboard");
}`}
                </CodeBlock>

                <Alert className="not-prose border-blue-500/20 bg-blue-50/40 dark:bg-blue-950/20 my-4">
                  <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <AlertTitle className="text-xs font-semibold text-blue-900 dark:text-blue-200">
                    Deprecation Note: Legacy <code>{`{ cascade: true }`}</code> Option
                  </AlertTitle>
                  <AlertDescription className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    In versions prior to v9.0.3, <code>revalidatePath(path, {`{ cascade: true }`})</code> and <code>revalidateTag(tag, {`{ cascade: true }`})</code> accepted a second <code>options</code> argument to eagerly rebuild all child routes&apos; <code>index.html</code> files when a layout changed. Because Dinou now performs <strong>Lazy On-Demand HTML Re-composition</strong> automatically whenever a layout is updated, the second parameter is <strong>deprecated and ignored</strong> (emitting a console warning if passed).
                  </AlertDescription>
                </Alert>
              </section>

              {/* 3.2 revalidatePage vs revalidateLayout vs revalidatePath */}
              <section id="revalidate-page-vs-path" className="mt-8 scroll-mt-20">
                <h3>3.2. <code>revalidatePage</code> vs. <code>revalidateLayout</code> vs. <code>revalidatePath</code></h3>
                <p>
                  Choose the server invalidation primitive that matches the exact scope of your data change:
                </p>

                <div className="not-prose overflow-x-auto rounded-lg border border-border my-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[180px]">Feature</TableHead>
                        <TableHead><code>revalidatePage(path)</code></TableHead>
                        <TableHead><code>revalidateLayout(path)</code></TableHead>
                        <TableHead><code>revalidatePath(path)</code></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-semibold text-xs">Page RSC (<code>page.rsc</code>)</TableCell>
                        <TableCell className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Regenerated</TableCell>
                        <TableCell className="text-xs text-muted-foreground font-medium">Untouched (0 <code>page.tsx</code> runs)</TableCell>
                        <TableCell className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Regenerated</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-semibold text-xs">Segment Layout (<code>layout.rsc</code>)</TableCell>
                        <TableCell className="text-xs text-muted-foreground font-medium">Untouched (0 <code>layout.tsx</code> runs)</TableCell>
                        <TableCell className="text-xs text-blue-600 dark:text-blue-400 font-medium">Regenerated in O(1)</TableCell>
                        <TableCell className="text-xs text-blue-600 dark:text-blue-400 font-medium">Regenerated (if layout exists)</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-semibold text-xs">HTML (<code>index.html</code>)</TableCell>
                        <TableCell className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Regenerated immediately for <code>path</code></TableCell>
                        <TableCell className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">Lazily re-composed on demand when visited</TableCell>
                        <TableCell className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Regenerated immediately for <code>path</code> (+ lazy for child routes)</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-semibold text-xs">Ideal Use Case</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Article edits, product price updates, leaf page mutations</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Navbar/sidebar updates, branding changes, layout-level stats</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Mutations that update both the segment&apos;s layout and its index page</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </section>

              {/* 3.3 Absolute and Relative Paths */}
              <section id="absolute-and-relative" className="mt-8 scroll-mt-20">
                <h3>3.3. Absolute &amp; Relative Route Paths</h3>
                <p>
                  All three path helpers—<code>revalidatePage</code>, <code>revalidateLayout</code>, and{" "}
                  <code>revalidatePath</code>—accept both absolute route pathnames (e.g.{" "}
                  <code>&quot;/catalog&quot;</code>, including routes backed by transparent <code>(group)</code>{" "}
                  folders or 0-segment <code>[[...slug]]</code> co-located layouts) and relative paths (<code>&quot;./&quot;</code>,{" "}
                  <code>&quot;..&quot;</code>, <code>&quot;../featured&quot;</code>) when called inside{" "}
                  <Link href="/docs/server-functions">Server Functions</Link>. Dinou resolves relative paths
                  against the automatic <code>x-dinou-current-path</code> request header attached by its client
                  Server Function proxy (so resolution works reliably even under strict{" "}
                  <code>Referrer-Policy: no-referrer</code> policies), falling back to the HTTP{" "}
                  <code>Referer</code> header and <code>ctx.req.path</code>:
                </p>

                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// src/products/server-functions.ts
"use server";

import { revalidatePath, revalidatePage, revalidateLayout } from "dinou/server";
import db from "@/lib/db";

export async function updateCategory(
  categoryId: string,
  data: { name: string }
) {
  await db.categories.update({ where: { id: categoryId }, data });

  // 1. Absolute paths:
  await revalidateLayout("/catalog"); // Layout-only O(1) update
  await revalidatePath("/catalog");   // Layout + index page update

  // 2. Relative paths inside Server Functions (resolved via x-dinou-current-path):
  // If invoked from /catalog/electronics/edit:
  await revalidatePage("./");          // -> /catalog/electronics/edit (leaf page only)
  await revalidateLayout("..");        // -> /catalog/electronics (parent layout only)
  await revalidatePath("../featured"); // -> /catalog/electronics/featured (layout + page)
}`}
                </CodeBlock>
                <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                  <strong>Rewritten Routes (<code>context.rewrite()</code>):</strong> When a Server Function is invoked from a route rewritten in <code>plugin.onRequest</code> (e.g. browser URL <code>/</code> rewritten to <code>/storefront/acme</code>), relative <code>revalidatePath(&quot;./&quot;)</code>, <code>revalidatePage(&quot;./&quot;)</code>, and <code>revalidateLayout(&quot;./&quot;)</code> automatically resolve against the <strong>internal rewritten path</strong> on the server and evict the matching <strong>public browser URL</strong> from the client router cache (see <Link href="/docs/plugins#url-rewrites" className="text-primary hover:underline font-medium">Internal URL Rewrites</Link>).
                </p>
              </section>
            </section>

            {/* 4. revalidateTag */}
            <section
              id="revalidate-tag"
              className="mt-12 pt-8 border-t scroll-mt-20"
            >
              <h2>
                4. <code>revalidateTag</code> (Cross-Cutting Invalidation)
              </h2>
              <p>
                Purges all static pages, layouts, and component subtrees tagged with a specific key string across
                your entire application with a single call:
              </p>

              <CodeBlock
                language="typescript"
                containerClassName="w-full overflow-hidden rounded-lg"
              >
{`// src/products/server-functions.ts
"use server";

import { revalidateTag } from "dinou/server";
import db from "@/lib/db";

export async function syncInventory() {
  // Invalidates all routes and slots carrying the "products" tag
  await revalidateTag("products");
}`}
              </CodeBlock>

              {/* 4.1 Tag Assignment */}
              <section id="tag-assignment" className="mt-6 scroll-mt-20">
                <h3>4.1. Tag Assignment (<code>getCacheTags</code>)</h3>
                <p>
                  To attach cache tags to a route, export <code>getCacheTags</code> from your{" "}
                  <code>page_functions.ts</code> (using <code>PageFunctions</code>) or{" "}
                  <code>layout_functions.ts</code> (using <code>LayoutFunctions</code>):
                </p>

                <div className="grid gap-6 md:grid-cols-2 not-prose my-4">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-2 font-semibold text-emerald-600 dark:text-emerald-400">
                        <Tag className="h-5 w-5" />
                        <span>Constant Array Export</span>
                      </div>
                    </CardHeader>
                    <CardContent className="text-sm space-y-2">
                      <p className="text-muted-foreground">
                        Ideal for fixed tags on static routes:
                      </p>
                      <CodeBlock language="typescript">
{`// src/blog/page_functions.ts
import type { PageFunctions } from "./dinou";

export const getCacheTags: PageFunctions["getCacheTags"] = [
  "blog",
  "marketing",
];`}
                      </CodeBlock>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-2 font-semibold text-blue-600 dark:text-blue-400">
                        <Database className="h-5 w-5" />
                        <span>Function Export (Sync/Async)</span>
                      </div>
                    </CardHeader>
                    <CardContent className="text-sm space-y-2">
                      <p className="text-muted-foreground">
                        Zero-boilerplate contextual typing via <code>&quot;./dinou&quot;</code>:
                      </p>
                      <CodeBlock language="typescript">
{`// src/products/[id]/page_functions.ts
import type { PageFunctions } from "./dinou";

export const getCacheTags: PageFunctions["getCacheTags"] = (params) => {
  // params?.id is inferred as string | undefined
  return ["products", \`product-\${params?.id}\`];
};`}
                      </CodeBlock>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-4 not-prose">
                  <p className="text-sm text-muted-foreground mb-2">
                    You can also pass the route pattern explicitly to <code>PageFunctions</code> (or{" "}
                    <code>LayoutFunctions</code>) imported from root <code>&quot;dinou&quot;</code>:
                  </p>
                  <CodeBlock language="typescript">
{`// src/products/[id]/page_functions.ts
import type { PageFunctions } from "dinou";

export const getCacheTags: PageFunctions<"/products/[id]">["getCacheTags"] = (
  params
) => {
  return ["products", \`product-\${params?.id}\`];
};`}
                  </CodeBlock>

                  <Alert className="border-blue-500/20 bg-blue-50/40 dark:bg-blue-950/20 mt-4">
                    <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    <AlertTitle className="text-sm font-semibold text-blue-900 dark:text-blue-200">
                      Transparent Sync and Async Support
                    </AlertTitle>
                    <AlertDescription className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      The type declaration remains identical whether <code>getCacheTags</code> is synchronous or <code>async</code> (such as querying a database or CMS with <code>await</code>). Dinou&apos;s return contract (<code>string[] | Promise&lt;string[]&gt;</code>) polymorphically accommodates both forms without requiring separate types.
                    </AlertDescription>
                  </Alert>
                </div>
              </section>

              {/* 4.2 Targeted Tag Resolution */}
              <section id="targeted-tag-resolution" className="mt-8 scroll-mt-20">
                <div className="flex items-center gap-3">
                  <h3 className="m-0">
                    4.2. Targeted Resolution (Layout vs Page vs Slot)
                  </h3>
                  <span className="inline-flex items-center rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 ring-1 ring-inset ring-emerald-500/20">
                    Intelligent Purge
                  </span>
                </div>

                <p className="mt-4">
                  In Dinou, <code>revalidateTag(tag)</code> inspects where the tag was defined and executes
                  the most surgical revalidation action possible:
                </p>

                <div className="grid gap-4 md:grid-cols-3 not-prose my-6">
                  <Card className="border-indigo-500/20 bg-indigo-50/30 dark:bg-indigo-950/20">
                    <CardHeader>
                      <div className="flex items-center gap-2 font-semibold text-indigo-600 dark:text-indigo-400 text-sm">
                        <Layers className="h-4 w-4" />
                        <span>Tag in Layout</span>
                      </div>
                    </CardHeader>
                    <CardContent className="text-xs text-muted-foreground space-y-1.5">
                      <p>Defined in <code>layout_functions.ts</code>.</p>
                      <p>
                        Dinou executes <strong><code>revalidateLayout(path)</code></strong>, regenerating{" "}
                        <strong>exclusively <code>layout.rsc</code></strong> in O(1) time (0 child pages executed).
                      </p>
                      <p>
                        When any child route is next visited, Dinou lazily re-composes its <code>index.html</code> on demand by combining the cached <code>page.rsc</code> with the fresh <code>layout.rsc</code>—guaranteeing zero hydration mismatches!
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-blue-500/20 bg-blue-50/30 dark:bg-blue-950/20">
                    <CardHeader>
                      <div className="flex items-center gap-2 font-semibold text-blue-600 dark:text-blue-400 text-sm">
                        <FileCode className="h-4 w-4" />
                        <span>Tag in Page</span>
                      </div>
                    </CardHeader>
                    <CardContent className="text-xs text-muted-foreground space-y-1.5">
                      <p>Defined in <code>page_functions.ts</code>.</p>
                      <p>
                        Dinou executes <strong><code>revalidatePage(path)</code></strong>, regenerating{" "}
                        <strong>exclusively <code>page.rsc</code> and <code>index.html</code></strong>.
                      </p>
                      <p>
                        Parent layouts remain completely untouched—even if the page shares a folder with a <code>layout.tsx</code>—avoiding unnecessary layout recompilations.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-purple-500/20 bg-purple-50/30 dark:bg-purple-950/20">
                    <CardHeader>
                      <div className="flex items-center gap-2 font-semibold text-purple-600 dark:text-purple-400 text-sm">
                        <Sliders className="h-4 w-4" />
                        <span>Tag in Slot</span>
                      </div>
                    </CardHeader>
                    <CardContent className="text-xs text-muted-foreground space-y-1.5">
                      <p>Defined in <code>&lt;DinouCacheSlot&gt;</code>.</p>
                      <p>
                        Dinou purges <strong>only the slot directory or KV key</strong> and splices the refreshed slot into any Static Shell that hosts it without re-running <code>layout.tsx</code> or <code>page.tsx</code>.
                      </p>
                      <p>
                        Mounted client views can also refresh the slot in place via <code>refreshSlot(tag)</code>.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </section>

              {/* 4.3 Golden Rules */}
              <section id="golden-rules" className="mt-8 scroll-mt-20">
                <h3>4.3. Golden Rules of Invalidation</h3>
                <p>
                  Follow these best practices to maintain optimal cache hit rates and minimum server CPU usage:
                </p>

                <div className="space-y-4 not-prose my-4">
                  <div className="p-4 rounded-lg border border-border bg-card">
                    <div className="flex items-center gap-2 font-semibold text-sm mb-1 text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>Rule 1: Surgical Layout Revalidation (O(1) Scale-Safe)</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Call <code>revalidateLayout(&quot;/dashboard&quot;)</code> or declare the tag <strong>only in <code>layout_functions.ts</code></strong> (e.g.{" "}
                      <code>[&quot;dashboard-shell&quot;]</code>). Dinou regenerates only <code>layout.rsc</code> immediately and lazily re-composes child <code>index.html</code> files on demand when visited—preventing both hydration mismatches on hard reloads (F5) and CPU avalanches on 100k+ page sites.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg border border-border bg-card">
                    <div className="flex items-center gap-2 font-semibold text-sm mb-1 text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>Rule 2: Surgical Page Revalidation</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Use <code>revalidatePage(&quot;/path&quot;)</code> or declare the tag <strong>only in{" "}
                      <code>page_functions.ts</code></strong> (e.g. <code>[&quot;post-view&quot;]</code>). Only that
                      concrete page and its HTML will recompile, reusing the cached parent layout chain.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg border border-border bg-card">
                    <div className="flex items-center gap-2 font-semibold text-sm mb-1 text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>Rule 3: Combined Layout + Page Invalidation</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      When a single mutation modifies data fetched by <em>both</em> a layout and a child page&apos;s own <code>getProps</code> / Server Component, use <code>revalidatePath(&quot;/dashboard&quot;)</code> (for a single route segment) or attach a shared tag to both <code>layout_functions.ts</code> and the specific affected <code>page_functions.ts</code> files.
                    </p>
                  </div>
                </div>
              </section>

              {/* 4.4 CacheSlot Invalidation */}
              <section id="cache-slot-revalidation" className="mt-8 scroll-mt-20">
                <h3>
                  4.4. Invalidating <code>&lt;DinouCacheSlot&gt;</code> Subtrees
                </h3>
                <p>
                  <code>revalidateTag</code> works seamlessly with micro-cached component subtrees created via{" "}
                  <code>&lt;DinouCacheSlot&gt;</code> (see{" "}
                  <Link href="/docs/3d-segmentation">3D Route Segmentation</Link> for vertical slot isolation):
                </p>

                <CodeBlock
                  language="tsx"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// Inside any page or layout Server Component:
import { Suspense } from "react";
import { DinouCacheSlot } from "dinou/server";
import { TrendingProducts, TrendingSkeleton } from "@/components/trending";

<Suspense fallback={<TrendingSkeleton />}>
  <DinouCacheSlot id="trending-grid" tag="trending" revalidate={600}>
    <TrendingProducts />
  </DinouCacheSlot>
</Suspense>

// In your Server Function:
"use server";

import { revalidateTag } from "dinou/server";

export async function refreshTrends() {
  // Matches custom tag/tags ("trending") or the slot's id ("trending-grid") directly
  await revalidateTag("trending");
  // Only the <TrendingProducts> slot payload is purged; the parent page stays cached!
}`}
                </CodeBlock>
              </section>

              {/* 4.5 Mid-ISR Status Transitions, Tombstones & Rollback Safety */}
              <section id="mid-isr-transitions" className="mt-8 scroll-mt-20">
                <h3>4.5. Mid-ISR Status Transitions, Tombstones &amp; Rollback Safety</h3>
                <p>
                  Real-world content is not always a static <code>200 OK</code> forever—products get discontinued, articles move to new URLs, and upstream APIs occasionally fail during a background refresh. Dinou&apos;s revalidation engine handles all three failure and lifecycle transitions safely:
                </p>

                <div className="grid gap-4 md:grid-cols-3 not-prose my-5 text-xs">
                  <div className="p-4 rounded-lg border border-border bg-card space-y-1.5">
                    <div className="font-semibold text-foreground flex items-center gap-1.5">
                      <AlertTriangle className="h-4 w-4 text-amber-500" />
                      <span>Mid-ISR Non-200 Transitions</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      If a previously cached static/PPR page starts returning <code>res.status(404)</code> / <code>410</code>, calls <code>redirect()</code>, or flips <code>validateParams()</code> to <code>false</code> during ISR regeneration, Dinou atomically transitions that route to live/tombstoned status (preserving causal <code>_old</code> snapshots for in-flight hydration) and records a distributed tombstone so sibling pods and Edge KV isolates never resurrect stale <code>200</code> HTML. If the route later returns <code>200</code> again, it automatically recovers back to cached static/PPR.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg border border-border bg-card space-y-1.5">
                    <div className="font-semibold text-foreground flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>Last-Known-Good Slot Rollback</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      If regenerating a <code>&lt;DinouCacheSlot&gt;</code> throws an unhandled database or network error during <code>revalidateTag()</code>, Dinou automatically rolls back and preserves the last-known-good <code>slot.json</code> and <code>slot.metadata.json</code> snapshot rather than leaving visitors with a broken widget.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg border border-border bg-card space-y-1.5">
                    <div className="font-semibold text-foreground flex items-center gap-1.5">
                      <Zap className="h-4 w-4 text-blue-500" />
                      <span>O(1) Tag Indexing &amp; Fast Edge Discovery</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      <code>FileSystemStorage</code> and <code>MemoryStorage</code> maintain an O(1) inverted tag index for near-instant <code>revalidateTag()</code> lookups regardless of cache size, while <code>CloudflareKVStorage</code> discovers tagged entries directly via <code>kv.list()</code> metadata with zero extra <code>kv.get()</code> roundtrips.
                    </p>
                  </div>
                </div>
              </section>
            </section>

            {/* 5. Client-Side Revalidation */}
            <section
              id="client-side-refresh"
              className="mt-12 pt-8 border-t scroll-mt-20"
            >
              <h2>
                5. Client-Side Surgical Revalidation &amp; Router Caching
              </h2>
              <p>
                Dinou provides a seamless SPA router experience with in-memory caching and granular refresh capabilities
                directly in the browser:
              </p>

              {/* 5.1 Router Caches */}
              <section id="router-caches" className="mt-6 scroll-mt-20">
                <h3>5.1. The Router Caches (<code>pageCache</code> &amp; <code>layoutCache</code>)</h3>
                <p>
                  The Dinou client router maintains two bounded LRU in-memory maps (max 50 entries each) in the browser tab, using your route&apos;s server <strong><code>revalidate</code> configuration as the single source of truth</strong> across both server and client:
                </p>

                <div className="grid gap-6 md:grid-cols-2 not-prose my-4">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-2 font-semibold text-blue-600 dark:text-blue-400">
                        <FileCode className="h-5 w-5" />
                        <span>pageCache (Page RSC Map)</span>
                      </div>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground space-y-2">
                      <p>
                        Stores RSC payloads for visited routes and obeys <code>X-Dinou-Cache-Mode</code> /{" "}
                        <code>X-Dinou-Revalidate</code> (plus initial inline SSR metadata):{" "}
                        <strong>dynamic</strong> (<code>revalidate = 0</code> / implicit bailout) and{" "}
                        <strong>PPR</strong> routes automatically re-fetch fresh on forward <code>&lt;Link&gt;</code>{" "}
                        visits, <strong>static ISR</strong> routes (<code>revalidate = N</code>) expire after{" "}
                        <code>N</code> seconds, and <strong>permanent static</strong> routes stay cached for 0ms hits
                        until LRU eviction, <code>X-Dinou-Revalidated</code>, or <code>&lt;Link fresh&gt;</code>. Browser
                        Back/Forward (<code>popstate</code>) is always instant from memory.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-2 font-semibold text-indigo-600 dark:text-indigo-400">
                        <Layers className="h-5 w-5" />
                        <span>layoutCache (Layout Preservation)</span>
                      </div>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground space-y-2">
                      <p>
                        When navigating between sibling pages sharing a layout (e.g. from <code>/dashboard/analytics</code>{" "}
                        to <code>/dashboard/settings</code>), the layout is <strong>neither re-fetched nor re-mounted</strong>.
                        Video players keep playing, inputs keep focus, and sidebar scroll positions persist unbroken.
                        When re-entering a dynamic or expired-ISR layout from another layout branch, Dinou automatically fetches a fresh layout payload.
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <div className="not-prose overflow-x-auto rounded-lg border border-border my-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Route Mode</TableHead>
                        <TableHead>Forward <code>&lt;Link&gt;</code> / <code>router.push()</code></TableHead>
                        <TableHead><code>&lt;Link fresh&gt;</code> / <code>&#123; fresh: true &#125;</code></TableHead>
                        <TableHead>Back / Forward (<code>popstate</code>)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="text-xs font-semibold text-blue-600 dark:text-blue-400">Dynamic (<code>revalidate = 0</code> / bailout)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Always fresh (volatile on forward nav)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Always fresh + skips hover prefetch</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Instant from cache</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">PPR (<code>ppr = true</code>)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Always fresh (live dynamic holes)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Always fresh + skips hover prefetch</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Instant from cache</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="text-xs font-semibold text-amber-600 dark:text-amber-400">Static ISR (<code>revalidate = N &gt;= 1</code>)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Cached for <code>N</code>s, then auto-expires</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Bypasses even within <code>N</code>s window</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Instant from cache</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="text-xs font-semibold text-purple-600 dark:text-purple-400">Static Permanent (<code>false</code> / omitted)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Cached until LRU (50), <code>X-Dinou-Revalidated</code>, or <code>fresh</code></TableCell>
                        <TableCell className="text-xs text-muted-foreground">Bypasses client cache immediately</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Instant from cache</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </section>

              {/* 5.2 Link fresh */}
              <section id="link-fresh" className="mt-8 scroll-mt-20">
                <h3>5.2. Bypassing Client Cache with <code>&lt;Link fresh&gt;</code></h3>
                <p>
                  Because <strong>dynamic</strong> routes (<code>revalidate = 0</code> or implicit bailout), <strong>PPR</strong> routes, <strong>expired ISR</strong> routes, and same-tab Server Function <code>revalidate*()</code> mutations already refresh automatically on normal <code>&lt;Link&gt;</code> navigation, reserve <code>&lt;Link fresh&gt;</code> (or <code>router.push(url, &#123; fresh: true &#125;)</code>) for bypassing an <strong>unexpired Static or ISR</strong> client cache window (e.g., picking up an out-of-band CMS webhook or another user&apos;s edit) or explicitly skipping hover prefetch:
                </p>

                <CodeBlock
                  language="tsx"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`import { Link } from "dinou";

// Bypasses client pageCache even within an unexpired Static / ISR TTL window
// (and skips hover prefetch), issuing a live no-store RSC request on click.
<Link href="/catalog" fresh>
  Check Latest Catalog
</Link>`}
                </CodeBlock>

                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> <code>&lt;Link fresh&gt;</code> evicts the browser&apos;s in-memory cache for that
                  destination; it does not clear static files on the server. If the server route has an unexpired static
                  cache that has not been revalidated on the server, the server will return its current stored RSC payload.
                </p>
              </section>

              {/* 5.3 router.refresh */}
              <section id="router-refresh" className="mt-8 scroll-mt-20">
                <div className="flex items-center gap-3">
                  <h3 className="m-0">
                    5.3. <code>router.refresh()</code> &amp; Layout Invalidation
                  </h3>
                  <span className="inline-flex items-center rounded-md bg-purple-500/10 px-2 py-0.5 text-xs font-semibold text-purple-600 dark:text-purple-400 ring-1 ring-inset ring-purple-500/20">
                    layout: true
                  </span>
                </div>

                <p className="mt-4">
                  The <code>useRouter()</code> hook provides a powerful <code>refresh()</code> method that reconciles
                  React components without losing ephemeral client state (such as input focus, form draft text, or scroll position):
                </p>

                <CodeBlock
                  language="tsx"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`"use client";

import { useRouter } from "dinou";

export function RefreshControl() {
  const router = useRouter();

  // 1. Standard Soft Refresh (Default)
  // Clears only pageCache; leaves layoutCache intact (1 network request, 0 layout flicker)
  const handlePageRefresh = () => {
    router.refresh();
  };

  // 2. Full Refresh (Including Layout Shell)
  // Clears pageCache AND purges active layoutCache (fetches both fresh layout & page)
  const handleGlobalRefresh = () => {
    router.refresh({ layout: true });
  };

  return (
    <div className="flex gap-2">
      <button onClick={handlePageRefresh}>Refresh Page</button>
      <button onClick={handleGlobalRefresh}>Refresh All (Shell + Page)</button>
    </div>
  );
}`}
                </CodeBlock>

                <div className="not-prose overflow-x-auto rounded-lg border border-border my-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Method Call</TableHead>
                        <TableHead><code>pageCache</code></TableHead>
                        <TableHead><code>layoutCache</code></TableHead>
                        <TableHead>RSC Network Requests</TableHead>
                        <TableHead>Best For</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">router.refresh()</TableCell>
                        <TableCell className="text-xs text-amber-600 dark:text-amber-400 font-medium">Deleted</TableCell>
                        <TableCell className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Preserved</TableCell>
                        <TableCell className="text-xs font-semibold">1 (page only)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Post-mutation updates, comment submissions, data table refreshes</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">router.refresh({`{ layout: true }`})</TableCell>
                        <TableCell className="text-xs text-amber-600 dark:text-amber-400 font-medium">Deleted</TableCell>
                        <TableCell className="text-xs text-amber-600 dark:text-amber-400 font-medium">Deleted</TableCell>
                        <TableCell className="text-xs font-semibold">2 (layout + page)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Tenant switching, avatar changes, global theme or org updates in navbar</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </section>

              {/* 5.4 refreshSlot */}
              <section id="refresh-slot" className="mt-8 scroll-mt-20">
                <h3>
                  5.4. <code>refreshSlot</code> &amp; <code>router.refreshSlot</code>
                </h3>
                <p>
                  To refresh an isolated <code>&lt;DinouCacheSlot&gt;</code> subtree in place without re-rendering
                  sibling components or parent pages, use <code>refreshSlot(idOrTag, options)</code> (or{" "}
                  <code>router.refreshSlot(idOrTag, options)</code>). Both return a <code>Promise&lt;void&gt;</code>{" "}
                  and accept a unique slot <code>id</code>, a shared cache <code>tag</code> (refreshing every matching
                  slot carrying that tag), or <code>&quot;*&quot;</code> (refreshing all mounted slots on the active view
                  plus session-cached slots from previously visited pages):
                </p>

                <CodeBlock
                  language="tsx"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`"use client";

import { useState } from "react";
import { refreshSlot, useRouter } from "dinou";

export function LiveAnalyticsButton() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const handleUpdate = async () => {
    setIsPending(true);
    try {
      // 1. Refresh a single slot ID (or pass a shared tag / "*" for all mounted slots):
      await refreshSlot("analytics-summary", { fresh: true });

      // 2. Or via router instance (identical Promise<void> signature and options):
      // await router.refreshSlot("analytics-summary", { fresh: true });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <button onClick={handleUpdate} disabled={isPending}>
      {isPending ? "Refreshing..." : "Live Refresh Metrics"}
    </button>
  );
}`}
                </CodeBlock>

                <div className="grid gap-4 md:grid-cols-2 not-prose my-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-2 font-semibold text-sm">
                        <RefreshCw className="h-4 w-4 text-blue-500" />
                        <span>Default (Omitted or <code>fresh: false</code>)</span>
                      </div>
                    </CardHeader>
                    <CardContent className="text-xs text-muted-foreground space-y-1.5 leading-relaxed">
                      <p>
                        Respects the server storage cache. If the slot has not exceeded its <code>revalidate</code> TTL, the server returns the cached JSX directly without re-executing the component.
                      </p>
                      <p>
                        <strong>Use Case:</strong> Bringing the client DOM in sync with existing server state (for instance, after a Server Function or background task has already executed <code>revalidateTag</code>).
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-indigo-500/20 bg-indigo-50/20 dark:bg-indigo-950/20">
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-2 font-semibold text-sm text-indigo-600 dark:text-indigo-400">
                        <Zap className="h-4 w-4" />
                        <span>With <code>fresh: true</code> (Forced Server Recomputation)</span>
                      </div>
                    </CardHeader>
                    <CardContent className="text-xs text-muted-foreground space-y-1.5 leading-relaxed">
                      <p>
                        Bypasses any unexpired server cache, forces Dinou to immediately re-evaluate the slot&apos;s Server Component, updates the slot cache, and automatically splices the fresh slot into the host route&apos;s cached static/PPR HTML shell without re-executing <code>page.tsx</code> or <code>layout.tsx</code>—so subsequent hard reloads (F5) also serve the updated UI!
                      </p>
                      <p>
                        <strong>Use Case:</strong> Explicit user-initiated refresh triggers (such as clicking a &quot;Live Sync&quot; button) where the user demands live data regardless of remaining TTL.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </section>

              {/* 5.5 Automatic Server-to-Client Cache Sync */}
              <section id="auto-client-cache-sync" className="mt-8 scroll-mt-20">
                <h3>5.5. Automatic Client Cache Sync (<code>X-Dinou-Revalidated</code>)</h3>
                <p>
                  You do not need to manually wire <code>&lt;Link fresh&gt;</code> everywhere after a mutation. Dinou automatically synchronizes server invalidations with the browser&apos;s in-memory router caches:
                </p>
                <ul>
                  <li>
                    <strong>Server Function Revalidation Hints (<code>X-Dinou-Revalidated</code>):</strong> Whenever a Server Function calls <code>revalidatePage()</code>, <code>revalidateLayout()</code>, <code>revalidatePath()</code>, or <code>revalidateTag()</code>, Dinou automatically attaches an <code>X-Dinou-Revalidated</code> response header (or streaming Flight directive). The browser router intercepts it and surgically evicts every matching entry from <code>pageCache</code> and <code>layoutCache</code>—including already-prefetched links—so the next navigation fetches fresh server output automatically.
                  </li>
                  <li>
                    <strong>Fresh Redirects from Server Functions:</strong> Returning <code>redirect(&quot;/orders&quot;)</code> from a Server Function automatically navigates with <code>&#123; fresh: true &#125;</code> so the destination view never shows a stale cached snapshot.
                  </li>
                  <li>
                    <strong>Unified <code>revalidate</code>-Driven Freshness (Dynamic, PPR &amp; ISR TTLs):</strong> Forward navigations (<code>&lt;Link&gt;</code>, <code>router.push</code>) automatically keep <strong>Dynamic</strong> routes (<code>revalidate = 0</code> or implicit cookie/header/query bailout) and <strong>PPR</strong> routes fresh on every <code>A &rarr; B &rarr; A</code> re-visit, and automatically expire client-cached <strong>Static ISR</strong> entries (<code>revalidate = N &gt;= 1</code>) once <code>N</code> seconds elapse—without needing <code>&lt;Link fresh&gt;</code>.
                  </li>
                </ul>
              </section>
            </section>

            {/* 6. Storage Adapters */}
            <section
              id="storage-adapters"
              className="mt-12 pt-8 border-t scroll-mt-20"
            >
              <h2>
                6. Pluggable Storage Adapters
              </h2>

              {/* 6.1 Distributed Problem */}
              <section id="distributed-problem" className="mt-6 scroll-mt-20">
                <h3>6.1. Why Adapters Matter for Revalidation</h3>

                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  Revalidation (<code className="text-foreground">revalidatePage</code>, <code className="text-foreground">revalidateLayout</code>, <code className="text-foreground">revalidatePath</code>,{" "}
                  <code className="text-foreground">revalidateTag</code>) is fundamentally the process of{" "}
                  <strong>purging and rebuilding static cache artifacts</strong>. To understand why storage adapters exist,
                  it helps to see what Dinou actually stores and where those files live.
                </p>

                {/* What Dinou Stores Box */}
                <div className="not-prose my-6 rounded-xl border border-border/70 bg-gradient-to-br from-card/80 via-card to-muted/20 p-5 shadow-sm">
                  <div className="flex items-center gap-2.5 font-semibold text-sm text-foreground mb-3">
                    <div className="p-1.5 rounded-md bg-primary/10 text-primary">
                      <Layers className="h-4 w-4" />
                    </div>
                    <span>What Dinou Persists in the Cache Layer</span>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3 text-xs">
                    <div className="rounded-lg border border-border/50 bg-background/60 p-3 space-y-1">
                      <div className="font-semibold font-mono text-primary text-[13px]">index.html</div>
                      <p className="text-muted-foreground leading-relaxed">
                        Pre-rendered static HTML delivered immediately to web crawlers and initial browser page loads.
                      </p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-background/60 p-3 space-y-1">
                      <div className="font-semibold font-mono text-primary text-[13px]">page.rsc / layout.rsc</div>
                      <p className="text-muted-foreground leading-relaxed">
                        Serialized React Server Components streams consumed by Dinou&apos;s client router during SPA transitions.
                      </p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-background/60 p-3 space-y-1">
                      <div className="font-semibold font-mono text-primary text-[13px]">Tag Metadata</div>
                      <p className="text-muted-foreground leading-relaxed">
                        Expiration timestamps, ISR time-to-live (TTL), and assigned cache tags for surgical resolution.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3 Real-World Challenges Grid */}
                <div className="not-prose grid gap-4 sm:grid-cols-3 my-6">
                  {/* Challenge 1: Single Node vs Clusters */}
                  <div className="rounded-xl border border-blue-500/20 bg-blue-500/[0.03] dark:bg-blue-500/[0.06] p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 font-semibold text-sm text-blue-600 dark:text-blue-400 mb-2">
                        <Server className="h-4 w-4" />
                        <span>Clustered Deployments</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        By default, Dinou writes to local disk (<code className="text-foreground">FileSystemStorage</code>).
                        If you scale to 4 Kubernetes pods or Docker containers behind a load balancer, each pod has an isolated disk.
                        Without a shared adapter, a purge on Pod A leaves Pods B, C, and D serving stale cache.
                      </p>
                    </div>
                    <div className="mt-3 pt-3 border-t border-blue-500/15 text-[11px] font-medium text-blue-600 dark:text-blue-300 flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Solved by RedisStorage (shared cluster state)</span>
                    </div>
                  </div>

                  {/* Challenge 2: Edge Serverless */}
                  <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.03] dark:bg-amber-500/[0.06] p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 font-semibold text-sm text-amber-600 dark:text-amber-400 mb-2">
                        <Globe className="h-4 w-4" />
                        <span>Edge &amp; Serverless (Zero-Config)</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        In serverless runtimes like Cloudflare Workers, there is no writable filesystem. Dinou auto-binds to your{" "}
                        <code className="text-foreground font-mono">DINOU_CACHE</code> KV namespace at runtime.
                        You <strong>never configure dinou.config.ts</strong>—simply add the KV binding to{" "}
                        <code className="text-foreground font-mono">wrangler.toml</code>. Deno Deploy works identically with zero-config Deno KV.
                      </p>
                    </div>
                    <div className="mt-3 pt-3 border-t border-amber-500/15 text-[11px] font-medium text-amber-600 dark:text-amber-300 flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Zero-config auto-activation (Edge KV)</span>
                    </div>
                  </div>

                  {/* Challenge 3: CI / Testing */}
                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.03] dark:bg-emerald-500/[0.06] p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 font-semibold text-sm text-emerald-600 dark:text-emerald-400 mb-2">
                        <Cpu className="h-4 w-4" />
                        <span>Fast Testing &amp; Mocking</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Unit tests, CI pipelines, and ephemeral mock runs require ultra-fast execution without disk clutter
                        or external database infrastructure dependencies.
                      </p>
                    </div>
                    <div className="mt-3 pt-3 border-t border-emerald-500/15 text-[11px] font-medium text-emerald-600 dark:text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Solved by MemoryStorage (ephemeral RAM Map)</span>
                    </div>
                  </div>
                </div>

                {/* Zero Code Modifications Takeaway */}
                <div className="not-prose my-6 rounded-xl border border-border/80 bg-card p-4">
                  <div className="flex items-center gap-2 font-semibold text-sm text-foreground mb-1.5">
                    <Database className="h-4 w-4 text-primary" />
                    <span>Zero Code Modifications Across Infrastructures</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Because your application code only interacts with high-level revalidation functions like{" "}
                    <code className="text-foreground font-mono">revalidateTag(&quot;products&quot;)</code> or{" "}
                    <code className="text-foreground font-mono">revalidatePath(&quot;/catalog&quot;)</code>, your UI and
                    server components remain 100% identical whether you run on a single local Node.js VPS (<code className="text-foreground font-mono">FileSystemStorage</code>),
                    scale to a multi-pod Kubernetes cluster (<code className="text-foreground font-mono">RedisStorage</code> in <code className="text-foreground font-mono">dinou.config.ts</code>),
                    or deploy to global Cloudflare Workers (automatic <code className="text-foreground font-mono">CloudflareKVStorage</code> via <code className="text-foreground font-mono">wrangler.toml</code>).
                  </p>
                </div>
              </section>

              {/* 6.2 Supported Adapters */}
              <section id="adapter-catalog" className="mt-8 scroll-mt-20">
                <h3>6.2. Supported Storage Adapters &amp; Configuration</h3>

                <div className="not-prose overflow-x-auto rounded-lg border border-border my-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Adapter Class</TableHead>
                        <TableHead>Target Environment</TableHead>
                        <TableHead>Characteristics</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">FileSystemStorage</TableCell>
                        <TableCell className="text-xs">Node.js / Bun / Docker</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Default. Zero config, atomic file writes in <code>.dinou/dist2</code>.</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">RedisStorage</TableCell>
                        <TableCell className="text-xs">Distributed Clusters</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Shared cluster cache across Kubernetes pods or multi-container VPS (default prefix <code>&quot;dinou:cache:&quot;</code>, lazy <code>.dinou/dist2</code> hydration, cluster tombstones, and bounded <code>timeoutMs</code> = <code>5000</code> ms).</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">CloudflareKVStorage</TableCell>
                        <TableCell className="text-xs">Cloudflare Workers</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Globally replicated edge KV auto-bound via <code>DINOU_CACHE</code> in <code>wrangler.toml</code> (zero config). Supports cross-isolate tombstones, zero-<code>kv.get()</code> <code>kv.list()</code> tag discovery, automatic <code>&gt;1024 B</code> metadata overflow handling, and bounded <code>timeoutMs</code> (default <code>5000</code> ms).</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">DenoKVStorage</TableCell>
                        <TableCell className="text-xs">Deno Deploy / Deno KV</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Built-in distributed ACID key-value store auto-bound via <code>Deno.openKv()</code> (zero config) with cross-isolate tombstones, tag invalidations, batched chunk writes for large pages/slots (&gt;800 KiB), atomic multi-chunk cleanup, and bounded <code>timeoutMs</code> (default <code>5000</code> ms).</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">MemoryStorage</TableCell>
                        <TableCell className="text-xs">Testing / CI / Serverless Fallback</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Isolated in-memory ephemeral Map for unit tests, read-only containers, and Netlify/Edge fallbacks (<code>hydrateFromDisk: false</code> by default; pass <code>&#123; hydrateFromDisk: true &#125;</code> to lazily hydrate pre-rendered <code>.dinou/dist2</code> artifacts on read-only filesystems).</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>

                <p className="mt-4 text-sm text-muted-foreground">
                  In Node.js / Bun environments, override the default local disk storage by declaring a distributed adapter
                  (such as <code className="text-foreground font-mono">RedisStorage</code>) in{" "}
                  <code className="text-foreground font-semibold">dinou.config.ts</code> (or <code className="text-foreground font-mono">dinou.config.js</code>).
                  During <code>npm run build</code>, static generation still writes exclusively to <code>.dinou/dist2</code> without touching Redis, and at runtime cold pods lazily hydrate pre-rendered artifacts into Redis on first access (compatible with <code>redis</code> v4/v5, <code>ioredis</code>, and <code>@upstash/redis</code>):
                </p>

                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// dinou.config.ts
import { defineConfig } from "dinou";
import { RedisStorage } from "dinou/server";
import { createClient } from "redis";

const redis = createClient({ url: process.env.REDIS_URL });
await redis.connect();

export default defineConfig({
  // Accepts an optional string prefix (default "dinou:cache:")
  // or options object: { prefix?: string; hydrateFromDisk?: boolean; timeoutMs?: number }
  storage: new RedisStorage(redis, {
    prefix: "dinou:cache:",
    timeoutMs: 5000, // Per-operation timeout (default 5000ms or DINOU_STORAGE_TIMEOUT_MS; 0 disables)
  }),
});`}
                </CodeBlock>

                <Alert className="not-prose my-5 border-amber-500/20 bg-amber-50/40 dark:bg-amber-950/20">
                  <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <AlertTitle className="text-xs font-semibold text-amber-900 dark:text-amber-200">
                    Fault-Tolerant Outage Degradation &amp; Request-Scoped Timeouts
                  </AlertTitle>
                  <AlertDescription className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    <code>RedisStorage</code>, <code>CloudflareKVStorage</code>, and <code>DenoKVStorage</code> enforce a bounded per-operation I/O timeout (<code>timeoutMs</code>, default <code>5000</code> ms, configurable via <code>DINOU_STORAGE_TIMEOUT_MS</code>, or <code>0</code> to disable). If a remote store hangs or throws <code>ECONNREFUSED</code>/<code>503</code>, Dinou short-circuits remaining storage reads for that single request (avoiding cascading <code>N × timeoutMs</code> stalls), degrades cleanly to live <code>200 OK</code> SSR/RSC/Slot rendering without <code>500</code> errors or leaked SWR locks, never poisons in-memory tombstones or inverted tag indexes on failed writes/deletes, and resumes caching automatically on the very next request once the backend recovers.
                  </AlertDescription>
                </Alert>

                {/* MemoryStorage Deep Dive Box */}
                <div className="not-prose my-6 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.02] dark:bg-emerald-500/[0.04] p-5 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-semibold text-sm text-foreground">
                      <div className="p-1.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        <Cpu className="h-4 w-4" />
                      </div>
                      <span>Why Use MemoryStorage? Key Benefits &amp; Use Cases</span>
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold ring-1 ring-inset ring-emerald-500/20">
                      RAM Map • Zero Disk I/O
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Unlike <code className="text-foreground font-mono">FileSystemStorage</code> (which writes physical files to disk)
                    or <code className="text-foreground font-mono">RedisStorage</code> (which communicates over network TCP),{" "}
                    <code className="text-foreground font-mono">MemoryStorage</code> keeps all cached HTML, RSC streams, and tag
                    metadata exclusively inside a JavaScript <code className="text-foreground font-mono">Map</code> in process memory.
                    When the process exits, memory is instantly freed with zero disk traces.
                  </p>

                  {/* 4 Practical Advantages Grid */}
                  <div className="grid gap-3 sm:grid-cols-2 text-xs">
                    <div className="rounded-lg border border-border/60 bg-card/60 p-3 space-y-1">
                      <div className="flex items-center gap-1.5 font-semibold text-foreground text-[12px]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        <span>1. Instant, Pollution-Free Unit Tests</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed text-[11px]">
                        Writing to disk in Vitest/Jest causes test cross-talk (Test 1 leaves cache files that break Test 2).
                        Calling <code className="text-foreground font-mono">setStorageAdapter(new MemoryStorage())</code> gives every
                        test a pristine, isolated store in 0 microseconds without cleaning temp folders.
                      </p>
                    </div>

                    <div className="rounded-lg border border-border/60 bg-card/60 p-3 space-y-1">
                      <div className="flex items-center gap-1.5 font-semibold text-foreground text-[12px]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        <span>2. Zero-Infra CI Pipelines (GitHub Actions)</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed text-[11px]">
                        Validate full ISR and revalidation lifecycles (<code className="text-foreground font-mono">revalidateTag</code>,{" "}
                        <code className="text-foreground font-mono">revalidatePath</code>) in automated CI runners without provisioning
                        or maintaining external Redis service containers.
                      </p>
                    </div>

                    <div className="rounded-lg border border-border/60 bg-card/60 p-3 space-y-1">
                      <div className="flex items-center gap-1.5 font-semibold text-foreground text-[12px]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        <span>3. Hardened Read-Only Docker Containers</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed text-[11px]">
                        In high-security enterprise environments running with <code className="text-foreground font-mono">docker --read-only</code>,
                        local filesystem writes fail with <code className="text-foreground font-mono">EROFS</code>. MemoryStorage
                        enables full caching and revalidation purely inside container RAM.
                      </p>
                    </div>

                    <div className="rounded-lg border border-border/60 bg-card/60 p-3 space-y-1">
                      <div className="flex items-center gap-1.5 font-semibold text-foreground text-[12px]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        <span>4. Resilient Serverless &amp; Edge Fallback</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed text-[11px]">
                        On Cloudflare Workers without a <code className="text-foreground font-mono">DINOU_CACHE</code> KV
                        binding—or on Netlify Functions v2 (where Dinou initializes <code className="text-foreground font-mono">new MemoryStorage(&#123; hydrateFromDisk: true &#125;)</code> by default)—Dinou operates cleanly inside runtime memory without crashing.
                      </p>
                    </div>
                  </div>

                  {/* Code Example */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-semibold text-foreground">Implementation Examples:</span>
                    <CodeBlock
                      language="typescript"
                      containerClassName="w-full overflow-hidden rounded-lg text-xs"
                    >
{`// 1. In dinou.config.ts (conditional for CI / test environment)
import { defineConfig } from "dinou";
import { MemoryStorage, RedisStorage } from "dinou/server";

export default defineConfig({
  // Use in-memory cache during tests to avoid external database dependencies
  storage: process.env.NODE_ENV === "test"
    ? new MemoryStorage()
    : new RedisStorage(redisClient, "dinou:cache:"),
});

// 2. Or directly in your test suite (Vitest / Jest) for total test isolation
import { setStorageAdapter, MemoryStorage, revalidateTag } from "dinou/server";
import { beforeEach, test, expect } from "vitest";

beforeEach(() => {
  // Reset cache state with a clean, isolated in-memory store before every test
  setStorageAdapter(new MemoryStorage());
});`}
                    </CodeBlock>
                  </div>
                </div>

                <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
                  <strong>Note for external worker scripts:</strong> If you run standalone background scripts or CLI tools outside
                  the Dinou web server that need to perform cache purges, you can imperatively bind the storage adapter using{" "}
                  <code className="text-foreground font-mono">setStorageAdapter(adapter)</code> or inspect the active instance via{" "}
                  <code className="text-foreground font-mono">getStorageAdapter()</code> from{" "}
                  <code className="text-foreground font-mono">&quot;dinou/server&quot;</code>.
                </p>
              </section>
            </section>

            {/* 7. Webhook Integrations */}
            <section
              id="security-and-webhooks"
              className="mt-12 pt-8 border-t scroll-mt-20"
            >
              <h2>
                7. Webhook Integrations (Headless CMS)
              </h2>
              <p>
                External events, such as a Headless CMS (Sanity, Strapi, Contentful) publishing content or an e-commerce inventory sync, can trigger on-demand revalidation in Dinou. Webhook endpoints are created via{" "}
                <Link href="/docs/plugins">Web Standards Plugins</Link> using the <code>onRequest</code> hook in{" "}
                <code className="text-foreground font-semibold">dinou.config.ts</code> (or <code className="text-foreground font-mono">dinou.config.js</code>):
              </p>

              <CodeBlock
                language="typescript"
                containerClassName="w-full overflow-hidden rounded-lg my-4"
              >
{`// dinou.config.ts
import { defineConfig } from "dinou";
import { revalidateTag, revalidatePage, revalidateLayout, revalidatePath } from "dinou/server";

interface RevalidatePayload {
  tag?: string;
  page?: string;
  layout?: string;
  path?: string;
}

export default defineConfig({
  plugins: [
    {
      name: "revalidation-webhook",
      async onRequest(request) {
        const url = new URL(request.url);

        // Intercept POST requests to /api/revalidate
        if (url.pathname === "/api/revalidate" && request.method === "POST") {
          try {
            const { tag, page, layout, path } =
              (await request.json()) as RevalidatePayload;

            if (tag) {
              await revalidateTag(tag);
            }
            if (page) {
              // Surgical page-only revalidation
              await revalidatePage(page);
            }
            if (layout) {
              // Surgical O(1) layout-only revalidation (lazy HTML re-composition)
              await revalidateLayout(layout);
            }
            if (path) {
              // Combined segment revalidation (layout + page)
              await revalidatePath(path);
            }

            return Response.json({ revalidated: true, timestamp: Date.now() });
          } catch (err: unknown) {
            const message =
              err instanceof Error ? err.message : "Invalid webhook payload";
            return Response.json({ error: message }, { status: 500 });
          }
        }
      },
    },
  ],
});`}
              </CodeBlock>

              <div className="border border-blue-500/20 bg-blue-50/30 dark:bg-blue-950/20 rounded-lg p-4 not-prose my-6">
                <div className="flex items-center gap-2 font-semibold text-blue-600 dark:text-blue-400 mb-1">
                  <Info className="h-5 w-5" />
                  <span>Production Tip: Securing Public Webhook Endpoints</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  In production, verify an authorization header (such as <code>request.headers.get(&quot;authorization&quot;) === `Bearer ...`</code>) or a cryptographic HMAC webhook signature from your CMS provider to ensure only authorized callers can trigger revalidation cycles.
                </p>
              </div>
            </section>

            {/* 8. Strategy Comparison Matrix */}
            <section
              id="strategy-matrix"
              className="mt-12 pt-8 border-t scroll-mt-20"
            >
              <h2>
                8. Strategy Comparison Matrix
              </h2>
              <p>
                Comprehensive reference guide for choosing the optimal invalidation and refresh mechanism in Dinou:
              </p>

              {/* 8.1 Server Matrix */}
              <section id="server-matrix" className="mt-8 scroll-mt-20">
                <h3>8.1. Server-Side Invalidation Mechanisms</h3>
                <p className="text-sm text-muted-foreground">
                  Executed inside Server Functions, Webhook plugins, or route configurations to purge server-side HTML,
                  React Server Component payloads, and storage caches:
                </p>

                <div className="not-prose overflow-x-auto rounded-lg border border-border my-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[230px]">Mechanism</TableHead>
                        <TableHead>Invocation Context</TableHead>
                        <TableHead>Invalidation Scope (Server)</TableHead>
                        <TableHead>Primary Use Case</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">revalidate = N</TableCell>
                        <TableCell className="text-xs text-muted-foreground"><code>page / layout_functions.ts</code></TableCell>
                        <TableCell className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Time-based SWR cache TTL</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Automatic background freshness for low-to-medium dynamic content.</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">revalidatePage(path)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Server Function / Webhook Plugin</TableCell>
                        <TableCell className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Target page only (HTML + RSC)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Surgical route mutation; guarantees zero impact on parent layout shells.</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">revalidateLayout(path)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Server Function / Webhook Plugin</TableCell>
                        <TableCell className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Target layout only (O(1) <code>layout.rsc</code> + lazy HTML)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Surgical layout mutation; child pages lazily re-compose HTML on demand with 0 <code>page.tsx</code> runs.</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">revalidatePath(path)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Server Function / Webhook Plugin</TableCell>
                        <TableCell className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Target layout segment + page</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Combined segment mutation when both the segment&apos;s layout and page update.</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">revalidateTag(tag)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Server Function / Webhook Plugin</TableCell>
                        <TableCell className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Matching layout, page, or &lt;DinouCacheSlot&gt;</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Cross-cutting surgical purge of any tagged layout, page, or micro-slot.</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </section>

              {/* 8.2 Client Matrix */}
              <section id="client-matrix" className="mt-10 scroll-mt-20">
                <h3>8.2. Client-Side Router Refresh Mechanisms</h3>
                <p className="text-sm text-muted-foreground">
                  Executed inside Client Components and user interactions to invalidate browser router caches
                  without triggering a full browser window reload (F5):
                </p>

                <div className="not-prose overflow-x-auto rounded-lg border border-border my-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[230px]">Mechanism</TableHead>
                        <TableHead>Invocation Context</TableHead>
                        <TableHead>Client Cache Impact</TableHead>
                        <TableHead>Preserves UI State?</TableHead>
                        <TableHead>Bypasses Server Storage?</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">&lt;Link fresh&gt;</TableCell>
                        <TableCell className="text-xs text-muted-foreground"><code>&lt;Link&gt;</code> navigation</TableCell>
                        <TableCell className="text-xs text-amber-600 dark:text-amber-400 font-semibold">Bypasses &amp; evicts <code>pageCache</code> (even within an unexpired static/ISR TTL) &amp; skips hover prefetch</TableCell>
                        <TableCell className="text-xs text-muted-foreground">No (navigates to route)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">No (serves server storage cache)</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">router.refresh()</TableCell>
                        <TableCell className="text-xs text-muted-foreground"><code>useRouter()</code> hook</TableCell>
                        <TableCell className="text-xs text-amber-600 dark:text-amber-400 font-semibold">Evicts <code>pageCache</code> for current URL</TableCell>
                        <TableCell className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Yes (inputs, scroll, layout preserved)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">No (serves server storage cache)</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">router.refresh({`{ layout: true }`})</TableCell>
                        <TableCell className="text-xs text-muted-foreground"><code>useRouter()</code> hook</TableCell>
                        <TableCell className="text-xs text-amber-600 dark:text-amber-400 font-semibold">Evicts both <code>pageCache</code> &amp; <code>layoutCache</code></TableCell>
                        <TableCell className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Yes (inputs &amp; scroll preserved; layout re-renders)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">No (serves server storage cache)</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">refreshSlot(idOrTag, [options])</TableCell>
                        <TableCell className="text-xs text-muted-foreground"><code>refreshSlot</code> / <code>useRouter()</code></TableCell>
                        <TableCell className="text-xs text-amber-600 dark:text-amber-400 font-semibold">Re-fetches and replaces matching slot DOM (by ID, tag, or <code>&quot;*&quot;</code>)</TableCell>
                        <TableCell className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Yes (entire page, layout &amp; scroll preserved)</TableCell>
                        <TableCell className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Only with <code>{`{ fresh: true }`}</code> (+ splices host shell)</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-mono text-xs font-semibold">Automatic (<code>X-Dinou-Revalidated</code>)</TableCell>
                        <TableCell className="text-xs text-muted-foreground">Server Function calling <code>revalidate*()</code></TableCell>
                        <TableCell className="text-xs text-amber-600 dark:text-amber-400 font-semibold">Surgically purges matching <code>pageCache</code> &amp; <code>layoutCache</code> entries (incl. prefetches)</TableCell>
                        <TableCell className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Yes (applies seamlessly on next navigation)</TableCell>
                        <TableCell className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Yes (server storage already purged by the action)</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </section>
            </section>

            {/* Documentation Previous / Next Pager */}
            <DocsPager />
          </div>
        </div>
      </div>

      {/* Sidebar TOC - Hidden on Mobile */}
      <aside className="hidden xl:block w-64 pl-8 py-6 lg:py-8 shrink-0">
        <div className="sticky top-20">
          <TableOfContents items={tocItems} />
        </div>
      </aside>
    </div>
  );
}
