import { Link } from "dinou";
import { TableOfContents } from "@/docs/components/table-of-contents";
import { DocsPager } from "@/docs/components/docs-pager";
import { Badge } from "@/docs/components/ui/badge";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/docs/components/ui/alert";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/docs/components/ui/card";
import {
  Puzzle,
  RefreshCw,
  ArrowUpDown,
  Cpu,
  Zap,
  Sparkles,
  Layers,
  ShieldCheck,
  ArrowRight,
  Code2,
  Package,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { CodeBlock } from "@/docs/components/code-block";
import { TabbedCodeBlock } from "@/docs/components/tabbed-code-block";

const tocItems = [
  { id: "concept", title: "The Concept & Architecture", level: 2 },
  { id: "flight-rpc", title: "Flight RPC & Headless Updaters", level: 3 },
  { id: "architecture-flow", title: "5-Step Execution Lifecycle", level: 3 },
  { id: "when-to-use", title: "When to Use vs. <DinouCacheSlot>", level: 3 },
  { id: "implementation", title: "Step-by-Step Implementation", level: 2 },
  { id: "step-1-store", title: "1. The Global Store (Zustand)", level: 3 },
  { id: "step-2-updater", title: "2. The Headless Client Updater", level: 3 },
  { id: "step-3-mutation", title: "3. Server Function Mutation", level: 3 },
  { id: "step-4-query", title: "4. Server Data Query Function", level: 3 },
  { id: "step-5-display", title: "5. Display Component", level: 3 },
  { id: "step-6-page", title: "6. Putting It All Together in the Page", level: 3 },
  { id: "zero-dependency", title: "Zero-Dependency Option (useSyncExternalStore)", level: 2 },
  { id: "react-enhanced-suspense", title: "Zero-Store Option: react-enhanced-suspense v6", level: 2 },
  { id: "res-implementation", title: "Complete Walkthrough (<Invalidate /> + cacheAPI)", level: 3 },
  { id: "res-mutation-options", title: "Mutation Triggers: useActionState vs. EnhancedSuspense", level: 3 },
  { id: "res-caching-tips", title: "Caching, Multi-Resource & SSR Rules", level: 3 },
  { id: "comparison", title: "Comparison & Key Advantages", level: 2 },
];

export default function Page() {
  return (
    <div className="flex-1 flex flex-col xl:flex-row w-full max-w-[100vw]">
      <title>The Dinou Pattern | Dinou Docs</title>
      <meta
        name="description"
        content="Combine Server Functions, Headless Client Updaters, and React 19 primitives with your global store for surgical, optimistic UI state updates."
      />
      <link rel="canonical" href="https://dinou.dev/docs/pattern" />

      <main className="flex-1 py-6 lg:py-8 w-full min-w-0">
        <div className="container max-w-4xl px-4 md:px-6 mx-auto">
          {/* Header */}
          <div className="mb-8 space-y-4">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge
                variant="secondary"
                className="font-mono text-xs text-foreground bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
              >
                Architectural Pattern
              </Badge>
              <Badge
                variant="outline"
                className="font-mono text-xs text-emerald-700 dark:text-emerald-400 border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/30"
              >
                Surgical Reactivity
              </Badge>
              <Badge
                variant="outline"
                className="font-mono text-xs text-muted-foreground"
              >
                Flight RPC + Global Store
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                The Dinou Pattern
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Combine Server Functions, Headless Client Updaters, and React 19 primitives
              (<code>use()</code> and <code>&lt;Suspense&gt;</code>) with your global store (such as <strong>Zustand</strong>), native <code>useSyncExternalStore</code>, or zero-store{" "}
              <a href="#react-enhanced-suspense" className="text-primary hover:underline font-medium">
                <code>react-enhanced-suspense</code> v6
              </a>{" "}
              for surgical, zero-layout-shift reactivity &mdash; without route-wide reloads or lost input focus.
            </p>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none w-full break-words">
            {/* Concept Section */}
            <section id="concept" className="scroll-mt-20">
              <h2>The Concept &amp; Architecture</h2>
              <p>
                In full-stack React applications, mutations often trigger broad page re-renders or full route re-fetches. This can cause unnecessary re-renders of unrelated components, reset unsaved form inputs, or cause visible layout shifts.
              </p>
              <p>
                The <strong>Dinou Pattern</strong> offers a modern alternative by leveraging the unique ability of{" "}
                <Link href="/docs/server-functions">Server Functions</Link> to return Client Components directly over the React Flight RPC protocol. After executing a mutation securely on the server (across <strong>Node.js, Bun, Deno, Cloudflare Workers, or Netlify</strong>), the server returns an invisible <strong>Headless State Updater</strong> component that:
              </p>
              <ol>
                <li>
                  Mounts on the client (rendering <code>null</code>, emitting 0 DOM nodes and 0 layout shifts).
                </li>
                <li>
                  Executes a client-side <code>useEffect</code> upon mounting to notify a store.
                </li>
                <li>
                  Selectively invalidates only dependent queries, streaming the updated UI via React 19 <code>&lt;Suspense&gt;</code> and <code>use()</code> without full-page reloads.
                </li>
              </ol>

              {/* Sub-section: Flight RPC */}
              <div id="flight-rpc" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">Flight RPC &amp; Headless Updaters</h3>
                <p>
                  Because Server Functions communicate using the React Flight protocol rather than plain JSON REST endpoints, the server can return serialized references to Client Components with custom props:
                </p>
                <div className="grid gap-4 sm:grid-cols-2 not-prose my-4">
                  <div className="rounded-lg border bg-card p-4 space-y-2">
                    <div className="flex items-center gap-2 font-semibold text-sm text-emerald-600 dark:text-emerald-400">
                      <Cpu className="h-4 w-4" />
                      <span>Server Authority</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      The Server Function owns the business logic, validates inputs, and updates the database inside a secure server runtime (Node.js, Bun, Deno, Cloudflare Workers, or Netlify).
                    </p>
                  </div>
                  <div className="rounded-lg border bg-card p-4 space-y-2">
                    <div className="flex items-center gap-2 font-semibold text-sm text-emerald-600 dark:text-emerald-400">
                      <Layers className="h-4 w-4" />
                      <span>Client Synchronization</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Returning the headless component allows the server to orchestrate client state transitions without coupling to client network listeners.
                    </p>
                  </div>
                </div>
              </div>

              {/* Sub-section: 5-Step Architecture Flow */}
              <div id="architecture-flow" className="mt-8 scroll-mt-20">
                <h3 className="text-lg font-bold">5-Step Execution Lifecycle</h3>
                <p>
                  The following flow illustrates how the mutation, stream, store update, and surgical re-render operate in unison:
                </p>

                <div className="border rounded-xl p-5 bg-card not-prose mt-4 shadow-sm">
                  <div className="flex items-center gap-2 font-semibold mb-4 text-sm">
                    <Puzzle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                    <span>Lifecycle Timeline</span>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">1</div>
                      <div>
                        <div className="font-semibold text-foreground">Client Invocation</div>
                        <div className="text-xs text-muted-foreground">User submits an action; client invokes the Server Function (e.g. <code>addPatternTask()</code>) and sets a mutation promise into a headless boundary.</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">2</div>
                      <div>
                        <div className="font-semibold text-foreground">Backend Mutation (Server Runtime)</div>
                        <div className="text-xs text-muted-foreground">The Server Function writes changes safely to the database or external services on the server.</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">3</div>
                      <div>
                        <div className="font-semibold text-foreground">Flight Stream Response</div>
                        <div className="text-xs text-muted-foreground">Rather than raw JSON, the server streams back the invisible <code>&lt;PatternTaskUpdater /&gt;</code> Client Component.</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">4</div>
                      <div>
                        <div className="font-semibold text-foreground">Headless Mount &amp; Store Update</div>
                        <div className="text-xs text-muted-foreground">The updater mounts (rendering <code>null</code>), and its <code>useEffect</code> invalidates the key in the global store (e.g. <code>useTaskStore.getState().invalidateTasks()</code>).</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">5</div>
                      <div>
                        <div className="font-semibold text-foreground">Surgical Stream Re-fetch</div>
                        <div className="text-xs text-muted-foreground">Only the dependent query <code>&lt;Suspense&gt;</code> boundary re-fetches and streams the updated list, leaving form focus and scroll untouched.</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sub-section: Architectural Positioning vs <DinouCacheSlot> */}
              <div id="when-to-use" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">When to Use vs. <code>&lt;DinouCacheSlot&gt;</code></h3>
                <p>
                  Dinou provides two complementary surgical reactivity models without full-route reloads. Choose the one that matches who owns the state:
                </p>
                <div className="grid gap-4 sm:grid-cols-2 not-prose my-4">
                  <div className="rounded-lg border bg-card p-4 space-y-2">
                    <div className="font-semibold text-sm text-foreground flex items-center gap-2">
                      <RefreshCw className="h-4 w-4 text-blue-500" />
                      <span><code>&lt;DinouCacheSlot&gt;</code> + <code>refreshSlot()</code></span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Best for <strong>server-owned, cached RSC subtrees</strong> (shared dashboards, product stock badges, pricing cards) where you want ISR/tag caching (<Link href="/docs/revalidation" className="text-primary hover:underline"><code>revalidateTag</code></Link>) and zero client state stores. Explore <Link href="/docs/3d-segmentation" className="text-primary hover:underline">3D Subtree Caching</Link>.
                    </p>
                  </div>
                  <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-2">
                    <div className="font-semibold text-sm text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
                      <Sparkles className="h-4 w-4" />
                      <span>The Dinou Pattern (Flight + Store)</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Best for <strong>client-first interactive apps &amp; multi-widget coordination</strong> where a mutation on the server needs to orchestrate Zustand, Jotai, Redux, or <code>useSyncExternalStore</code> slices across independent client panels while preserving local input focus and scroll.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Implementation Walkthrough */}
            <section id="implementation" className="mt-12 scroll-mt-20">
              <h2>Step-by-Step Implementation</h2>
              <p>
                Here is the complete, modular implementation showing how Server Functions, Flight RPC, and Zustand orchestrate surgical reactivity without route revalidations:
              </p>

              {/* Step 1: Global Store */}
              <div id="step-1-store" className="mt-8 scroll-mt-20">
                <h3>1. The Global Store (Zustand)</h3>
                <p>
                  A minimal store holding a reactive invalidation key. Any global state manager (such as Zustand, Jotai, or Redux) works identically:
                </p>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// src/stores/task-store.ts
import { create } from "zustand";

interface TaskStore {
  tasksKey: number;
  invalidateTasks: () => void;
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasksKey: 0,
  invalidateTasks: () => set((state) => ({ tasksKey: state.tasksKey + 1 })),
}));`}
                </CodeBlock>
                <p className="mt-2 text-xs text-muted-foreground">
                  <strong>Why it matters:</strong> Calling <code>invalidateTasks()</code> increments <code>tasksKey</code>, signaling subscribing components to re-fetch their Suspense stream without triggering route-wide re-renders.
                </p>
              </div>

              {/* Step 2: Headless Updater */}
              <div id="step-2-updater" className="mt-8 scroll-mt-20">
                <h3>2. The Headless Client Updater</h3>
                <p>
                  An invisible Client Component that renders <code>null</code> (0 DOM elements), but invokes the store&apos;s invalidation action when mounted:
                </p>
                <CodeBlock
                  language="tsx"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// src/components/pattern-updater.tsx
"use client";
import { useEffect } from "react";
import { useTaskStore } from "../stores/task-store";

export default function PatternTaskUpdater({ id }: { id?: string }) {
  useEffect(() => {
    // Atomically signal the store outside the render cycle
    useTaskStore.getState().invalidateTasks();
  }, [id]);

  return null; // Headless component: emits zero DOM nodes and 0 layout shifts
}`}
                </CodeBlock>
              </div>

              {/* Step 3: Server Function Mutation */}
              <div id="step-3-mutation" className="mt-8 scroll-mt-20">
                <h3>3. The Server Function Mutation</h3>
                <p>
                  Performs the backend mutation on the server (Node.js, Bun, Deno, Cloudflare Workers, or Netlify) and returns the Headless Updater component over Flight RPC:
                </p>
                <CodeBlock
                  language="tsx"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// src/server-functions/pattern-demo.tsx
"use server";
import type { ReactNode } from "react";
import PatternTaskUpdater from "../components/pattern-updater";
import { tasksDb } from "./db";

export async function addPatternTask(text: string): Promise<ReactNode> {
  const trimmed = text.trim();
  const id = Math.random().toString(36).substring(2, 9);
  
  if (trimmed) {
    tasksDb.unshift({
      id,
      text: trimmed,
      createdAt: new Date().toLocaleTimeString(),
    });
  }

  // The server orchestrates the client by returning the Headless Updater!
  return <PatternTaskUpdater key={id} id={id} />;
}`}
                </CodeBlock>
              </div>

              {/* Step 4: Data Query Function */}
              <div id="step-4-query" className="mt-8 scroll-mt-20">
                <h3>4. Server Data Query Function</h3>
                <p>Fetches and renders the updated list directly on the server:</p>
                <CodeBlock
                  language="tsx"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// src/server-functions/pattern-demo.tsx (continued)
"use server";
import type { ReactNode } from "react";
import PatternTasksList from "../components/pattern-tasks-list";
import { tasksDb } from "./db";

export async function fetchPatternTasks(): Promise<ReactNode> {
  return <PatternTasksList tasks={[...tasksDb]} />;
}`}
                </CodeBlock>
                <p className="mt-2 text-xs text-muted-foreground">
                  <strong>Server or Client JSX:</strong> Because <code>fetchPatternTasks</code> streams over React Flight, it can return either a Client Component (such as <code>&lt;PatternTasksList /&gt;</code> when rows require local event handlers) or a pure Server Component (shipping 0 KB of list-rendering JavaScript to the browser).
                </p>
              </div>

              {/* Step 5: Display Component */}
              <div id="step-5-display" className="mt-8 scroll-mt-20">
                <h3>5. Display Component (Client Component)</h3>
                <p>Renders the list of tasks received from the server query:</p>
                <CodeBlock
                  language="tsx"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// src/components/pattern-tasks-list.tsx
"use client";

export interface PatternTaskItem {
  id: string;
  text: string;
  createdAt: string;
}

export default function PatternTasksList({ tasks }: { tasks: PatternTaskItem[] }) {
  if (!tasks || tasks.length === 0) {
    return <p className="text-muted-foreground text-sm">No tasks yet.</p>;
  }

  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <li key={task.id} className="p-2.5 rounded-lg border bg-card flex justify-between">
          <span>{task.text}</span>
          <span className="text-xs text-muted-foreground">{task.createdAt}</span>
        </li>
      ))}
    </ul>
  );
}`}
                </CodeBlock>
              </div>

              {/* Step 6: Page Coordination */}
              <div id="step-6-page" className="mt-8 scroll-mt-20">
                <h3>6. Putting It All Together in the Page</h3>
                <p>
                  The view coordinates mutation promises and queries with React 19&apos;s native <code>use()</code> hook and <code>&lt;Suspense&gt;</code>. Switch tabs below to explore each component in the unified architecture:
                </p>
                <TabbedCodeBlock
                  containerClassName="w-full overflow-hidden rounded-lg my-4"
                  tabs={[
                    {
                      id: "page",
                      label: "src/page.tsx",
                      language: "tsx",
                      code: `"use client";
import { useState, useEffect, Suspense, use, type ReactNode } from "react";
import { addPatternTask, fetchPatternTasks } from "./server-functions/pattern-demo";
import { useTaskStore } from "./stores/task-store";

function TasksStream({ promise }: { promise: Promise<ReactNode> }) {
  // Native React 19: unroll the Flight stream promise
  const content = use(promise);
  return <>{content}</>;
}

function MutationStream({ promise }: { promise: Promise<ReactNode> }) {
  const content = use(promise);
  return <>{content}</>;
}

export default function Page() {
  const tasksKey = useTaskStore((state) => state.tasksKey);
  const [text, setText] = useState("");
  const [isMutating, setIsMutating] = useState(false);
  const [mutationError, setMutationError] = useState<string | null>(null);
  const [mutationKey, setMutationKey] = useState(0);
  const [mutationPromise, setMutationPromise] = useState<Promise<ReactNode> | null>(null);
  const [tasksPromise, setTasksPromise] = useState<Promise<ReactNode>>(() => fetchPatternTasks());

  // Invalidate and re-fetch only when the store increments tasksKey
  useEffect(() => {
    if (tasksKey > 0) {
      setTasksPromise(fetchPatternTasks());
    }
  }, [tasksKey]);

  const handleAddTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || isMutating) return;

    setIsMutating(true);
    setMutationError(null);
    setMutationKey((k) => k + 1);

    const p = addPatternTask(trimmed);
    // Pass a handled promise to use() so a rejected mutation resolves to null
    // instead of crashing the React tree or mounting the Headless Updater
    setMutationPromise(p.catch(() => null));

    p.then(() => {
      setText(""); // Only clear user input when the mutation succeeds
    })
      .catch((err: Error) => {
        setMutationError(err.message || "Failed to add task");
      })
      .finally(() => {
        setIsMutating(false);
      });
  };

  return (
    <div className="space-y-6">
      {/* 1. Mutation Form */}
      <form onSubmit={handleAddTask} className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New task..."
          disabled={isMutating}
          className="input"
        />
        <button type="submit" disabled={isMutating || !text.trim()} className="btn-primary">
          {isMutating ? "Adding..." : "Add Task"}
        </button>
      </form>

      {mutationError && (
        <p role="alert" className="text-sm text-destructive">
          {mutationError}
        </p>
      )}

      {/* 2. Headless Mutation Mount (renders null, updates store) */}
      {mutationPromise && (
        <Suspense key={\`mutation-\${mutationKey}\`} fallback={null}>
          <MutationStream promise={mutationPromise} />
        </Suspense>
      )}

      {/* 3. Surgical Reactive Tasks List */}
      <Suspense
        key={\`pattern-tasks-\${tasksKey}\`}
        fallback={<div>Streaming updated list from server...</div>}
      >
        <TasksStream promise={tasksPromise} />
      </Suspense>
    </div>
  );
}`,
                    },
                    {
                      id: "store",
                      label: "src/stores/task-store.ts",
                      language: "typescript",
                      code: `import { create } from "zustand";

interface TaskStore {
  tasksKey: number;
  invalidateTasks: () => void;
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasksKey: 0,
  invalidateTasks: () => set((state) => ({ tasksKey: state.tasksKey + 1 })),
}));`,
                    },
                    {
                      id: "updater",
                      label: "src/components/pattern-updater.tsx",
                      language: "tsx",
                      code: `"use client";
import { useEffect } from "react";
import { useTaskStore } from "../stores/task-store";

export default function PatternTaskUpdater({ id }: { id?: string }) {
  useEffect(() => {
    // Atomically signal the store outside the render cycle
    useTaskStore.getState().invalidateTasks();
  }, [id]);

  return null; // Headless component: emits zero DOM nodes and 0 layout shifts
}`,
                    },
                    {
                      id: "server-fn",
                      label: "src/server-functions/pattern-demo.tsx",
                      language: "tsx",
                      code: `"use server";
import type { ReactNode } from "react";
import PatternTaskUpdater from "../components/pattern-updater";
import PatternTasksList from "../components/pattern-tasks-list";
import { tasksDb } from "./db";

export async function addPatternTask(text: string): Promise<ReactNode> {
  const trimmed = text.trim();
  const id = Math.random().toString(36).substring(2, 9);
  
  if (trimmed) {
    tasksDb.unshift({
      id,
      text: trimmed,
      createdAt: new Date().toLocaleTimeString(),
    });
  }

  // The server orchestrates the client by returning the Headless Updater!
  return <PatternTaskUpdater key={id} id={id} />;
}

export async function fetchPatternTasks(): Promise<ReactNode> {
  return <PatternTasksList tasks={[...tasksDb]} />;
}`,
                    },
                    {
                      id: "display",
                      label: "src/components/pattern-tasks-list.tsx",
                      language: "tsx",
                      code: `"use client";

export interface PatternTaskItem {
  id: string;
  text: string;
  createdAt: string;
}

export default function PatternTasksList({ tasks }: { tasks: PatternTaskItem[] }) {
  if (!tasks || tasks.length === 0) {
    return <p className="text-muted-foreground text-sm">No tasks yet.</p>;
  }

  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <li key={task.id} className="p-2.5 rounded-lg border bg-card flex justify-between">
          <span>{task.text}</span>
          <span className="text-xs text-muted-foreground">{task.createdAt}</span>
        </li>
      ))}
    </ul>
  );
}`,
                    },
                  ]}
                />
              </div>

              <Alert className="not-prose mt-8">
                <Zap className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <AlertTitle>How It Works</AlertTitle>
                <AlertDescription>
                  <ol className="list-decimal pl-4 space-y-1.5 mt-2 text-xs leading-relaxed">
                    <li>
                      User submits the form, initiating <code>addPatternTask()</code> without full-page reloads.
                    </li>
                    <li>
                      The mutation promise is passed to a headless <code>&lt;Suspense&gt;</code> boundary.
                    </li>
                    <li>
                      Server mutates the database and returns <code>&lt;PatternTaskUpdater /&gt;</code> over Flight RPC.
                    </li>
                    <li>
                      <code>PatternTaskUpdater</code> mounts, executing its <code>useEffect</code> to call <code>useTaskStore.getState().invalidateTasks()</code>.
                    </li>
                    <li>
                      The store notifies the page, calling <code>fetchPatternTasks()</code> to obtain the fresh stream.
                    </li>
                    <li>
                      Only the tasks list <code>&lt;Suspense&gt;</code> boundary updates smoothly, keeping inputs, state, and scroll position completely intact.
                    </li>
                  </ol>
                </AlertDescription>
              </Alert>

              {/* Technical Notes & Error Handling Callout */}
              <div className="rounded-xl border border-border/80 bg-muted/20 p-5 not-prose mt-6 space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  <span>Production Notes: Error Handling &amp; React Lifecycle</span>
                </div>

                <div className="space-y-4 text-xs">
                  {/* Point 1: Server errors & atomic rollbacks */}
                  <div className="rounded-lg border bg-card p-4 space-y-2">
                    <div className="font-semibold text-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Server-Side Mutation Errors &amp; Atomic Rollbacks
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      If the Server Function throws on the server, the client promise rejects with that error message and the Headless Updater <strong>never mounts</strong>. Passing <code>p.catch(() =&gt; null)</code> to <code>setMutationPromise</code> ensures <code>use(promise)</code> inside <code>&lt;MutationStream&gt;</code> resolves cleanly to <code>null</code> without requiring an outer <code>&lt;ErrorBoundary&gt;</code>, while your handler catches the original promise <code>p</code> and preserves the user&apos;s form input:
                    </p>
                    <CodeBlock
                      language="typescript"
                      containerClassName="w-full overflow-hidden rounded-md mt-2"
                    >
{`try {
  const p = addPatternTask(trimmed);
  setMutationPromise(p.catch(() => null)); // Prevents use(promise) render crash on failure
  await p; // If the server throws, execution jumps directly to catch
  setText(""); // Only clear input after success
} catch (error) {
  // Headless updater never mounted; store was NOT modified!
  const message = error instanceof Error ? error.message : "Failed to add task";
  setMutationError(message);
}`}
                    </CodeBlock>
                    <p className="text-muted-foreground leading-relaxed pt-1">
                      <strong>Production Error Redaction Tip:</strong> In <code>NODE_ENV=production</code>, Dinou automatically redacts uncaught Server Function exceptions to <code>&quot;Internal Server Error&quot;</code> so database connection strings, SQL queries, or internal paths never leak to the browser. When you want to show a controlled, user-safe validation message in production, attach <code>err.expose = true</code> or a non-empty <code>err.digest</code> property on the thrown error (for example, <code>Object.assign(new Error(&quot;Task title is required&quot;), &#123; expose: true &#125;)</code>).
                    </p>
                  </div>

                  {/* Points 2, 3 & 4 */}
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="rounded-lg border bg-card p-3.5 space-y-1.5">
                      <div className="font-semibold text-foreground flex items-center gap-2">
                        <RefreshCw className="h-3.5 w-3.5 text-amber-500" />
                        Consecutive Mutation Keys
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        When triggering multiple rapid mutations, incrementing <code>setMutationKey((k) =&gt; k + 1)</code> on the <code>&lt;Suspense key=...&gt;</code> boundary forces React to cleanly unmount the previous updater and mount the new one fresh.
                      </p>
                    </div>

                    <div className="rounded-lg border bg-card p-3.5 space-y-1.5">
                      <div className="font-semibold text-foreground flex items-center gap-2">
                        <Code2 className="h-3.5 w-3.5 text-slate-500" />
                        Lightweight Headless Footprint
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        Keep Headless Updaters purely functional with zero DOM output (<code>return null</code>). They exist solely as the reactive bridge between the Server Function RPC response and the client-side store.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg border bg-card p-3.5 space-y-1.5">
                    <div className="font-semibold text-foreground flex items-center gap-2">
                      <Cpu className="h-3.5 w-3.5 text-emerald-500" />
                      Optional SSR Initial Seed (Zero Mount Waterfall)
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Initializing <code>useState(() =&gt; fetchPatternTasks())</code> inside a pure <code>&quot;use client&quot;</code> page renders the <code>&lt;Suspense fallback&gt;</code> shell during SSR and fetches the initial Flight stream on browser mount. If you want the initial list streamed directly inside the first SSR HTML response with zero mount roundtrip, render the interactive client shell from a parent Server Component and pass <code>initialTasksPromise</code> as a prop (see <Link href="/docs/data-fetching" className="text-primary hover:underline">Data Fetching Strategies</Link>), keeping <code>tasksKey &gt; 0</code> for surgical post-mutation refreshes.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Zero-Dependency Alternative */}
            <section id="zero-dependency" className="mt-12 scroll-mt-20">
              <h2>Zero-Dependency Option: Native <code>useSyncExternalStore</code></h2>
              <p>
                If you prefer not to include any third-party state libraries in your client bundle, you can achieve the exact same surgical reactivity using React 19&apos;s native <code>useSyncExternalStore</code> hook:
              </p>
              <CodeBlock
                language="typescript"
                containerClassName="w-full overflow-hidden rounded-lg"
              >
{`// src/stores/native-store.ts
import { useSyncExternalStore } from "react";

let tasksKey = 0;
const listeners = new Set<() => void>();

export const nativeTaskStore = {
  getSnapshot: () => tasksKey,
  invalidateTasks: () => {
    tasksKey += 1;
    listeners.forEach((listener) => listener());
  },
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

export function useNativeTasksKey(): number {
  return useSyncExternalStore(
    nativeTaskStore.subscribe,
    nativeTaskStore.getSnapshot,
    nativeTaskStore.getSnapshot // Server snapshot for SSR hydration safety
  );
}`}
              </CodeBlock>
              <p className="mt-3 text-sm text-muted-foreground">
                In your Headless Updater, simply invoke <code>nativeTaskStore.invalidateTasks()</code> instead of <code>useTaskStore.getState().invalidateTasks()</code>. The lifecycle, Flight RPC streaming, and selective re-fetching behavior remain 100% identical.
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                <strong>SSR Concurrency Safety:</strong> Although <code>tasksKey</code> is declared at module scope, it is never mutated during rendering or on the server &mdash; <code>invalidateTasks()</code> only executes inside <code>PatternTaskUpdater</code>&apos;s browser <code>useEffect</code>, so every SSR request deterministically snapshots <code>0</code> with zero cross-request leakage or hydration mismatch.
              </p>
            </section>

            {/* Zero-Store Alternative: react-enhanced-suspense v6 */}
            <section id="react-enhanced-suspense" className="mt-12 pt-8 border-t scroll-mt-20">
              <div className="flex items-center gap-2.5 flex-wrap mb-2">
                <h2 className="m-0">
                  Zero-Store Option: <code>react-enhanced-suspense</code> v6
                </h2>
                <Badge
                  variant="outline"
                  className="font-mono text-xs text-purple-700 dark:text-purple-300 border-purple-500/30 bg-purple-50/60 dark:bg-purple-950/30"
                >
                  Optional Companion (React 19)
                </Badge>
              </div>
              <p className="mt-3">
                While the pure React 19 + Zustand (or <code>useSyncExternalStore</code>) implementation above requires zero extra Suspense abstractions, you can eliminate the global store, manual <code>tasksKey</code> counters, <code>useEffect</code> refetch wiring, and custom <code>use(promise)</code> stream wrappers altogether by pairing The Dinou Pattern with{" "}
                <a
                  href="https://www.npmjs.com/package/react-enhanced-suspense"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-medium"
                >
                  <code>react-enhanced-suspense</code> v6
                </a>.
              </p>
              <p>
                Instead of building a dedicated store slice and updater component for every resource, you write <strong>one generic headless <code>&lt;Invalidate resourceId=&#123;...&#125; /&gt;</code> component</strong> for your entire app. When a Server Function completes a mutation, it returns <code>&lt;Invalidate /&gt;</code> over Flight RPC, which invokes <code>cacheAPI.invalidate(resourceId)</code> inside <code>startTransition</code> &mdash; smoothly refreshing every mounted <code>&lt;Suspense resourceId=&#123;...&#125;&gt;</code> consumer in place, with built-in <strong>error recovery (<code>onError</code>)</strong>, <strong>automatic retries</strong>, <strong>progressive timeout fallbacks</strong>, and <strong>optional O(1) LRU caching</strong>.
              </p>

              <div className="not-prose my-4">
                <CodeBlock
                  language="bash"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`npm install react-enhanced-suspense`}
                </CodeBlock>
              </div>

              {/* Sub-section: Complete Walkthrough */}
              <div id="res-implementation" className="mt-8 scroll-mt-20">
                <h3>Complete Walkthrough (<code>&lt;Invalidate /&gt;</code> + <code>cacheAPI</code>)</h3>
                <p>
                  Compare this with the 6-step pure React 19 implementation above: no Zustand store, no <code>tasksKey</code> counter, no <code>useEffect</code> refetch hook, and no <code>TasksStream</code> wrapper calling <code>use(promise)</code>. Switch tabs to inspect every file:
                </p>

                <div className="not-prose my-4">
                  <TabbedCodeBlock
                    defaultTab="invalidate"
                    containerClassName="w-full overflow-hidden rounded-lg"
                    tabs={[
                      {
                        id: "invalidate",
                        label: "src/components/invalidate.tsx",
                        language: "tsx",
                        code: `// One reusable headless updater for your entire application
"use client";
import { startTransition, useEffect, useRef } from "react";
import { cacheAPI, type ResourceId } from "react-enhanced-suspense";

export function Invalidate({ resourceId }: { resourceId: ResourceId }) {
  const ranRef = useRef(false);

  useEffect(() => {
    // Guard against React StrictMode double-effects in development
    if (ranRef.current) return;
    ranRef.current = true;

    // Wrapping in startTransition keeps existing UI visible while refetching
    startTransition(() => {
      cacheAPI.invalidate(resourceId);
    });
  }, [resourceId]);

  return null; // 0 DOM nodes emitted, 0 layout shift
}`,
                      },
                      {
                        id: "server-fn",
                        label: "src/server-functions/pattern-demo.tsx",
                        language: "tsx",
                        code: `"use server";
import type { ReactNode } from "react";
import { Invalidate } from "../components/invalidate";
import PatternTasksList from "../components/pattern-tasks-list";
import { tasksDb } from "./db";

// Option A (Recommended): React 19 useActionState Server Action
export async function addPatternTaskAction(
  _prevState: ReactNode,
  formData: FormData
): Promise<ReactNode> {
  const trimmed = String(formData.get("text") ?? "").trim();
  if (!trimmed) {
    return <p role="alert" className="text-sm text-destructive">Task cannot be empty.</p>;
  }

  const id = Math.random().toString(36).substring(2, 9);
  tasksDb.unshift({
    id,
    text: trimmed,
    createdAt: new Date().toLocaleTimeString(),
  });

  // Stream optional user feedback + headless invalidation over Flight RPC!
  // Unique key ensures every mutation triggers a fresh <Invalidate /> mount.
  return (
    <>
      <p className="text-xs text-emerald-600">Task added!</p>
      <Invalidate key={id} resourceId="tasks" />
    </>
  );
}

// Option B: Direct Server Function for declarative <Suspense> mutations
export async function addPatternTask(text: string): Promise<ReactNode> {
  const trimmed = text.trim();
  if (!trimmed) throw new Error("Task cannot be empty.");

  const id = Math.random().toString(36).substring(2, 9);
  tasksDb.unshift({
    id,
    text: trimmed,
    createdAt: new Date().toLocaleTimeString(),
  });

  return <Invalidate key={id} resourceId="tasks" />;
}

// Server query function returning streamed JSX (RSC or Client Component)
export async function fetchPatternTasks(): Promise<ReactNode> {
  return <PatternTasksList tasks={[...tasksDb]} />;
}`,
                      },
                      {
                        id: "form-action-state",
                        label: "add-task-form.tsx (Option A: useActionState)",
                        language: "tsx",
                        code: `// Recommended default: React 19 useActionState for mutations
"use client";
import { useActionState, type ReactNode } from "react";
import { addPatternTaskAction } from "../server-functions/pattern-demo";

export function AddTaskForm() {
  const [result, formAction, isPending] = useActionState<ReactNode, FormData>(
    addPatternTaskAction,
    null
  );

  return (
    <div className="space-y-2">
      <form action={formAction} className="flex gap-2">
        <input
          name="text"
          type="text"
          placeholder="New task..."
          disabled={isPending}
          className="input"
          required
        />
        <button type="submit" disabled={isPending} className="btn-primary">
          {isPending ? "Adding..." : "Add Task"}
        </button>
      </form>

      {/* Renders server feedback + mounts headless <Invalidate key={id} /> */}
      {result}
    </div>
  );
}`,
                      },
                      {
                        id: "form-suspense",
                        label: "add-task-form.tsx (Option B: EnhancedSuspense)",
                        language: "tsx",
                        code: `// Alternative: Declarative mutation using EnhancedSuspense
// Gains built-in fallback, timeouts, retry, and onError(error, retry)
"use client";
import { useState } from "react";
import Suspense from "react-enhanced-suspense";
import { addPatternTask } from "../server-functions/pattern-demo";

export function AddTaskFormSuspense() {
  const [text, setText] = useState("");
  // Keep submission strictly in local state so a remount never replays a write
  const [submission, setSubmission] = useState<{ id: number; text: string } | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    setSubmission({ id: Date.now(), text: trimmed });
    setText("");
  }

  return (
    <div className="space-y-2">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New task..."
          className="input"
        />
        <button type="submit" disabled={!text.trim()} className="btn-primary">
          Add Task
        </button>
      </form>

      {submission && (
        <Suspense
          resourceId={["add-task", submission.id]}
          fallback={<p className="text-xs text-muted-foreground">Saving...</p>}
          timeouts={[3000]}
          timeoutFallbacks={[<p className="text-xs text-amber-600">Still saving...</p>]}
          onError={(err, retry) => (
            <div role="alert" className="text-xs text-destructive flex items-center gap-2">
              <span>Failed: {err.message}</span>
              <button type="button" onClick={retry} className="underline">
                Retry
              </button>
            </div>
          )}
        >
          {/* Omit { signal }: AbortSignal is not serializable over Flight RPC */}
          {() => addPatternTask(submission.text)}
        </Suspense>
      )}
    </div>
  );
}`,
                      },
                      {
                        id: "page",
                        label: "src/page.tsx (Declarative Consumer)",
                        language: "tsx",
                        code: `"use client";
import Suspense from "react-enhanced-suspense";
import { AddTaskForm } from "./components/add-task-form";
import { fetchPatternTasks } from "./server-functions/pattern-demo";

export default function Page() {
  return (
    <div className="space-y-6">
      {/* 1. Mutation Form (never loses focus or resets unrelated state) */}
      <AddTaskForm />

      {/* 2. Declarative Query: no store, no useEffect, no use(promise) wrapper! */}
      {/*    Automatically refetches whenever <Invalidate resourceId="tasks" /> mounts */}
      <Suspense
        resourceId="tasks"
        fallback={<p className="text-sm text-muted-foreground">Loading tasks...</p>}
        timeouts={[3000]}
        timeoutFallbacks={[
          <p className="text-sm text-amber-600">Still loading tasks, hang tight...</p>,
        ]}
        onError={(err, retry) => (
          <div className="p-3 rounded-lg border border-destructive/30 text-sm space-y-2">
            <p className="text-destructive">Failed to load tasks: {err.message}</p>
            <button type="button" onClick={retry} className="btn-secondary text-xs">
              Try again
            </button>
          </div>
        )}
      >
        {() => fetchPatternTasks()}
      </Suspense>
    </div>
  );
}`,
                      },
                    ]}
                  />
                </div>
              </div>

              {/* Sub-section: Option A vs Option B */}
              <div id="res-mutation-options" className="mt-8 scroll-mt-20">
                <h3>Mutation Triggers: <code>useActionState</code> vs. <code>EnhancedSuspense</code></h3>
                <p>
                  For <strong>reads</strong>, <code>EnhancedSuspense</code> shines unambiguously. For <strong>writes (mutations)</strong>, you can pair <code>&lt;Invalidate /&gt;</code> with either React 19&apos;s native <code>useActionState</code> or a declarative <code>EnhancedSuspense</code> boundary &mdash; choose based on your form needs:
                </p>
                <div className="grid gap-4 md:grid-cols-2 not-prose my-4 text-xs">
                  <div className="rounded-lg border border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/15 p-4 space-y-2">
                    <div className="font-semibold text-sm text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>Option A: React 19 <code>useActionState</code> (Recommended Default)</span>
                    </div>
                    <ul className="list-disc pl-4 space-y-1.5 text-muted-foreground leading-relaxed">
                      <li><strong>Strictly event-driven:</strong> Executes only when the user submits the form &mdash; zero risk of accidentally re-running a non-idempotent write on component remount.</li>
                      <li><strong>Native <code>isPending</code> flag:</strong> Easily disable inputs and submit buttons while the Server Action is in flight.</li>
                      <li><strong>Clean JSX result channel:</strong> Rendering <code>&#123;result&#125;</code> directly mounts both user feedback (toasts/validation) and <code>&lt;Invalidate key=&#123;id&#125; /&gt;</code>.</li>
                    </ul>
                  </div>

                  <div className="rounded-lg border border-purple-500/30 bg-purple-50/40 dark:bg-purple-950/15 p-4 space-y-2">
                    <div className="font-semibold text-sm text-purple-700 dark:text-purple-300 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 shrink-0" />
                      <span>Option B: Declarative <code>EnhancedSuspense</code> Mutation</span>
                    </div>
                    <ul className="list-disc pl-4 space-y-1.5 text-muted-foreground leading-relaxed">
                      <li><strong>One primitive for reads &amp; writes:</strong> Automatically gains <code>fallback</code>, progressive <code>timeouts</code>, exponential <code>retry</code>, and one-click <code>onError(err, retry)</code>.</li>
                      <li><strong>Trade-off &mdash; no external <code>isPending</code>:</strong> Loading state renders inside the Suspense fallback rather than as a boolean prop on sibling buttons.</li>
                      <li><strong>Local state rule:</strong> Keep <code>submission</code> strictly in local component state (never in URL/global state) and avoid enabling <code>cache</code> on non-idempotent writes.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Sub-section: Caching, Multi-Resource & SSR Rules */}
              <div id="res-caching-tips" className="mt-8 scroll-mt-20">
                <h3>Caching, Multi-Resource Invalidation &amp; SSR Rules</h3>
                <div className="space-y-3 not-prose my-4 text-xs">
                  <div className="rounded-lg border bg-card p-3.5 space-y-1.5">
                    <div className="font-semibold text-foreground flex items-center gap-2">
                      <Package className="h-3.5 w-3.5 text-purple-500" />
                      <span><code>resourceId</code> Alone vs. <code>resourceId</code> + <code>cache</code></span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      <code>cacheAPI.invalidate(resourceId)</code> triggers a live refetch on every mounted <code>&lt;Suspense resourceId=&#123;...&#125;&gt;</code> <strong>even when <code>cache</code> is omitted (<code>false</code>)</strong>. Leaving <code>cache</code> off fetches fresh on remount while still deduplicating unrelated parent re-renders. Adding <code>cache</code> (optionally with <code>cacheTTL=&#123;60_000&#125;</code> and <code>cacheVersion</code>) enables an O(1) LRU in-memory cache with synchronous zero-flicker hits across remounts and sibling in-flight deduplication &mdash; and stays SSR-safe by default (server caching is disabled unless explicitly opted in).
                    </p>
                  </div>

                  <div className="rounded-lg border bg-card p-3.5 space-y-1.5">
                    <div className="font-semibold text-foreground flex items-center gap-2">
                      <Layers className="h-3.5 w-3.5 text-blue-500" />
                      <span>Multi-Resource Invalidation &amp; Structured Keys</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      <code>resourceId</code> accepts structured arrays and objects (e.g. <code>resourceId=&#123;[&quot;tasks&quot;, &#123; filter, page &#125;]&#125;</code>) serialized deterministically regardless of object key order, automatically preventing stale race conditions when filters change. A single mutation can also return multiple headless invalidators (e.g. <code>&lt;Invalidate key=&#123;...&#125; resourceId=&quot;tasks&quot; /&gt;</code> alongside <code>&lt;Invalidate key=&#123;...&#125; resourceId=&quot;stats&quot; /&gt;</code>) to refresh independent widgets across the page in one roundtrip.
                    </p>
                  </div>

                  <div className="rounded-lg border border-amber-500/30 bg-amber-50/40 dark:bg-amber-950/15 p-3.5 space-y-1.5">
                    <div className="font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2">
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                      <span>Important Boundaries: <code>cachePersist</code>, <code>AbortSignal</code> &amp; <code>&quot;use client&quot;</code></span>
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-muted-foreground leading-relaxed">
                      <li><strong>Never combine <code>cachePersist</code> with JSX/RSC returns:</strong> In-memory <code>cache</code> works great for both JSON data and Server Functions returning JSX/RSC, but <code>cachePersist</code> writes to <code>localStorage</code> via JSON serialization and must only be used with plain JSON-serializable data.</li>
                      <li><strong>Omit <code>&#123; signal &#125;</code> on Server Functions:</strong> <code>AbortSignal</code> cannot be serialized across React Flight RPC. Write <code>&#123;() =&gt; myServerFn(id)&#125;</code> instead (reserve <code>&#123;(&#123; signal &#125;) =&gt; fetch(url, &#123; signal &#125;)&#125;</code> for browser HTTP fetches). Stale UI race protection still works automatically when <code>resourceId</code> changes.</li>
                      <li><strong>Client Boundary:</strong> Any <code>&lt;Suspense&gt;</code> using client features (<code>resourceId</code>, <code>cache</code>, <code>retry</code>, <code>onError</code>, <code>timeouts</code>, or function <code>children</code>) must be rendered from a <code>&quot;use client&quot;</code> component.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Comparison Section */}
            <section id="comparison" className="mt-12 scroll-mt-20">
              <h2>Comparison &amp; Key Advantages</h2>
              <p>
                Comparing the Dinou Pattern against cached 3D Server Slots (<code>&lt;DinouCacheSlot&gt;</code>) and traditional client-side data fetching (REST / React Query):
              </p>

              <div className="not-prose my-6 overflow-x-auto">
                <table className="w-full text-sm border-collapse border rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800 text-left">
                      <th className="p-3 font-semibold border-b">Feature</th>
                      <th className="p-3 font-semibold border-b text-emerald-600 dark:text-emerald-400">The Dinou Pattern</th>
                      <th className="p-3 font-semibold border-b text-blue-600 dark:text-blue-400">&lt;DinouCacheSlot&gt; + refreshSlot()</th>
                      <th className="p-3 font-semibold border-b text-muted-foreground">REST / React Query (SPA)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y text-xs">
                    <tr>
                      <td className="p-3 font-medium">Reactivity Scope</td>
                      <td className="p-3 text-emerald-600 dark:text-emerald-400 font-semibold">Surgical (store-subscribed or <code>resourceId</code> boundaries)</td>
                      <td className="p-3 text-blue-600 dark:text-blue-400 font-semibold">Surgical (targeted cached RSC slot)</td>
                      <td className="p-3 text-emerald-600 dark:text-emerald-400">Surgical (query key invalidation)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Form / Input Focus</td>
                      <td className="p-3 text-emerald-600 dark:text-emerald-400 font-semibold">100% Preserved (zero blur or reset)</td>
                      <td className="p-3 text-blue-600 dark:text-blue-400 font-semibold">Preserved (in-place React reconciliation)</td>
                      <td className="p-3 text-emerald-600 dark:text-emerald-400">Preserved</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Bundle Overhead</td>
                      <td className="p-3 text-emerald-600 dark:text-emerald-400 font-semibold">0 KB (Native), ~1 KB (Zustand), or <code>react-enhanced-suspense</code></td>
                      <td className="p-3 text-blue-600 dark:text-blue-400 font-semibold">0 KB extra client store</td>
                      <td className="p-3 text-amber-600 dark:text-amber-400 font-medium">~12&ndash;15 KB (client query library)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Backend Architecture</td>
                      <td className="p-3 text-emerald-600 dark:text-emerald-400 font-semibold">Universal Server Functions (&quot;use server&quot;)</td>
                      <td className="p-3 text-blue-600 dark:text-blue-400 font-semibold">Async RSC + ISR / Tag Cache</td>
                      <td className="p-3 text-amber-600 dark:text-amber-400 font-medium">Requires dedicated HTTP API endpoints (/api/...)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Data Transport</td>
                      <td className="p-3 text-emerald-600 dark:text-emerald-400 font-semibold">React Flight RPC (typed component streaming)</td>
                      <td className="p-3 text-blue-600 dark:text-blue-400 font-semibold">React Flight Slot Stream</td>
                      <td className="p-3 text-amber-600 dark:text-amber-400 font-medium">JSON serialization + manual client fetch logic</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Boilerplate</td>
                      <td className="p-3 text-emerald-600 dark:text-emerald-400 font-semibold">Zero API routes, controllers, or fetch hooks</td>
                      <td className="p-3 text-blue-600 dark:text-blue-400 font-semibold">Zero stores, zero API routes</td>
                      <td className="p-3 text-amber-600 dark:text-amber-400 font-medium">Manual endpoints, fetch hooks, error states, and types</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">DOM Impact</td>
                      <td className="p-3 text-emerald-600 dark:text-emerald-400 font-semibold">0 DOM nodes emitted by headless updater</td>
                      <td className="p-3 text-blue-600 dark:text-blue-400 font-semibold">In-place slot subtree swap</td>
                      <td className="p-3 text-muted-foreground">N/A (data only)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid gap-6 md:grid-cols-2 not-prose my-6">
                <Card className="border-emerald-500/20 bg-emerald-50/50 dark:bg-emerald-950/20 shadow-xs">
                  <CardHeader>
                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold">
                      <ArrowUpDown className="h-5 w-5" />
                      <span>Surgical Reactivity</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm">
                    Only the targeted component re-fetches and re-renders. Inputs, local states, and other UI sections remain completely untouched.
                  </CardContent>
                </Card>
                <Card className="border-emerald-500/20 bg-emerald-50/50 dark:bg-emerald-950/20 shadow-xs">
                  <CardHeader>
                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold">
                      <Sparkles className="h-5 w-5" />
                      <span>Zero Friction State Management</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm">
                    Pairs seamlessly with your existing global store (Zustand, Jotai, or Redux), native <code>useSyncExternalStore</code>, or zero-store <code>react-enhanced-suspense</code> v6 alongside React 19&apos;s Flight RPC and <code>&lt;Suspense&gt;</code>.
                  </CardContent>
                </Card>
              </div>

              <div className="border rounded-lg p-4 bg-muted/20 not-prose my-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-semibold text-sm text-foreground flex items-center gap-1.5">
                    <Layers className="h-4 w-4 text-emerald-500" />
                    <span>Explore All 14 Data Fetching &amp; Streaming Strategies</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    See how The Dinou Pattern fits alongside Server Components, <code>getProps</code>, 3D Cache Slots, and PPR in the comprehensive Data Fetching guide.
                  </p>
                </div>
                <Link
                  href="/docs/data-fetching"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline whitespace-nowrap px-3 py-1.5 rounded-md border border-border bg-background hover:bg-muted transition-colors shrink-0"
                >
                  <span>Data Fetching Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>

            {/* Documentation Previous / Next Pager */}
            <DocsPager />
          </div>
        </div>
      </main>

      {/* Sidebar TOC - Hidden on Mobile */}
      <aside className="hidden xl:block w-64 pl-8 py-6 lg:py-8 shrink-0">
        <div className="sticky top-20">
          <TableOfContents items={tocItems} />
        </div>
      </aside>
    </div>
  );
}
