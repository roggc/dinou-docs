import { Link } from "dinou";
import { TableOfContents } from "@/docs/components/table-of-contents";
import { DocsPager } from "@/docs/components/docs-pager";
import { Card, CardContent, CardHeader } from "@/docs/components/ui/card";
import { Badge } from "@/docs/components/ui/badge";
import { TabbedCodeBlock } from "@/docs/components/tabbed-code-block";
import {
  Zap,
  Server,
  Sparkles,
  ArrowRightLeft,
  ShieldCheck,
  ShieldAlert,
  Lock,
  Cookie,
  RefreshCw,
  FileCode,
  ArrowRight,
  Sliders,
  Layers,
  Info,
  Globe,
  Check,
  X,
} from "lucide-react";
import { CodeBlock } from "@/docs/components/code-block";

const tocItems = [
  {
    id: "overview",
    title: "Overview & 'use server' Directive",
    level: 2,
  },
  {
    id: "declaration-modalities",
    title: "1. Declaration Modalities (Module vs. Function Level)",
    level: 2,
  },
  {
    id: "manifest-deep-dive",
    title: "2. Deep Dive: Manifest Inclusion & Security Rules",
    level: 2,
  },
  {
    id: "passing-as-props",
    title: "3. Passing Server Functions as Props & Closures",
    level: 2,
  },
  {
    id: "ui-component-streaming",
    title: "4. Returning Live React Components (UI Streaming)",
    level: 2,
  },
  {
    id: "server-actions",
    title: "5. Server Actions & Form Mutations",
    level: 2,
  },
  {
    id: "server-form-actions",
    title: "5.1. Server Actions in Forms",
    level: 3,
  },
  {
    id: "react-19-form-hooks",
    title: "5.2. React 19 Hooks: useActionState & useFormStatus",
    level: 3,
  },
  {
    id: "optimistic-updates",
    title: "5.3. Optimistic Updates with useOptimistic",
    level: 3,
  },
  {
    id: "rich-serialization-progressive-enhancement",
    title: "5.4. Rich Types, Binary Uploads & No-JS Progressive Enhancement",
    level: 3,
  },
  {
    id: "error-handling-cache-sync",
    title: "5.5. Production Error Redaction & Auto Client Cache Sync",
    level: 3,
  },
  {
    id: "request-context",
    title: "6. Request Context, Cookies & Headers (getContext)",
    level: 2,
  },
  {
    id: "reading-request",
    title: "6.1. Reading Query, Headers & Cookies",
    level: 3,
  },
  {
    id: "mutating-cookies",
    title: "6.2. Setting & Clearing Cookies",
    level: 3,
  },
  {
    id: "redirects",
    title: "7. Redirections (redirect)",
    level: 2,
  },
];

export default function Page() {
  return (
    <div className="flex-1 flex flex-col xl:flex-row w-full max-w-[100vw]">
      <title>Server Functions & Actions | Dinou Docs</title>
      <meta
        name="description"
        content="Execute asynchronous server logic directly with Flight RPC. Dinou uniquely allows Server Functions to return live, rendered React component trees."
      />
      <link rel="canonical" href="https://dinou.dev/docs/server-functions" />

      <div className="flex-1 py-6 lg:py-8 w-full min-w-0">
        <div className="container max-w-4xl px-4 md:px-6 mx-auto">
          {/* Header */}
          <div className="mb-8 space-y-4">
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="font-mono text-xs text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-900"
              >
                Flight RPC
              </Badge>
              <Badge variant="outline" className="font-mono text-xs">
                Dinou Complete Guide
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Server Functions &amp; Actions
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Execute asynchronous server logic directly from your components
              with seamless Flight RPC. Dinou uniquely allows Server Functions
              to return live, rendered React components as well as serializable
              data, with native React 19 form actions and hooks.
            </p>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none w-full break-words">
            {/* Overview */}
            <section id="overview" className="scroll-mt-20">
              <h2>Overview &amp; &quot;use server&quot; Directive</h2>
              <p>
                Server Functions (also known as Server Actions in the React Server Components ecosystem) are asynchronous JavaScript/TypeScript functions that run exclusively in the server runtime. They establish a type-safe, seamless Remote Procedure Call (RPC) bridge between client and server.
              </p>
              <p>
                In Dinou, you can author Server Functions using two standard modalities:
              </p>
              <ul>
                <li>
                  <strong>Module-Level Directive:</strong> Placing <code>&quot;use server&quot;</code> at the very top of a dedicated action file.
                </li>
                <li>
                  <strong>Function-Level Directive:</strong> Placing <code>&quot;use server&quot;</code> inside individual function bodies—including top-level functions in mixed utility files and inline closures inside Server Components.
                </li>
              </ul>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose my-6 min-w-0">
                <Card className="border-blue-500/20 bg-blue-50/30 dark:bg-blue-950/20 min-w-0">
                  <CardHeader>
                    <div className="flex items-center gap-2 font-semibold text-blue-600 dark:text-blue-400">
                      <Server className="h-5 w-5" />
                      <span>Zero API Boilerplate</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    No manual route handlers, <code>fetch()</code> boilerplate,
                    or JSON serializing required. Dinou generates typed RPC
                    endpoints automatically.
                  </CardContent>
                </Card>

                <Card className="border-purple-500/20 bg-purple-50/30 dark:bg-purple-950/20 min-w-0">
                  <CardHeader>
                    <div className="flex items-center gap-2 font-semibold text-purple-600 dark:text-purple-400">
                      <Sparkles className="h-5 w-5" />
                      <span>JSX &amp; Data Returns</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    Unlike standard RPCs that only return JSON, Dinou Server
                    Functions can return fully rendered React components streamed
                    over the wire.
                  </CardContent>
                </Card>

                <Card className="border-emerald-500/20 bg-emerald-50/30 dark:bg-emerald-950/20 min-w-0">
                  <CardHeader>
                    <div className="flex items-center gap-2 font-semibold text-emerald-600 dark:text-emerald-400">
                      <ShieldCheck className="h-5 w-5" />
                      <span>Security &amp; Secrets</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    Secret keys, database connections, and ORM calls are never
                    bundled into the client-side JavaScript chunk. Every call is strictly validated against the server manifest.
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* 1. Declaration Modalities */}
            <section
              id="declaration-modalities"
              className="mt-12 pt-8 border-t scroll-mt-20"
            >
              <h2>1. Declaration Modalities (Module vs. Function Level)</h2>
              <p>
                Dinou provides native compiler support for both declaration modalities across <strong>esbuild</strong>, <strong>Rollup</strong>, and <strong>Webpack</strong>:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose my-6 min-w-0">
                <Card className="border-blue-500/20 bg-blue-50/10 dark:bg-blue-950/10 min-w-0">
                  <CardHeader>
                    <div className="flex items-center gap-2 font-semibold text-blue-600 dark:text-blue-400">
                      <FileCode className="h-5 w-5" />
                      <span>Modality 1: Module-Level (&quot;use server&quot; at Top)</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-xs text-muted-foreground space-y-2">
                    <p>
                      Placed at the very first line of a file. Every exported function (named or <code>export default</code>) automatically becomes a public Server Function reference.
                    </p>
                    <ul className="list-disc pl-4 space-y-1">
                      <li><strong>Client Bundler:</strong> Replaces the entire module with client RPC stubs (no database or server imports leak into the browser).</li>
                      <li><strong>Direct Import:</strong> Can be imported directly by Client Components: <code>import &#123; updateUser &#125; from &quot;@/actions/users&quot;</code>.</li>
                      <li><strong>Scope:</strong> Module-level scope only (cannot capture component closure state).</li>
                      <li><strong>Best for:</strong> Dedicated action modules (e.g. <code>src/actions/auth.ts</code>, <code>src/actions/billing.ts</code>).</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-purple-500/20 bg-purple-50/10 dark:bg-purple-950/10 min-w-0">
                  <CardHeader>
                    <div className="flex items-center gap-2 font-semibold text-purple-600 dark:text-purple-400">
                      <Layers className="h-5 w-5" />
                      <span>Modality 2: Function-Level (&quot;use server&quot; in Body)</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-xs text-muted-foreground space-y-2">
                    <p>
                      Placed as the first statement inside a function body in a mixed file or Server Component.
                    </p>
                    <ul className="list-disc pl-4 space-y-1">
                      <li><strong>Granular Shielding:</strong> Co-exists with regular server utilities. Only functions containing the directive are exposed via RPC.</li>
                      <li><strong>Auto-Exporting:</strong> Unexported functions with <code>&quot;use server&quot;</code> are automatically exported by Dinou&apos;s AST compiler.</li>
                      <li><strong>Lexical Closures:</strong> Inside Server Components, functions capture serializable route params and IDs (hoisted with <code>.bind()</code>), while module-scope bindings stay strictly on the server.</li>
                      <li><strong>Best for:</strong> Component-specific handlers, form submissions, and mixed utility modules.</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <div className="not-prose my-6">
                <TabbedCodeBlock
                  defaultTab="module"
                  tabs={[
                    {
                      id: "module",
                      label: "actions/users.ts (Module-Level)",
                      language: "typescript",
                      code: `// src/actions/users.ts
"use server"; // 👈 Line 1: entire module is dedicated to Server Functions

import { db } from "@/server/db";

// Exported: registered in manifest and callable from client
export async function updateUserEmail(userId: string, email: string) {
  await db.users.update(userId, { email });
  return { success: true };
}

// Exported: also registered in manifest
export async function deleteUserAccount(userId: string) {
  await db.users.delete(userId);
  return { success: true };
}

// Unexported: strictly private helper, NEVER exposed over HTTP
function hashKey(key: string) {
  return crypto.createHash("sha256").update(key).digest("hex");
}`,
                    },
                    {
                      id: "mixed",
                      label: "utils/billing.ts (Mixed Module)",
                      language: "typescript",
                      code: `// src/utils/billing.ts
// Note: NO "use server" at module top!

import { db } from "@/server/db";

// Normal server helper: NEVER in manifest, cannot be called via HTTP
export function calculateTax(amount: number) {
  return amount * 0.21;
}

// Explicit Server Function: callable remotely via RPC
export async function submitPayment(cartId: string, amount: number) {
  "use server"; // 👈 Function body directive
  return await db.charges.create({ cartId, amount });
}

// Unexported action: auto-exported by Dinou AST compiler for dynamic ESM dispatch
async function internalAuditLog(event: string) {
  "use server";
  return await db.audit.insert({ event });
}`,
                    },
                    {
                      id: "closure",
                      label: "profile/[userId]/page.tsx (Inline Closure)",
                      language: "tsx",
                      code: `// src/profile/[userId]/page.tsx (Server Component)
import type { PageProps } from "./dinou";
import { getContext } from "dinou/server";
import { db } from "@/server/db";
import { ProfileForm } from "./profile-form"; // Client Component

export default async function ProfilePage({ params }: PageProps) {
  const user = await db.users.find(params.userId);

  // Inline Server Function capturing public \`params.userId\` via closure
  async function updateBio(formData: FormData) {
    "use server";
    // Always read secrets & verify session auth INSIDE the server function body:
    const ctx = getContext();
    const sessionUser = await verifySession(ctx.req.cookies.session_token);
    if (!sessionUser || sessionUser.id !== params.userId) {
      throw new Error("Unauthorized");
    }

    const bio = formData.get("bio") as string;
    await db.users.update(params.userId, { bio });
    return { ok: true };
  }

  // Passed directly as a prop to a Client Component!
  return <ProfileForm user={user} onUpdateBio={updateBio} />;
}`,
                    },
                  ]}
                />
              </div>
            </section>

            {/* 2. Deep Dive: Manifest Inclusion & Security Isolation */}
            <section
              id="manifest-deep-dive"
              className="mt-12 pt-8 border-t scroll-mt-20"
            >
              <h2>2. Deep Dive: Manifest Inclusion &amp; Security Rules</h2>
              <p>
                Every client-invoked Server Function in Dinou routes through an internal, optimized Flight RPC bridge. To prevent arbitrary code execution and protect private backend utilities, Dinou strictly validates every incoming request against a compiled <strong><code>server-functions-manifest.json</code></strong>.
              </p>

              {/* The Deep Dive Container */}
              <div className="border-2 border-blue-500/30 rounded-xl p-5 md:p-6 bg-blue-50/10 dark:bg-blue-950/20 not-prose my-6 space-y-6 min-w-0">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-foreground">
                      Deep Dive: When Does a Function End Up in the Manifest?
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Reachability, tree-shaking, and the boundary rules governing <code>server-functions-manifest.json</code>
                    </p>
                  </div>
                </div>

                {/* Rule 0: The Orphan Pruning Rule */}
                <div className="p-4 rounded-lg bg-background border border-border space-y-2 text-xs">
                  <div className="font-semibold text-foreground flex items-center gap-1.5 text-sm">
                    <ShieldAlert className="h-4 w-4 text-amber-500" />
                    <span>Rule 0: The Orphan Module &amp; Escaped Folder Rule (Foundational Reachability)</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    During build and development, Dinou&apos;s AST entry crawler traverses the application dependency tree (ignoring underscore-escaped <code>_folder</code> directories) starting strictly from:
                  </p>
                  <ol className="list-decimal pl-5 space-y-1 text-muted-foreground">
                    <li>Route entries (<code>page.tsx</code>, <code>layout.tsx</code>, <code>page_functions.ts</code>, and <code>layout_functions.ts</code>).</li>
                    <li>Client Components (files marked with <code>&quot;use client&quot;</code>).</li>
                  </ol>
                  <div className="p-2.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-200 mt-2 font-medium">
                    ⚠️ <strong>If a file is never imported anywhere in the reachable graph (or lives inside an underscore-escaped <code>_folder</code>), it is excluded:</strong> Nothing in an orphan file is ever added to the manifest, and underscore-escaped paths inside <code>src/_private/...</code> are blocked at both compile time and runtime (<code>403 Forbidden</code>)—unreachable code has a <strong>0% HTTP attack surface</strong>.
                  </div>
                </div>

                {/* Manifest Inclusion Decision Rules */}
                <div className="space-y-3 text-xs">
                  <div className="font-semibold text-foreground text-sm flex items-center gap-1.5">
                    <Sliders className="h-4 w-4 text-blue-500" />
                    <span>Manifest Inclusion Rules for Reachable Modules</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-3.5 rounded-lg bg-background border border-border space-y-2">
                      <div className="font-semibold text-blue-600 dark:text-blue-400">
                        In Module-Level Files (<code>&quot;use server&quot;</code> at line 1)
                      </div>
                      <ul className="space-y-1.5 text-muted-foreground list-disc pl-4">
                        <li>
                          <strong>All EXPORTED functions</strong> are registered in the manifest, even if an individual export is never called elsewhere in the app. The module boundary is declared public.
                        </li>
                        <li>
                          <strong>Non-exported functions</strong> (e.g. <code>function helper()</code>) are <strong>never added</strong> to the manifest and are completely shielded from remote HTTP execution.
                        </li>
                      </ul>
                    </div>

                    <div className="p-3.5 rounded-lg bg-background border border-border space-y-2">
                      <div className="font-semibold text-purple-600 dark:text-purple-400">
                        In Function-Level Files (Mixed Modules &amp; Components)
                      </div>
                      <ul className="space-y-1.5 text-muted-foreground list-disc pl-4">
                        <li>
                          <strong>ONLY functions containing <code>&quot;use server&quot;</code></strong> in their body enter the manifest. Utilities without the directive (e.g. <code>calculateTax</code>) are never registered.
                        </li>
                        <li>
                          <strong>Unexported actions</strong> with <code>&quot;use server&quot;</code> are auto-exported by Dinou&apos;s AST compiler so the ESM dynamic loader can invoke them when dispatched.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* The Comprehensive Comparison Matrix */}
                <div className="space-y-2">
                  <div className="font-semibold text-foreground text-sm flex items-center gap-1.5">
                    <FileCode className="h-4 w-4 text-emerald-500" />
                    <span>The Architectural Inclusion &amp; Security Matrix</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    This matrix defines exactly how Dinou evaluates any function across your codebase:
                  </p>

                  <div className="border rounded-lg overflow-x-auto bg-background w-full min-w-0">
                    <table className="w-full text-left text-xs border-collapse min-w-[780px]">
                      <thead>
                        <tr className="border-b bg-muted/40 font-semibold text-foreground">
                          <th className="p-2.5 w-[24%]">Scenario / Code Pattern</th>
                          <th className="p-2.5 w-[14%] text-center">Module Reachable?</th>
                          <th className="p-2.5 w-[14%]">Directive Location</th>
                          <th className="p-2.5 w-[12%] text-center">Source Export?</th>
                          <th className="p-2.5 w-[12%] text-center">Auto-Exported?</th>
                          <th className="p-2.5 w-[12%] text-center">In Manifest?</th>
                          <th className="p-2.5 w-[12%] text-center">Remotely Callable?</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border text-muted-foreground">
                        <tr>
                          <td className="p-2.5 font-medium text-foreground">
                            Orphan Module (Never imported)
                          </td>
                          <td className="p-2.5 text-center">
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-red-500">
                              <X className="h-3.5 w-3.5" /> No
                            </span>
                          </td>
                          <td className="p-2.5 font-mono text-[11px]">Anywhere</td>
                          <td className="p-2.5 text-center font-mono text-[11px]">Yes / No</td>
                          <td className="p-2.5 text-center text-muted-foreground">No</td>
                          <td className="p-2.5 text-center">
                            <span className="inline-flex items-center gap-1 font-semibold text-red-500 text-[11px]">
                              <X className="h-3.5 w-3.5" /> No (0%)
                            </span>
                          </td>
                          <td className="p-2.5 text-center">
                            <span className="px-1.5 py-0.5 rounded bg-red-500/10 text-red-600 dark:text-red-400 font-mono text-[10px]">
                              400 Bad Request
                            </span>
                          </td>
                        </tr>

                        <tr>
                          <td className="p-2.5 font-medium text-foreground">
                            Module-Level: Exported Function
                          </td>
                          <td className="p-2.5 text-center">
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                              <Check className="h-3.5 w-3.5" /> Yes
                            </span>
                          </td>
                          <td className="p-2.5 font-mono text-[11px]">Line 1 of file</td>
                          <td className="p-2.5 text-center font-mono text-[11px] text-emerald-600">Yes</td>
                          <td className="p-2.5 text-center text-muted-foreground">N/A</td>
                          <td className="p-2.5 text-center">
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400 text-[11px]">
                              <Check className="h-3.5 w-3.5" /> Yes
                            </span>
                          </td>
                          <td className="p-2.5 text-center">
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-[10px]">
                              Allowed (200)
                            </span>
                          </td>
                        </tr>

                        <tr>
                          <td className="p-2.5 font-medium text-foreground">
                            Module-Level: Private Helper
                          </td>
                          <td className="p-2.5 text-center">
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                              <Check className="h-3.5 w-3.5" /> Yes
                            </span>
                          </td>
                          <td className="p-2.5 font-mono text-[11px]">Line 1 of file</td>
                          <td className="p-2.5 text-center font-mono text-[11px] text-red-500">No</td>
                          <td className="p-2.5 text-center text-muted-foreground">No</td>
                          <td className="p-2.5 text-center">
                            <span className="inline-flex items-center gap-1 font-semibold text-red-500 text-[11px]">
                              <X className="h-3.5 w-3.5" /> No
                            </span>
                          </td>
                          <td className="p-2.5 text-center">
                            <span className="px-1.5 py-0.5 rounded bg-red-500/10 text-red-600 dark:text-red-400 font-mono text-[10px]">
                              400 Bad Request
                            </span>
                          </td>
                        </tr>

                        <tr>
                          <td className="p-2.5 font-medium text-foreground">
                            Function-Level: Exported Action
                          </td>
                          <td className="p-2.5 text-center">
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                              <Check className="h-3.5 w-3.5" /> Yes
                            </span>
                          </td>
                          <td className="p-2.5 font-mono text-[11px]">Function body</td>
                          <td className="p-2.5 text-center font-mono text-[11px] text-emerald-600">Yes</td>
                          <td className="p-2.5 text-center text-muted-foreground">N/A</td>
                          <td className="p-2.5 text-center">
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400 text-[11px]">
                              <Check className="h-3.5 w-3.5" /> Yes
                            </span>
                          </td>
                          <td className="p-2.5 text-center">
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-[10px]">
                              Allowed (200)
                            </span>
                          </td>
                        </tr>

                        <tr>
                          <td className="p-2.5 font-medium text-foreground">
                            Function-Level: Unexported Action
                          </td>
                          <td className="p-2.5 text-center">
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                              <Check className="h-3.5 w-3.5" /> Yes
                            </span>
                          </td>
                          <td className="p-2.5 font-mono text-[11px]">Function body</td>
                          <td className="p-2.5 text-center font-mono text-[11px] text-red-500">No</td>
                          <td className="p-2.5 text-center font-mono text-[11px] text-emerald-600">Yes (AST)</td>
                          <td className="p-2.5 text-center">
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400 text-[11px]">
                              <Check className="h-3.5 w-3.5" /> Yes
                            </span>
                          </td>
                          <td className="p-2.5 text-center">
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-[10px]">
                              Allowed (200)
                            </span>
                          </td>
                        </tr>

                        <tr>
                          <td className="p-2.5 font-medium text-foreground">
                            Mixed Module: Utility without &quot;use server&quot;
                          </td>
                          <td className="p-2.5 text-center">
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                              <Check className="h-3.5 w-3.5" /> Yes
                            </span>
                          </td>
                          <td className="p-2.5 font-mono text-[11px] text-muted-foreground">None</td>
                          <td className="p-2.5 text-center font-mono text-[11px] text-emerald-600">Yes</td>
                          <td className="p-2.5 text-center text-muted-foreground">No</td>
                          <td className="p-2.5 text-center">
                            <span className="inline-flex items-center gap-1 font-semibold text-red-500 text-[11px]">
                              <X className="h-3.5 w-3.5" /> No
                            </span>
                          </td>
                          <td className="p-2.5 text-center">
                            <span className="px-1.5 py-0.5 rounded bg-red-500/10 text-red-600 dark:text-red-400 font-mono text-[10px]">
                              400 Bad Request
                            </span>
                          </td>
                        </tr>

                        <tr>
                          <td className="p-2.5 font-medium text-foreground">
                            Mixed Module: Private Helper (No directive)
                          </td>
                          <td className="p-2.5 text-center">
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                              <Check className="h-3.5 w-3.5" /> Yes
                            </span>
                          </td>
                          <td className="p-2.5 font-mono text-[11px] text-muted-foreground">None</td>
                          <td className="p-2.5 text-center font-mono text-[11px] text-red-500">No</td>
                          <td className="p-2.5 text-center text-muted-foreground">No</td>
                          <td className="p-2.5 text-center">
                            <span className="inline-flex items-center gap-1 font-semibold text-red-500 text-[11px]">
                              <X className="h-3.5 w-3.5" /> No
                            </span>
                          </td>
                          <td className="p-2.5 text-center">
                            <span className="px-1.5 py-0.5 rounded bg-red-500/10 text-red-600 dark:text-red-400 font-mono text-[10px]">
                              400 Bad Request
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* HTTP Dispatcher Validation Pipeline */}
                <div className="p-4 rounded-lg bg-background border border-border space-y-3 text-xs">
                  <div className="font-semibold text-foreground text-sm flex items-center gap-1.5">
                    <Lock className="h-4 w-4 text-indigo-500" />
                    <span>The HTTP Security Dispatcher Pipeline</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    When the browser submits a Server Function call to <code>POST /____server_function____</code> with the action identifier and payload arguments:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-[11px]">
                    <div className="p-2.5 rounded bg-muted/40 border border-border space-y-1">
                      <div className="font-semibold text-foreground">1. Origin, CSRF &amp; Size Guard (403 / 413)</div>
                      <p className="text-muted-foreground">Enforces exact <code>Origin</code> vs. <code>Host</code> matching (honoring <code>X-Forwarded-Host</code> only when <code>security.trustProxy: true</code> or <code>DINOU_TRUST_PROXY=true</code>, plus optional <code>security.allowedOrigins</code>—multi-tenant subdomains and custom domains routed via <code>context.rewrite()</code> pass <code>Origin === Host</code> automatically without enumerating every tenant), blocks <code>Sec-Fetch-Site: cross-site</code> in production, requires <code>x-server-function-call: &quot;1&quot;</code> for JS RPC (while native No-JS forms use strict CSRF + PRG), and enforces streaming body limits returning <code>413 Payload Too Large</code> (<code>1 MB</code> JSON / <code>10 MB</code> multipart by default).</p>
                    </div>
                    <div className="p-2.5 rounded bg-muted/40 border border-border space-y-1">
                      <div className="font-semibold text-foreground">2. Path &amp; _folder Guard (403)</div>
                      <p className="text-muted-foreground">Verifies target stays inside <code>src/</code>, blocks <code>../</code> and double-encoded traversal, and rejects underscore-escaped <code>_folder</code> segments.</p>
                    </div>
                    <div className="p-2.5 rounded bg-muted/40 border border-border space-y-1">
                      <div className="font-semibold text-foreground">3. Manifest Whitelist (400)</div>
                      <p className="text-muted-foreground">Ensures both the module path and exact export name exist in <code>server-functions-manifest.json</code>.</p>
                    </div>
                    <div className="p-2.5 rounded bg-muted/40 border border-border space-y-1">
                      <div className="font-semibold text-foreground">4. Context, Redaction &amp; Flight Stream</div>
                      <p className="text-muted-foreground">Executes inside <code>AsyncLocalStorage</code> (<code>getContext()</code>), redacts uncaught errors in production unless marked <code>expose</code>/<code>digest</code>, emits <code>X-Dinou-Revalidated</code> client cache hints, and streams results via React Flight (<code>text/x-component</code>).</p>
                    </div>
                  </div>
                </div>

                {/* Security Implications & Best Practices */}
                <div className="space-y-3 text-xs">
                  <div className="font-semibold text-foreground text-sm flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-500" />
                    <span>Security Implications &amp; Developer Best Practices</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-muted-foreground">
                    <div className="p-3 rounded-lg bg-background border border-border space-y-1">
                      <strong className="text-foreground block">1. Treat Every Server Function as a Public API:</strong>
                      Any action in the manifest can be called directly over HTTP with arbitrary parameters. <strong>Always authenticate</strong> sessions with <code>getContext()</code> and validate input arguments with schemas (e.g. Zod).
                    </div>
                    <div className="p-3 rounded-lg bg-background border border-border space-y-1">
                      <strong className="text-foreground block">2. Modality Architectural Boundary:</strong>
                      Use <strong>Module-Level</strong> for dedicated action files where every export is meant to be public. Use <strong>Function-Level</strong> in mixed files so sensitive helpers remain completely shielded from HTTP.
                    </div>
                    <div className="p-3 rounded-lg bg-background border border-border space-y-1">
                      <strong className="text-foreground block">3. Pruning Deprecated Actions:</strong>
                      If you no longer use an action, remove <code>&quot;use server&quot;</code> or delete the function. Leaving the directive in a reachable file keeps it registered in the manifest even if uncalled.
                    </div>
                    <div className="p-3 rounded-lg bg-background border border-border space-y-1">
                      <strong className="text-foreground block">4. Never Capture Secrets or Pricing via <code>.bind()</code>:</strong>
                      Component-scope variables captured by inline closures are serialized into the client Flight stream via <code>.bind()</code> and echoed back on invocation. Read secrets at module scope (<code>process.env.*</code>) and compute sensitive pricing or authorization <strong>inside</strong> the <code>&quot;use server&quot;</code> body.
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Passing Server Functions as Props & Closures */}
            <section
              id="passing-as-props"
              className="mt-12 pt-8 border-t scroll-mt-20"
            >
              <h2>3. Passing Server Functions as Props &amp; Closures</h2>
              <p>
                A core design pattern in Dinou and React 19 is passing Server Functions as props from <strong>Server Components</strong> down to <strong>Client Components</strong>.
              </p>
              <p>
                This allows client components to remain purely presentational while server components wire up business logic, route parameters, and closure state:
              </p>

              <div className="not-prose my-6">
                <TabbedCodeBlock
                  defaultTab="server-comp"
                  tabs={[
                    {
                      id: "server-comp",
                      label: "product/[id]/page.tsx (Server Component)",
                      language: "tsx",
                      code: `// src/product/[id]/page.tsx (Server Component)
import type { PageProps } from "./dinou";
import { ProductView } from "./client-view";
import { revalidatePathAction } from "@/actions/revalidate";
import { db } from "@/server/db";

export default async function ProductPage({ params }: PageProps) {
  const product = await db.products.find(params.id);

  // 1. Inline Server Function capturing public route param (params.id)
  async function purchaseProduct(paymentToken: string) {
    "use server";
    // Compute trusted pricing & discounts inside the server boundary (not via .bind!)
    const verifiedDiscount = await getCustomerDiscountFromSession();
    return await db.orders.create({
      productId: params.id,
      discount: verifiedDiscount,
      token: paymentToken,
    });
  }

  // 2. Bound Server Function attaching a non-sensitive route path argument
  const refreshProduct = revalidatePathAction.bind(null, \`/product/\${params.id}\`);

  return (
    <ProductView
      product={product}
      onPurchase={purchaseProduct}
      onRefresh={refreshProduct}
    />
  );
}`,
                    },
                    {
                      id: "client-comp",
                      label: "product/[id]/client-view.tsx (Client Component)",
                      language: "tsx",
                      code: `// src/product/[id]/client-view.tsx
"use client";

import { useTransition } from "react";

interface Props {
  product: { id: string; name: string; price: number };
  onPurchase: (token: string) => Promise<{ success: boolean }>;
  onRefresh: () => Promise<void>;
}

export function ProductView({ product, onPurchase, onRefresh }: Props) {
  const [isPending, startTransition] = useTransition();

  const handleBuy = () => {
    startTransition(async () => {
      const res = await onPurchase("tok_card_visa_1234");
      if (res.success) alert("Purchase confirmed!");
    });
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p className="text-lg">\${product.price}</p>
      
      <div className="flex gap-2">
        <button onClick={handleBuy} disabled={isPending} className="btn-primary">
          {isPending ? "Processing..." : "Buy Now"}
        </button>
        <button onClick={() => onRefresh()} className="btn-secondary">
          Refresh Data
        </button>
      </div>
    </div>
  );
}`,
                    },
                  ]}
                />
              </div>

              <div className="border rounded-lg p-4 bg-muted/20 border-border text-xs text-muted-foreground space-y-2 not-prose">
                <div className="font-semibold text-foreground flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-purple-500" />
                  <span>How Dinou Compiles Closures Under the Hood</span>
                </div>
                <p className="leading-relaxed">
                  When Dinou&apos;s AST compiler detects <code>&quot;use server&quot;</code> inside a component function:
                </p>
                <ol className="list-decimal pl-5 space-y-1">
                  <li>It runs scope analysis with <code>@babel/traverse</code> to distinguish <strong>module-level bindings</strong> (such as <code>db</code> or <code>process.env.*</code>, which stay 100% private on the server) from <strong>component-level outer variables</strong> (such as <code>params</code>).</li>
                  <li>It extracts and hoists the function to the module top level with a generated symbol: <code>export async function $$dinou_action_purchaseProduct_0(params, paymentToken)</code>.</li>
                  <li>It replaces the inline declaration with <code>$$dinou_action_purchaseProduct_0.bind(null, params)</code>.</li>
                  <li>React 19 serializes both the action reference ID and bound component arguments into the Flight stream, and the browser sends them back when invoking <code>onPurchase(token)</code>. Always verify session authorization and sensitive calculations inside the action body.</li>
                </ol>
              </div>
            </section>

            {/* 4. Returning Live React Components (UI Streaming) */}
            <section
              id="ui-component-streaming"
              className="mt-12 pt-8 border-t scroll-mt-20"
            >
              <div id="component-vs-data" className="scroll-mt-20" />
              <div id="suspense-integration" className="scroll-mt-20" />
              <h2>
                4. Returning Live React Components (UI Streaming)
              </h2>
              <p>
                Dinou uniquely allows Server Functions to return fully rendered React component trees directly over Flight RPC—including interactive Client Components and nested Server Actions inside the streamed UI. In Server Components, the component is awaited directly inside native <code>&lt;Suspense&gt;</code>; in Client Components, the returned promise is unwrapped with React 19&apos;s <code>use()</code> hook:
              </p>

              <div className="not-prose my-6">
                <TabbedCodeBlock
                  defaultTab="action"
                  tabs={[
                    {
                      id: "action",
                      label: "actions/get-post-card.tsx (Server Function)",
                      language: "tsx",
                      code: `// src/actions/get-post-card.tsx
"use server"; // 👈 Module-level directive in Dinou

import db from "@/lib/db";
import { PostCard } from "@/components/post-card";

export async function getPostCard(postId: string) {
  const post = await db.posts.findUnique({ where: { id: postId } });
  if (!post) throw new Error("Post not found");

  // Returns a rendered JSX component directly over Flight RPC!
  return <PostCard post={post} />;
}`,
                    },
                    {
                      id: "server-comp",
                      label: "blog/page.tsx (Server Component)",
                      language: "tsx",
                      code: `// src/blog/page.tsx
// Server Component: directly await the Server Function with React 19 Suspense
import { Suspense } from "react";
import { getPostCard } from "@/actions/get-post-card";

async function PostSlot({ id }: { id: string }) {
  // Directly awaited on the server during SSR / streaming
  return await getPostCard(id);
}

export default function BlogPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Featured Story</h1>
      
      {/* Native React 19 Suspense fallback */}
      <Suspense fallback={<div className="skeleton h-48 w-full rounded" />}>
        <PostSlot id="post-101" />
      </Suspense>
    </section>
  );
}`,
                    },
                    {
                      id: "client-comp",
                      label: "blog/page.tsx (Client Component)",
                      language: "tsx",
                      code: `// src/blog/page.tsx
// Client Component: unwrap the Flight RPC promise with React 19 use()
"use client";

import { useState, use, Suspense } from "react";
import { getPostCard } from "@/actions/get-post-card";

function PostStream({ promise }: { promise: Promise<React.ReactNode> }) {
  // Pure React 19 'use()' unrolls the promise within Suspense
  const content = use(promise);
  return <>{content}</>;
}

export default function BlogPage() {
  const [postId, setPostId] = useState("post-1");
  const [postPromise, setPostPromise] = useState(() => getPostCard("post-1"));

  const loadPost = (id: string) => {
    setPostId(id);
    setPostPromise(getPostCard(id));
  };

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Featured Story</h1>

      <div className="flex gap-2">
        <button onClick={() => loadPost("post-1")} className="btn">Post 1</button>
        <button onClick={() => loadPost("post-2")} className="btn">Post 2</button>
      </div>

      {/* Re-suspends cleanly on promise update */}
      <Suspense key={postId} fallback={<p>Streaming post from server...</p>}>
        <PostStream promise={postPromise} />
      </Suspense>
    </section>
  );
}`,
                    },
                    {
                      id: "client-enhanced",
                      label: "blog/page.tsx (react-enhanced-suspense)",
                      language: "tsx",
                      code: `// src/blog/page.tsx
// Optional alternative: npm i react-enhanced-suspense
// Replaces useState(promise) + PostStream + use() + manual <Suspense key={postId}>
"use client";

import { useState } from "react";
import Suspense from "react-enhanced-suspense";
import { getPostCard } from "@/actions/get-post-card";

export default function BlogPage() {
  const [postId, setPostId] = useState("post-1");

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Featured Story</h1>

      <div className="flex gap-2">
        <button onClick={() => setPostId("post-1")} className="btn">Post 1</button>
        <button onClick={() => setPostId("post-2")} className="btn">Post 2</button>
      </div>

      {/* Structured resourceId guards against stale race conditions when switching posts.
          RAM cache (without cachePersist) gives instant zero-flicker hits on revisit,
          and no onSuccess prop is needed when the Server Function returns JSX directly! */}
      <Suspense
        resourceId={["post", postId]}
        cache
        fallback={<p>Streaming post from server...</p>}
        timeouts={[3000]}
        timeoutFallbacks={[<p>Still streaming post...</p>]}
        onError={(err, retry) => (
          <div className="space-y-2 text-sm text-destructive">
            <p>Could not load post: {err.message}</p>
            <button type="button" onClick={retry} className="btn">
              Retry
            </button>
          </div>
        )}
      >
        {/* Omit { signal }: AbortSignal is not serializable over Flight RPC */}
        {() => getPostCard(postId)}
      </Suspense>
    </section>
  );
}`,
                    },
                  ]}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose mt-4 text-xs text-muted-foreground min-w-0">
                <div className="border rounded-lg p-3 bg-muted/20 border-border space-y-1 min-w-0">
                  <div className="font-semibold text-foreground flex items-center gap-1.5">
                    <Server className="h-4 w-4 text-blue-500" />
                    <span>In Server Components (Async / Await)</span>
                  </div>
                  <p>
                    Directly <code>await</code> the Server Function inside an async component. React streams HTML progressively as promises resolve.
                  </p>
                </div>

                <div className="border rounded-lg p-3 bg-muted/20 border-border space-y-1 min-w-0">
                  <div className="font-semibold text-foreground flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-amber-500" />
                    <span>In Client Components (<code>use()</code> or <code>react-enhanced-suspense</code>)</span>
                  </div>
                  <p>
                    Dispatches Flight RPC returning a Promise. Unroll it natively with React 19&apos;s <code>use(promise)</code> inside <code>&lt;Suspense&gt;</code>, or opt into <code>react-enhanced-suspense</code> v6 for declarative <code>resourceId</code> refetching, RAM caching, progressive <code>timeouts</code>, and one-click <code>onError</code> retries (see{" "}
                    <Link href="/docs/pattern#react-enhanced-suspense" className="text-primary hover:underline font-medium">
                      The Dinou Pattern
                    </Link>).
                  </p>
                </div>
              </div>
            </section>

            {/* 5. Server Actions */}
            <section
              id="server-actions"
              className="mt-12 pt-8 border-t scroll-mt-20"
            >
              <h2>
                5. Server Actions &amp; Form Mutations
              </h2>
              <p>
                Server Functions passed to the <code>action</code> prop of a{" "}
                <code>&lt;form&gt;</code> or <code>formAction</code> of a button
                act as <strong>Server Actions</strong>.
              </p>

              {/* 5.1 Server Actions in Forms */}
              <section
                id="server-form-actions"
                className="mt-6 scroll-mt-20"
              >
                <h3>5.1. Server Actions in Forms</h3>
                <p>
                  Server Actions can be declared either as dedicated action files or inline within Server Components and mixed modules. You can pass them directly to the <code>action</code> attribute of a <code>&lt;form&gt;</code> in both <strong>Server Components</strong> and <strong>Client Components</strong>:
                </p>

                <div className="not-prose my-4">
                  <TabbedCodeBlock
                    defaultTab="page"
                    tabs={[
                      {
                        id: "page",
                        label: "newsletter/page.tsx (Server Component)",
                        language: "tsx",
                        code: `// src/newsletter/page.tsx
// Server Component (invoking Server Action directly)
import { subscribeNewsletter } from "@/actions/subscribe";

export default function NewsletterPage() {
  return (
    <form action={subscribeNewsletter} className="flex gap-2">
      <input name="email" type="email" placeholder="name@domain.com" required className="input" />
      <button type="submit" className="btn-primary">Subscribe</button>
    </form>
  );
}`,
                      },
                      {
                        id: "action",
                        label: "actions/subscribe.ts (Server Action)",
                        language: "typescript",
                        code: `// src/actions/subscribe.ts
"use server"; // Module-level or function-level directive

import db from "@/lib/db";

export async function subscribeNewsletter(formData: FormData) {
  const email = formData.get("email") as string;
  await db.subscribers.create({ data: { email } });
}`,
                      },
                    ]}
                  />
                </div>

                <div className="border rounded-lg p-3 bg-muted/20 border-border text-xs text-muted-foreground space-y-1">
                  <div className="font-semibold text-foreground">💡 Tip: Flexible Directives &amp; Automatic RPC Routing</div>
                  <p>
                    You can define form actions in dedicated files using module-level <code>&quot;use server&quot;</code>, or inline inside Server Components using function-level <code>&quot;use server&quot;</code> (as detailed in Section 1 and Section 2). In both cases, submitting the form transparently dispatches a Flight RPC request validated against <code>server-functions-manifest.json</code>.
                  </p>
                </div>

                <div className="border rounded-lg p-3.5 bg-muted/20 border-border text-xs text-muted-foreground space-y-1.5 mt-3">
                  <div className="font-semibold text-foreground flex items-center gap-1.5">
                    <Info className="h-4 w-4 text-blue-500" />
                    <span>What does <code>subscribeNewsletter</code> return? (Understanding <code>void</code> / <code>undefined</code>)</span>
                  </div>
                  <p className="leading-relaxed">
                    This action returns <code>Promise&lt;void&gt;</code>, which resolves to <strong><code>undefined</code></strong>. In pure React 19 form actions (<code>&lt;form action=&#123;subscribeNewsletter&#125;&gt;</code>), this is completely standard for <em>fire-and-forget</em> mutations: the browser submits the form data, the server executes the database write, and no state payload is needed by the UI.
                  </p>
                  <p className="leading-relaxed">
                    <strong>When should a Server Action return a value?</strong> If your UI needs to display interactive feedback (such as <em>&quot;Subscribed successfully!&quot;</em> or validation errors), the action should return a serializable payload (e.g. <code>&#123; success: true, message: &quot;...&quot; &#125;</code>) and be wired to React 19&apos;s <strong><code>useActionState</code></strong> hook (as explained in Section 5.2 below). Other common patterns include performing a server-side <code>redirect()</code> or calling <code>revalidatePath()</code> before completing.
                  </p>
                </div>
              </section>

              {/* 5.2 React 19 Hooks */}
              <section
                id="react-19-form-hooks"
                className="mt-8 scroll-mt-20"
              >
                <h3>
                  5.2. React 19 Hooks: <code>useActionState</code> &amp;{" "}
                  <code>useFormStatus</code>
                </h3>
                <p>
                  For rich interactive forms with validation feedback and loading
                  spinners, use React 19&apos;s standard hooks:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose my-4 min-w-0">
                  <Card className="min-w-0">
                    <CardHeader>
                      <div className="flex items-center gap-2 font-semibold text-blue-600 dark:text-blue-400">
                        <Sliders className="h-5 w-5" />
                        <span>useActionState (React 19)</span>
                      </div>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      Captures the returned state (errors, success payload) and
                      pending status of the Server Action across submissions.
                    </CardContent>
                  </Card>

                  <Card className="min-w-0">
                    <CardHeader>
                      <div className="flex items-center gap-2 font-semibold text-amber-600 dark:text-amber-400">
                        <Zap className="h-5 w-5" />
                        <span>useFormStatus (react-dom)</span>
                      </div>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      Reads the pending submission status of the parent{" "}
                      <code>&lt;form&gt;</code> without prop drilling.
                    </CardContent>
                  </Card>
                </div>

                <div className="not-prose my-4">
                  <TabbedCodeBlock
                    defaultTab="client"
                    tabs={[
                      {
                        id: "client",
                        label: "create-post-form.tsx (Client Component)",
                        language: "tsx",
                        code: `// src/components/create-post-form.tsx
"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createPostAction, type FormState } from "@/actions/posts";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-primary">
      {pending ? "Saving..." : "Publish Post"}
    </button>
  );
}

const initialState: FormState = { success: false, message: "" };

export function CreatePostForm() {
  // useActionState binds the server action to form state and tracks submission
  const [state, formAction, isPending] = useActionState(createPostAction, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {state.message && (
        <div className={state.success ? "text-green-500" : "text-red-500"}>
          {state.message}
        </div>
      )}

      <input name="title" placeholder="Post title" required className="input" />
      <textarea name="content" placeholder="Write content..." required className="textarea" />
      
      <SubmitButton />
    </form>
  );
}`,
                      },
                      {
                        id: "server",
                        label: "actions/posts.ts (Server Action)",
                        language: "typescript",
                        code: `// src/actions/posts.ts
"use server";

import db from "@/lib/db";

export type FormState = {
  success: boolean;
  message: string;
};

// Server Action receives (prevState, formData) when bound to useActionState
export async function createPostAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const title = (formData.get("title") as string)?.trim();
  const content = (formData.get("content") as string)?.trim();

  if (!title || title.length < 3) {
    return { success: false, message: "Title must be at least 3 characters." };
  }

  if (!content) {
    return { success: false, message: "Content cannot be empty." };
  }

  await db.posts.create({ data: { title, content } });
  return { success: true, message: "Post published successfully!" };
}`,
                      },
                    ]}
                  />
                </div>
              </section>

              {/* 5.3 Optimistic Updates */}
              <section
                id="optimistic-updates"
                className="mt-8 scroll-mt-20"
              >
                <h3>5.3. Optimistic Updates with <code>useOptimistic</code></h3>
                <p>
                  With React 19&apos;s <code>useOptimistic</code>, you can update
                  the user interface immediately before the server responds:
                </p>

                <div className="not-prose my-4">
                  <TabbedCodeBlock
                    defaultTab="client"
                    tabs={[
                      {
                        id: "client",
                        label: "like-button.tsx (Client Component)",
                        language: "tsx",
                        code: `// src/components/like-button.tsx
"use client";

import { useOptimistic, useTransition } from "react";
import { toggleLikeAction } from "@/actions/likes";

export function LikeButton({ postId, initialLikes }: { postId: string; initialLikes: number }) {
  const [isPending, startTransition] = useTransition();
  const [optimisticLikes, setOptimisticLikes] = useOptimistic(
    initialLikes,
    (current, update: number) => current + update
  );

  const handleClick = () => {
    startTransition(async () => {
      setOptimisticLikes(1); // Optimistically increment in 0ms on client
      await toggleLikeAction(postId); // Dispatches Server Action via Flight RPC
    });
  };

  return (
    <button onClick={handleClick} disabled={isPending} className="btn-like">
      ❤️ {optimisticLikes}
    </button>
  );
}`,
                      },
                      {
                        id: "server",
                        label: "actions/likes.ts (Server Action)",
                        language: "typescript",
                        code: `// src/actions/likes.ts
"use server";

import db from "@/lib/db";

export async function toggleLikeAction(postId: string) {
  // Updates like count on the database
  await db.posts.update({
    where: { id: postId },
    data: { likes: { increment: 1 } },
  });

  return { success: true };
}`,
                      },
                    ]}
                  />
                </div>

                <div className="border rounded-lg p-3.5 bg-muted/20 border-border text-xs text-muted-foreground space-y-1.5 mt-3">
                  <div className="font-semibold text-foreground flex items-center gap-1.5">
                    <Info className="h-4 w-4 text-blue-500" />
                    <span>Why is there no <code>&lt;Suspense&gt;</code> boundary here?</span>
                  </div>
                  <p className="leading-relaxed">
                    <code>&lt;Suspense&gt;</code> only activates when a component <em>suspends</em> (by throwing a pending Promise, such as with <code>React.use(promise)</code> or an async Server Component).
                  </p>
                  <p className="leading-relaxed">
                    In contrast, <strong><code>useOptimistic</code> does the exact opposite of suspending</strong>: it synchronously paints the temporary new value (e.g. switching immediately from <code>10</code> to <code>11</code>) in <strong>0ms</strong> on the client, avoiding loading spinners or skeleton fallbacks entirely while the Server Action runs in the background. It relies strictly on React 19 transitions (<code>useTransition</code> or Form Actions). If the server call succeeds, React seamlessly commits the real server state; if it fails, React automatically rolls back to the initial value with zero boilerplate.
                  </p>
                </div>
              </section>

              {/* 5.4 Rich Types, Binary Uploads & No-JS Progressive Enhancement */}
              <section
                id="rich-serialization-progressive-enhancement"
                className="mt-8 scroll-mt-20 space-y-4"
              >
                <h3>
                  5.4. Rich Types, Binary Uploads &amp; No-JS Progressive Enhancement
                </h3>
                <p>
                  Dinou&apos;s Server Function wire transport goes far beyond plain <code>JSON.stringify</code>—preserving rich JavaScript values, binary payloads, immutable caller <code>FormData</code>, and even native HTML form submissions when JavaScript is disabled:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 not-prose my-4 text-xs">
                  <div className="p-4 rounded-lg border bg-card space-y-2">
                    <div className="font-semibold text-foreground flex items-center gap-1.5">
                      <Sparkles className="h-4 w-4 text-purple-500" />
                      <span>Rich Isomorphic Argument Codec</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Arguments passed from the browser—both in JSON RPC calls and in <code>multipart/form-data</code> extra args / <code>useActionState</code> <code>prevState</code>—faithfully preserve <code>Date</code>, <code>Map</code>, <code>Set</code>, <code>BigInt</code>, <code>Uint8Array</code> (and all TypedArrays, <code>ArrayBuffer</code>, <code>DataView</code>), <code>RegExp</code>, <code>URL</code>, <code>undefined</code>, <code>-0</code>, <code>NaN</code>, <code>Infinity</code>, and <code>-Infinity</code>. Return values carrying binary buffers also round-trip byte-for-byte without UTF-8 corruption.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg border bg-card space-y-2">
                    <div className="font-semibold text-foreground flex items-center gap-1.5">
                      <FileCode className="h-4 w-4 text-blue-500" />
                      <span>Immutable <code>FormData</code> &amp; Multi-File Uploads</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      When submitting <code>FormData</code> (including multi-file binary uploads with Unicode/UTF-8 filenames), Dinou clones your caller-owned <code>FormData</code> before attaching internal wire metadata. Inspecting or re-submitting your original <code>FormData</code> instance never leaks internal <code>__dinou_*</code> fields, and file bytes arrive untouched.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg border bg-card space-y-2">
                    <div className="font-semibold text-foreground flex items-center gap-1.5">
                      <Globe className="h-4 w-4 text-emerald-500" />
                      <span>True No-JS Progressive Enhancement</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Forms wired with <code>&lt;form action=&#123;serverAction&#125;&gt;</code>—including bound actions (<code>.bind()</code>) and <code>useActionState</code>—work natively even before hydration or with JavaScript completely disabled. Dinou processes the native <code>POST</code> (protected by strict CSRF + manifest allowlist + 413 cap), preserves any <code>Set-Cookie</code> headers, and responds with a clean <code>303 See Other</code> Post/Redirect/Get redirect.
                    </p>
                  </div>
                </div>

                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// src/actions/sync.ts
"use server";

export async function syncSnapshot(payload: {
  capturedAt: Date;
  sequence: bigint;
  tags: Set<string>;
  checksum: Uint8Array;
}) {
  // All rich types arrive as real native JS instances—not JSON strings!
  const isRecent = Date.now() - payload.capturedAt.getTime() < 60_000;
  return {
    accepted: isRecent,
    nextSequence: payload.sequence + 1n,
    echoBytes: new Uint8Array(payload.checksum), // Binary-safe return
  };
}`}
                </CodeBlock>
              </section>

              {/* 5.5 Production Error Redaction & Auto Client Cache Sync */}
              <section
                id="error-handling-cache-sync"
                className="mt-8 scroll-mt-20 space-y-4"
              >
                <h3>
                  5.5. Production Error Redaction &amp; Automatic Client Cache Sync
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose my-4 text-xs">
                  <div className="p-4 rounded-lg border bg-card space-y-2">
                    <div className="font-semibold text-foreground flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4 text-emerald-500" />
                      <span>Safe Production Error Redaction (<code>expose</code> / <code>digest</code>)</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      In development (<code>NODE_ENV !== &quot;production&quot;</code>), thrown errors forward their full message to speed up debugging. In <strong>production</strong>, Dinou automatically redacts unexpected errors to <code>&quot;Internal Server Error&quot;</code> so database messages, file paths, or stack details never leak to the browser. To intentionally surface a safe validation message in production, attach <code>err.expose = true</code> or a non-empty <code>err.digest</code> string (or return a typed state object via <code>useActionState</code>).
                    </p>
                  </div>

                  <div className="p-4 rounded-lg border bg-card space-y-2">
                    <div className="font-semibold text-foreground flex items-center gap-1.5">
                      <RefreshCw className="h-4 w-4 text-blue-500" />
                      <span>Automatic Client Router Cache Invalidation</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Whenever a Server Function calls <code>revalidatePage()</code>, <code>revalidateLayout()</code>, <code>revalidatePath()</code>, or <code>revalidateTag()</code> from <code>&quot;dinou/server&quot;</code>, Dinou automatically emits an <code>X-Dinou-Revalidated</code> response hint (or streaming Flight directive). The browser router intercepts it and surgically purges matching entries from its client-side <code>pageCache</code> and <code>layoutCache</code>—including already-prefetched links—so the next visit shows fresh data immediately without requiring manual <code>fresh: true</code> plumbing.
                    </p>
                  </div>
                </div>

                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// src/actions/billing.ts
"use server";

import { revalidatePath } from "dinou/server";

class PublicValidationError extends Error {
  expose = true;
  digest = "INVALID_COUPON";
}

export async function applyCoupon(code: string) {
  if (!/^[A-Z0-9]{4,16}$/.test(code)) {
    // Message + digest are intentionally preserved in production
    throw new PublicValidationError("Coupon code must be 4-16 uppercase letters or digits.");
  }

  // Any unexpected DB/network error thrown below is automatically redacted
  // to "Internal Server Error" in NODE_ENV=production
  await db.coupons.apply(code);

  // Purges server ISR cache AND notifies the browser router via X-Dinou-Revalidated
  await revalidatePath("/checkout");
  return { ok: true };
}`}
                </CodeBlock>
              </section>
            </section>

            {/* 6. Request Context */}
            <section
              id="request-context"
              className="mt-12 pt-8 border-t scroll-mt-20"
            >
              <h2>
                6. Request Context, Cookies &amp; Headers (<code>getContext</code>)
              </h2>
              <p>
                Dinou provides <code>getContext()</code> (exported from{" "}
                <code>&quot;dinou/server&quot;</code>, <code>&quot;dinou&quot;</code>, and contextual{" "}
                <code>&quot;./dinou&quot;</code>) to access the underlying request
                and response lifecycle synchronously within any Server Function
                or SSR component. For the complete guide covering Server Components,
                SSG/PPR bailout rules, unified multi-runtime <code>env</code> bindings,
                and plugin state, see{" "}
                <Link href="/docs/request-context" className="text-blue-500 hover:underline font-medium">
                  Request Context (<code>getContext</code>)
                </Link>.
              </p>

              <div className="border rounded-lg p-4 bg-card not-prose my-6">
                <div className="flex items-center gap-2 font-semibold mb-2">
                  <Cookie className="h-5 w-5 text-amber-500" />
                  <span>RequestContextStore API</span>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-4">
                  <li>
                    <code>context.req.cookies</code>: Dictionary of incoming
                    client cookies (e.g. <code>cookies[&quot;auth_token&quot;]</code>).
                  </li>
                  <li>
                    <code>context.req.headers</code>: Incoming HTTP headers
                    dictionary.
                  </li>
                  <li>
                    <code>context.req.query</code>: URL search parameters.
                  </li>
                  <li>
                    <code>context.res.cookie(name, value, options)</code>: Sets an
                    HTTP <code>Set-Cookie</code> header before streaming begins (supporting{" "}
                    <code>httpOnly</code>, <code>secure</code>, <code>sameSite</code>, <code>maxAge</code>, etc.; if invoked mid-stream after headers are sent, non-<code>httpOnly</code> cookies still sync automatically via Flight stream commands).
                  </li>
                  <li>
                    <code>context.res.clearCookie(name, options?)</code>: Clears a
                    cookie from the client (defaults to <code>path: &quot;/&quot;</code> when omitted so root session cookies clear reliably without boilerplate).
                  </li>
                  <li>
                    <code>context.env</code> / <code>context.ctx</code> &amp; Plugin State: Exposes Edge/Cloudflare bindings as well as custom properties attached by <code>onRequest</code> plugins.
                  </li>
                </ul>
              </div>

              {/* 6.1 Reading */}
              <section id="reading-request" className="mt-6 scroll-mt-20">
                <h3>6.1. Reading Query, Headers &amp; Cookies</h3>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// src/actions/auth-check.ts
"use server";

import { getContext } from "dinou/server";

export async function getCurrentUser() {
  const context = getContext();

  const sessionToken = context.req.cookies["session_token"];
  const userAgent = context.req.headers["user-agent"];

  if (!sessionToken) return null;
  return await verifySession(sessionToken);
}`}
                </CodeBlock>
              </section>

              {/* 6.2 Mutating Cookies */}
              <section id="mutating-cookies" className="mt-8 scroll-mt-20">
                <h3>6.2. Setting &amp; Clearing Cookies</h3>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// src/actions/login.ts
"use server";

import { getContext } from "dinou/server";

export async function loginAction(formData: FormData) {
  const context = getContext();
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const session = await authenticateUser(email, password);

  // Set secure HTTP-only session cookie
  context.res.cookie("session_token", session.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days in seconds
    path: "/",
  });

  return { success: true };
}

export async function logoutAction() {
  const context = getContext();
  // Clears the cookie upon logout (defaults to path: "/" when omitted)
  context.res.clearCookie("session_token");
  return { success: true };
}`}
                </CodeBlock>
              </section>
            </section>

            {/* 7. Redirects */}
            <section id="redirects" className="mt-12 pt-8 border-t scroll-mt-20">
              <h2>
                7. Redirections (<code>redirect</code>)
              </h2>
              <p>
                Dinou provides a universal <code>redirect(destination)</code>{" "}
                utility exported from <code>&quot;dinou&quot;</code> (and contextual <code>&quot;./dinou&quot;</code>):
              </p>

              <div className="border rounded-lg p-4 bg-card not-prose my-6">
                <div className="flex items-center gap-2 font-semibold mb-2">
                  <ArrowRightLeft className="h-5 w-5 text-indigo-500" />
                  <span>Universal Execution Behavior</span>
                </div>
                <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-4">
                  <li>
                    <strong>In Server Functions (Fresh Soft SPA Navigation / No-JS PRG):</strong> When called inside a Server Function (e.g. form mutations or RPC calls), Dinou automatically navigates to the destination route via the SPA router with <strong><code>&#123; fresh: true &#125;</code></strong> (bypassing stale client cache without a full page reload). If the form was submitted without JavaScript, Dinou emits a native HTTP <code>303 See Other</code> redirect preserving any <code>Set-Cookie</code> headers.
                  </li>
                  <li>
                    <strong>In Server Components (Initial SSR):</strong> If headers have not yet been sent, Dinou issues a clean HTTP 302 redirect for SEO and search engine crawlers. If response streaming has already started, it completes the transition on the client upon hydration.
                  </li>
                  <li>
                    <strong>In Client Components (Declarative Redirects):</strong> When called directly in client components during render, it triggers an immediate client router replacement (<code>router.replace()</code>) without reloading the page.
                  </li>
                </ul>
              </div>

              <CodeBlock
                language="typescript"
                containerClassName="w-full overflow-hidden rounded-lg"
              >
{`// src/actions/checkout.ts
"use server";

import { redirect } from "dinou";
import db from "@/lib/db";

export async function completeOrder(orderId: string) {
  await db.orders.updateStatus(orderId, "PAID");

  // Supports both absolute internal paths ("/checkout/...") and relative paths ("./success")
  return redirect(\`/checkout/\${orderId}/success\`);
}`}
              </CodeBlock>

              <div className="border rounded-lg p-3.5 bg-muted/20 border-border text-xs text-muted-foreground space-y-1.5 not-prose my-4">
                <div className="font-semibold text-foreground flex items-center gap-1.5">
                  <Info className="h-4 w-4 text-blue-500" />
                  <span>Practical Rules When Calling <code>redirect()</code> in Server Functions</span>
                </div>
                <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                  <li>
                    <strong>Avoid swallowing inside <code>try / catch</code>:</strong> Inside a Server Function, <code>redirect()</code> throws an internal control-flow signal (<code>dinou-internal-redirect</code>). Call <code>return redirect(...)</code> <strong>outside</strong> <code>try / catch</code> blocks (or rethrow if <code>err?.$$type === &quot;dinou-internal-redirect&quot;</code>).
                  </li>
                  <li>
                    <strong>Relative path resolution (rewrite-safe):</strong> You can pass relative paths such as <code>redirect(&quot;./success&quot;)</code>; Dinou resolves them automatically against the caller&apos;s <strong>public browser route</strong> (<code>publicPath</code> / <code>x-dinou-current-path</code>), so calling <code>redirect(&quot;./success&quot;)</code> from a route rewritten via <Link href="/docs/plugins#url-rewrites" className="text-blue-500 hover:underline font-medium"><code>context.rewrite()</code></Link> navigates to <code>/success</code> without ever leaking the internal rewritten path.
                  </li>
                  <li>
                    <strong>Built-in Open-Redirect guard:</strong> <code>redirect()</code> strictly enforces safe internal application paths inside Server Functions—rejecting protocol-relative URLs (<code>//evil.com</code>, <code>///evil.com</code>), backslash variants (<code>/\</code>, <code>\/</code>), dangerous schemes (<code>javascript:</code>, <code>data:</code>, <code>vbscript:</code>), CRLF control characters, and external origins by falling back to <code>&quot;/&quot;</code>.
                  </li>
                </ul>
              </div>

              {/* Deep Dive Callout Box */}
              <div className="border rounded-lg p-5 bg-muted/20 not-prose my-6 space-y-4 min-w-0">
                <div className="flex items-center gap-2 font-semibold text-sm text-foreground">
                  <Sparkles className="h-4 w-4 text-purple-500" />
                  <span>Deep Dive: When are HTTP Headers Sent vs. Unsent in Dinou?</span>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  A foundational question when handling redirects across hybrid architectures is: <em>How does Dinou determine whether <code>redirect()</code> issues an HTTP 302 vs. a client-side transition, and is calling <code>redirect()</code> in a Server Component equivalent to invoking it via a Server Function?</em>
                </p>

                {/* The Equivalence Principle */}
                <div className="p-3.5 rounded-md bg-purple-500/10 border border-purple-500/20 space-y-1.5 text-xs min-w-0">
                  <div className="font-semibold text-purple-700 dark:text-purple-300 flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>The Equivalence Principle in Server Components</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Calling <code>redirect()</code> directly inside a Server Component vs. calling an imported Server Function (e.g., <code>await verifyUser()</code>) from that Server Component is <strong>functionally identical</strong>. Because both run inside the same server runtime during the same SSR request lifecycle, they share the exact same request context and streaming state.
                  </p>
                </div>

                {/* 4 Execution Contexts */}
                <div className="space-y-4 text-xs min-w-0">
                  {/* Case 1 */}
                  <div className="p-4 rounded-lg bg-blue-500/5 border border-blue-500/20 space-y-3 min-w-0">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start min-w-0">
                      <div className="md:col-span-5 space-y-2 min-w-0">
                        <div className="flex items-center justify-between">
                          <div className="font-semibold text-blue-700 dark:text-blue-300 flex items-center gap-1.5">
                            <Globe className="h-4 w-4" />
                            <span>1. SSR: Root / page_functions.ts / Plugin</span>
                          </div>
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium">
                            HTTP 302
                          </span>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          Occurs inside <code>getProps()</code> in <code>page_functions.ts</code>, at the top level of the root <code>page.tsx</code> Server Component (outside any <code>&lt;Suspense&gt;</code> boundary), or in a global plugin hook (<code>onRequest</code>) in <code>dinou.config.ts</code>.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                          Because zero HTML bytes have reached the wire (<code>headersSent === false</code>), Dinou issues a clean <strong>HTTP 302</strong> with a <code>Location</code> header. <strong>Crucial for SEO crawlers and search indexers.</strong>
                        </p>
                      </div>
                      <div className="md:col-span-7 min-w-0">
                        <TabbedCodeBlock
                          defaultTab="get-props"
                          tabs={[
                            {
                              id: "get-props",
                              label: "page_functions.ts",
                              language: "typescript",
                              code: `// src/dashboard/page_functions.ts
import { redirect, getContext } from "./dinou";

export async function getProps() {
  const ctx = getContext();
  if (!ctx.req.cookies.session_token) {
    // Evaluated before page rendering -> HTTP 302 redirect (or x-rsc-redirect on SPA nav)
    return redirect("/login");
  }
  return { user: { name: "Alex" } };
}`,
                            },
                            {
                              id: "server-comp",
                              label: "page.tsx (Server Component)",
                              language: "tsx",
                              code: `// src/dashboard/page.tsx (Server Component root)
import { redirect, getContext } from "./dinou";

export default async function DashboardPage() {
  const ctx = getContext();
  if (!ctx.req.cookies.session_token) {
    // At root before stream begins -> HTTP 302 redirect
    return redirect("/login");
  }

  return <h1>Welcome to Dashboard</h1>;
}`,
                            },
                            {
                              id: "plugin",
                              label: "dinou.config.ts (Plugin)",
                              language: "typescript",
                              code: `// dinou.config.ts (Global Plugin Hook)
import { defineConfig } from "dinou/config";

export default defineConfig({
  plugins: [
    {
      name: "auth-guard",
      async onRequest(request, context) {
        // context.req.path is normalized ("/dashboard" even on SPA RSC fetches)
        // and Response.redirect() auto-translates to x-rsc-redirect for <Link> navigations
        if (context.req.path.startsWith("/dashboard") && !context.req.cookies.session_token) {
          return Response.redirect(new URL("/login", request.url), 302);
        }
      },
    },
  ],
});`,
                            },
                          ]}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Case 2 */}
                  <div className="p-4 rounded-lg bg-amber-500/5 border border-amber-500/20 space-y-3 min-w-0">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start min-w-0">
                      <div className="md:col-span-5 space-y-2 min-w-0">
                        <div className="flex items-center justify-between">
                          <div className="font-semibold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                            <Zap className="h-4 w-4" />
                            <span>2. SSR: Deferred &lt;Suspense&gt;</span>
                          </div>
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-medium">
                            Client Hydration
                          </span>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          Occurs inside an async child wrapped in <code>&lt;Suspense fallback=&#123;&lt;Skeleton /&gt;&#125;&gt;</code>. React opens the HTTP connection with status <code>200 OK</code> immediately to stream the initial shell.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                          At HTTP protocol level, an open <code>200 OK</code> stream cannot turn into a <code>302</code>. Dinou safely emits <code>&lt;ClientRedirect /&gt;</code>, completing the transition upon browser hydration without breaking the stream.
                        </p>
                      </div>
                      <div className="md:col-span-7 min-w-0">
                        <CodeBlock
                          language="tsx"
                          containerClassName="w-full overflow-hidden rounded-md text-xs"
                        >
{`// src/reports/page.tsx (Server Component)
import { Suspense } from "react";
import { redirect } from "dinou";

async function RestrictedReport() {
  const isAllowed = await checkUserAccess();
  if (!isAllowed) {
    // 200 OK stream already open -> <ClientRedirect />
    return redirect("/unauthorized");
  }
  return <div>Financial Metrics</div>;
}

export default function Page() {
  return (
    <Suspense fallback={<p>Loading financial report...</p>}>
      <RestrictedReport />
    </Suspense>
  );
}`}
                        </CodeBlock>
                      </div>
                    </div>
                  </div>

                  {/* Case 3 */}
                  <div className="p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20 space-y-3 min-w-0">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start min-w-0">
                      <div className="md:col-span-5 space-y-2 min-w-0">
                        <div className="flex items-center justify-between">
                          <div className="font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                            <ArrowRightLeft className="h-4 w-4" />
                            <span>3. Server Function from Client</span>
                          </div>
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-medium">
                            Soft SPA Navigation
                          </span>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          Triggered from browser interactions (form actions or button clicks) via a dedicated <code>POST</code> request.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                          Dinou executes the server mutation and intercepts <code>redirect()</code> before streaming (headers unsent), returning redirect metadata. The client proxy navigates via the SPA router <strong>without a full page reload</strong>.
                        </p>
                      </div>
                      <div className="md:col-span-7 min-w-0">
                        <CodeBlock
                          language="typescript"
                          containerClassName="w-full overflow-hidden rounded-md text-xs"
                        >
{`// src/actions/cart.ts
"use server";

import { redirect } from "dinou";
import db from "@/lib/db";

export async function checkoutAction(formData: FormData) {
  const order = await db.orders.create({ ... });

  // Dedicated POST: soft SPA navigation in browser
  return redirect(\`/checkout/\${order.id}/success\`);
}`}
                        </CodeBlock>
                      </div>
                    </div>
                  </div>

                  {/* Case 4 */}
                  <div className="p-4 rounded-lg bg-indigo-500/5 border border-indigo-500/20 space-y-3 min-w-0">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start min-w-0">
                      <div className="md:col-span-5 space-y-2 min-w-0">
                        <div className="flex items-center justify-between">
                          <div className="font-semibold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                            <Sparkles className="h-4 w-4" />
                            <span>4. Client Component In-Render</span>
                          </div>
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-medium">
                            router.replace()
                          </span>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          When called directly inside a client component during browser rendering, no network request is sent to the server.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                          Dinou immediately delegates to <code>router.replace()</code> in the client SPA router, smoothly updating the URL and view in 0ms without a page reload.
                        </p>
                      </div>
                      <div className="md:col-span-7 min-w-0">
                        <CodeBlock
                          language="tsx"
                          containerClassName="w-full overflow-hidden rounded-md text-xs"
                        >
{`// src/components/client-guard.tsx
"use client";

import { redirect } from "dinou";

export function ClientGuard({ isAllowed }: { isAllowed: boolean }) {
  if (!isAllowed) {
    // In-browser render: executes router.replace() in SPA router
    return redirect("/forbidden");
  }

  return <button className="btn">Control Panel</button>;
}`}
                        </CodeBlock>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Reference Table */}
                <div className="border rounded-md overflow-x-auto bg-background w-full min-w-0">
                  <table className="w-full text-left text-xs border-collapse min-w-[760px]">
                    <thead>
                      <tr className="border-b bg-muted/40 font-semibold text-foreground">
                        <th className="p-2.5 w-[22%]">Invocation Context</th>
                        <th className="p-2.5 w-[14%]">Headers Sent?</th>
                        <th className="p-2.5 w-[40%]">Resulting Mechanism</th>
                        <th className="p-2.5 w-[24%]">Recommended For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr>
                        <td className="p-2.5 font-medium text-foreground align-top">
                          1. SSR Root (page_functions.ts, page.tsx, Plugin)
                        </td>
                        <td className="p-2.5 align-top">
                          <span className="text-emerald-600 dark:text-emerald-400 font-mono font-medium">No</span>
                        </td>
                        <td className="p-2.5 align-top space-y-1">
                          <div className="font-semibold text-foreground">
                            Hard HTTP Redirect (Status 302)
                          </div>
                          <p className="text-[11px] leading-relaxed">
                            Server issues an <code>HTTP/1.1 302 Found</code> with a <code>Location</code> header. The browser or search crawler intercepts it at the protocol level and fetches the new page as a fresh document.
                          </p>
                        </td>
                        <td className="p-2.5 align-top text-[11px] leading-relaxed">
                          Auth guards (<code>getProps</code>), root guards, global middleware plugins, SEO canonicals
                        </td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-medium text-foreground align-top">
                          2. SSR: Deferred (&lt;Suspense&gt;)
                        </td>
                        <td className="p-2.5 align-top">
                          <span className="text-amber-600 dark:text-amber-400 font-mono font-medium">Yes</span>
                          <span className="block text-[10px] text-muted-foreground">(200 OK stream open)</span>
                        </td>
                        <td className="p-2.5 align-top space-y-1">
                          <div className="font-semibold text-foreground">
                            Streaming Fallback (<code>&lt;ClientRedirect /&gt;</code>)
                          </div>
                          <p className="text-[11px] leading-relaxed">
                            Because the <code>200 OK</code> chunked stream cannot be rewritten to a <code>302</code>, Dinou injects <code>&lt;ClientRedirect /&gt;</code> into the stream. The browser router transitions upon hydration without aborting the connection.
                          </p>
                        </td>
                        <td className="p-2.5 align-top text-[11px] leading-relaxed">
                          Deferred conditional access, late data-dependent checks inside Suspense
                        </td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-medium text-foreground align-top">
                          3. Server Function (from Client Action)
                        </td>
                        <td className="p-2.5 align-top">
                          <span className="text-emerald-600 dark:text-emerald-400 font-mono font-medium">No</span>
                          <span className="block text-[10px] text-muted-foreground">(standard POST)</span>
                        </td>
                        <td className="p-2.5 align-top space-y-1">
                          <div className="font-semibold text-foreground">
                            Soft SPA Navigation (Status 200)
                          </div>
                          <p className="text-[11px] leading-relaxed">
                            Server returns HTTP <code>200 OK</code> with redirection metadata. Dinou&apos;s client runtime intercepts it and navigates via the SPA router without a full page reload or loss of client state.
                          </p>
                        </td>
                        <td className="p-2.5 align-top text-[11px] leading-relaxed">
                          Form submissions, shopping cart checkout, stateful mutations
                        </td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-medium text-foreground align-top">
                          4. Client Component (Render)
                        </td>
                        <td className="p-2.5 align-top">
                          <span className="text-muted-foreground font-mono font-medium">N/A</span>
                          <span className="block text-[10px] text-muted-foreground">(in-browser)</span>
                        </td>
                        <td className="p-2.5 align-top space-y-1">
                          <div className="font-semibold text-foreground">
                            Client Router Replacement (<code>router.replace()</code>)
                          </div>
                          <p className="text-[11px] leading-relaxed">
                            Executes 100% in the browser with zero server roundtrip. Immediately dispatches <code>router.replace()</code> in the client SPA router, updating route and UI in 0ms.
                          </p>
                        </td>
                        <td className="p-2.5 align-top text-[11px] leading-relaxed">
                          Pure UI state redirection, client-side permission gates
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Revalidation Cross-Link Banner */}
              <div className="border rounded-lg p-4 bg-muted/20 not-prose my-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-semibold text-sm text-foreground flex items-center gap-1.5">
                    <RefreshCw className="h-4 w-4 text-emerald-500" />
                    <span>Looking for Cache Revalidation?</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Learn how to purge stale SSG pages, layouts, and ISR cache slots on-demand using <code>revalidatePage</code>, <code>revalidateLayout</code>, <code>revalidatePath</code>, and <code>revalidateTag</code> in the dedicated guide.
                  </p>
                </div>
                <Link
                  href="/docs/revalidation"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline whitespace-nowrap px-3 py-1.5 rounded-md border border-border bg-background hover:bg-muted transition-colors flex-shrink-0"
                >
                  <span>Revalidation Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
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
