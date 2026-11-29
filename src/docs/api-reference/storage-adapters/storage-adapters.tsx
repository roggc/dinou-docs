"use client";

import { Alert, AlertDescription, AlertTitle } from "@/docs/components/ui/alert";
import { TabbedCodeBlock } from "@/docs/components/tabbed-code-block";
import {
  Layers,
  Sliders,
  Globe,
  Database,
  Code2,
  Settings,
} from "lucide-react";

export function StorageAdaptersSection() {
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center rounded-md bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400 ring-1 ring-inset ring-amber-500/20">
          Storage Abstraction
        </span>
        <span className="inline-flex items-center rounded-md bg-blue-500/10 px-2 py-0.5 text-xs font-medium text-blue-600 dark:text-blue-400 ring-1 ring-inset ring-blue-500/20">
          Pluggable Engine
        </span>
      </div>

      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
        Dinou completely decouples ISR and Micro-ISR caching logic from physical storage media. All pre-rendered HTML, RSC route payloads, segment layouts, and slot fragments are read and written through a unified <code>StorageAdapter</code> interface.
      </p>

      {/* Architecture Feature Cards */}
      <div className="grid md:grid-cols-3 gap-4 my-4 not-prose text-xs">
        <div className="p-4 rounded-lg bg-card border border-border space-y-2">
          <div className="font-semibold text-foreground flex items-center gap-1.5">
            <Layers className="h-4 w-4 text-amber-500" />
            <span>Physical Decoupling</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Switch between local disk, distributed memory caches, edge KV stores, or custom object storage without modifying application components or data loaders.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-card border border-border space-y-2">
          <div className="font-semibold text-foreground flex items-center gap-1.5">
            <Sliders className="h-4 w-4 text-purple-500" />
            <span>Companion Metadata</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Every cached entry preserves associated metadata, including generation timestamps (<code>generatedAt</code>), assigned cache tags, and ISR revalidation windows.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-card border border-border space-y-2">
          <div className="font-semibold text-foreground flex items-center gap-1.5">
            <Globe className="h-4 w-4 text-blue-500" />
            <span>Cluster Sharing</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            In multi-instance setups (Kubernetes, Cloud Run, Edge workers), adapters like <code>RedisStorage</code> or <code>CloudflareKVStorage</code> share generated artifacts globally across all nodes.
          </p>
        </div>
      </div>

      {/* Sub-section 1: Built-in Adapters */}
      <div id="storage-adapters-list" className="scroll-mt-20 mt-6 pt-4 border-t border-border/60">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold text-foreground m-0 flex items-center gap-2">
            <Database className="h-4 w-4 text-amber-500" />
            <span>Built-In Adapters Reference</span>
          </h3>
        </div>
        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
          Production storage engines available directly from <code>dinou/server</code>.
        </p>

        <div className="not-prose overflow-x-auto rounded-lg border border-border my-4">
          <table className="w-full text-xs text-left border-collapse min-w-[700px]">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground font-semibold">
              <tr>
                <th className="p-3">Adapter Class</th>
                <th className="p-3">Constructor Signature</th>
                <th className="p-3">Metadata Strategy</th>
                <th className="p-3">Target Environment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card text-muted-foreground">
              <tr>
                <td className="p-3 font-mono font-semibold text-primary align-top">FileSystemStorage</td>
                <td className="p-3 font-mono text-[11px] text-foreground align-top">new FileSystemStorage(baseDir?: string)</td>
                <td className="p-3 align-top leading-relaxed">
                  Writes companion <code>metadata.json</code>, <code>layout.metadata.json</code>, and <code>slot.metadata.json</code> files alongside cached payloads.
                </td>
                <td className="p-3 align-top leading-relaxed">
                  Local development, single-node Node.js / Bun / Docker / VPS servers (default: <code>.dinou/dist2</code>). Always used internally during <code>dinou build</code> SSG generation so live Redis clusters are never polluted at build time.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-semibold text-primary align-top">RedisStorage</td>
                <td className="p-3 font-mono text-[11px] text-foreground align-top">new RedisStorage(redisClient: any, prefixOrOptions?: string | RedisStorageOptions)</td>
                <td className="p-3 align-top leading-relaxed">
                  Serializes content and metadata as JSON under a configurable key prefix (default: <code>&quot;dinou:cache:&quot;</code>), plus Redis-backed cluster tombstones (<code>__tombstone__:*</code>) and tag invalidation timestamps (<code>__tag_inv__:*</code>). Auto-detects <code>node-redis</code> v4/v5 (<code>scanIterator</code>), <code>ioredis</code> (<code>scanStream</code>), <code>@upstash/redis</code> (<code>keys</code>), and cursor <code>scan</code> clients.
                </td>
                <td className="p-3 align-top leading-relaxed">
                  Multi-container Kubernetes clusters, AWS ECS, Google Cloud Run, distributed Node.js / Bun servers. Lazily hydrates cold keys from <code>.dinou/dist2</code> by default (<code>hydrateFromDisk: true</code>) and enforces a bounded per-operation I/O timeout (<code>timeoutMs: 5000</code> by default, or <code>DINOU_STORAGE_TIMEOUT_MS</code>).
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-semibold text-primary align-top">CloudflareKVStorage</td>
                <td className="p-3 font-mono text-[11px] text-foreground align-top">new CloudflareKVStorage(kvNamespace: any, options?: CloudflareKVStorageOptions)</td>
                <td className="p-3 align-top leading-relaxed">
                  Leverages Cloudflare KV native metadata attributes via <code>getWithMetadata()</code> and <code>put(..., &#123; metadata &#125;)</code>, zero-<code>kv.get()</code> <code>kv.list()</code> tag discovery, automatic <code>&gt;1024 B</code> metadata overflow handling, and cursor pagination beyond 1,000 keys.
                </td>
                <td className="p-3 align-top leading-relaxed">
                  Cloudflare Workers at global edge scale (auto-selected from <code>env.DINOU_CACHE</code> when bound). Supports <code>hydrateFromDisk</code> and <code>timeoutMs</code> (default <code>5000</code> ms / <code>DINOU_STORAGE_TIMEOUT_MS</code>).
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-semibold text-primary align-top">DenoKVStorage</td>
                <td className="p-3 font-mono text-[11px] text-foreground align-top">new DenoKVStorage(kvInstance?: any, options?: DenoKVStorageOptions)</td>
                <td className="p-3 align-top leading-relaxed">
                  Stores atomic key-value records with automatic 16KB payload chunking, batched atomic writes for very large pages or slots (&gt;800 KiB, safely staying under Deno KV&apos;s per-transaction size cap), cross-isolate tombstones, and batched old-chunk cleanup. Auto-opens via <code>DENO_KV_URL</code>, <code>DENO_DEPLOYMENT_ID</code>, or <code>DENO_KV_PATH</code> (default <code>.dinou/kv.db</code>) when omitted.
                </td>
                <td className="p-3 align-top leading-relaxed">
                  Deno Deploy &amp; Deno Edge runtimes (auto-selected when <code>Deno.openKv</code> is available). Supports <code>hydrateFromDisk</code> and <code>timeoutMs</code> (default <code>5000</code> ms / <code>DINOU_STORAGE_TIMEOUT_MS</code>).
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-semibold text-primary align-top">MemoryStorage</td>
                <td className="p-3 font-mono text-[11px] text-foreground align-top">new MemoryStorage(options?: MemoryStorageOptions)</td>
                <td className="p-3 align-top leading-relaxed">
                  Maintains an in-memory JavaScript <code>Map</code> storing <code>&#123; content, metadata &#125;</code> tuples. Defaults to <code>hydrateFromDisk: false</code> for isolated unit tests; pass <code>&#123; hydrateFromDisk: true &#125;</code> to lazily hydrate pre-built <code>.dinou/dist2</code> files.
                </td>
                <td className="p-3 align-top leading-relaxed">
                  Unit testing, ephemeral CI/CD runners, preview sandboxes, and Netlify Functions v2 (auto-configured with <code>hydrateFromDisk: true</code>).
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Adapter Helpers Note */}
        <div className="p-4 rounded-lg bg-muted/40 border border-border text-xs space-y-1">
          <div className="font-semibold text-foreground flex items-center gap-1.5">
            <Code2 className="h-4 w-4 text-emerald-500" />
            <span>Global Storage Utilities &amp; Build-Time SSG Isolation</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Dinou exports <code>getStorageAdapter()</code> to access the active storage instance anywhere on the server, and <code>setStorageAdapter(adapter)</code> to dynamically swap the storage engine during initialization or test suites. During <code>dinou build</code>, static generation always writes build artifacts into <code>.dinou/dist2</code> via <code>FileSystemStorage</code> — your configured production adapter (such as <code>RedisStorage</code>) is bound exclusively at runtime.
          </p>
        </div>
      </div>

      {/* Sub-section 2: StorageAdapter Interface Contract */}
      <div id="storage-adapters-interface" className="scroll-mt-20 mt-6 pt-4 border-t border-border/60">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold text-foreground m-0 flex items-center gap-2">
            <Settings className="h-4 w-4 text-amber-500" />
            <span>StorageAdapter Contract &amp; Methods</span>
          </h3>
        </div>
        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
          Abstract class properties and methods defined on <code>StorageAdapter</code> (with <code>StorageItem = &#123; content: string; metadata?: Record&lt;string, any&gt; | null &#125;</code>).
        </p>

        <div className="not-prose overflow-x-auto rounded-lg border border-border mt-4">
          <table className="w-full text-xs text-left border-collapse min-w-[700px]">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground font-semibold">
              <tr>
                <th className="p-3">Member</th>
                <th className="p-3">Signature / Type</th>
                <th className="p-3">Required?</th>
                <th className="p-3">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card text-muted-foreground">
              <tr>
                <td className="p-3 font-mono font-semibold text-primary align-top">get(key)</td>
                <td className="p-3 font-mono text-[11px] text-foreground align-top">
                  (key: string) =&gt; Promise&lt;StorageItem | null&gt;
                </td>
                <td className="p-3 font-mono text-[11px] text-muted-foreground align-top">Yes</td>
                <td className="p-3 align-top leading-relaxed">
                  Retrieves the cached content string and companion metadata. Returns <code>null</code> on cache miss.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-semibold text-primary align-top">set(key, content, metadata?)</td>
                <td className="p-3 font-mono text-[11px] text-foreground align-top">
                  (key: string, content: string, metadata?: any) =&gt; Promise&lt;void&gt;
                </td>
                <td className="p-3 font-mono text-[11px] text-muted-foreground align-top">Yes</td>
                <td className="p-3 align-top leading-relaxed">
                  Persists the rendered HTML, RSC stream, or slot JSON alongside its companion metadata object.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-semibold text-primary align-top">has(key)</td>
                <td className="p-3 font-mono text-[11px] text-foreground align-top">
                  (key: string) =&gt; Promise&lt;boolean&gt;
                </td>
                <td className="p-3 font-mono text-[11px] text-muted-foreground align-top">Yes</td>
                <td className="p-3 align-top leading-relaxed">
                  Fast existence check to verify if a valid cache artifact exists without deserializing full content.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-semibold text-primary align-top">delete(key)</td>
                <td className="p-3 font-mono text-[11px] text-foreground align-top">
                  (key: string) =&gt; Promise&lt;void&gt;
                </td>
                <td className="p-3 font-mono text-[11px] text-muted-foreground align-top">Yes</td>
                <td className="p-3 align-top leading-relaxed">
                  Removes the targeted cached artifact and associated companion keys/metadata.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-semibold text-primary align-top">keys(prefix?)</td>
                <td className="p-3 font-mono text-[11px] text-foreground align-top">
                  (prefix?: string) =&gt; Promise&lt;string[]&gt; | string[]
                </td>
                <td className="p-3 font-mono text-[11px] text-amber-600 dark:text-amber-400 align-top">Recommended</td>
                <td className="p-3 align-top leading-relaxed">
                  Enumerates stored artifact keys. Required for <code>revalidateTag()</code> scanning and <code>&lt;DinouCacheSlot&gt;</code> tag/ID resolution across distributed and Edge storage adapters.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-semibold text-primary align-top">hydrateFromDisk</td>
                <td className="p-3 font-mono text-[11px] text-foreground align-top">
                  boolean (default: true)
                </td>
                <td className="p-3 font-mono text-[11px] text-muted-foreground align-top">Inherited</td>
                <td className="p-3 align-top leading-relaxed">
                  When <code>true</code> on non-filesystem adapters, cache misses lazily hydrate pre-rendered build-time artifacts from <code>.dinou/dist2</code> (respecting deletion tombstones and tag invalidation timestamps). Set to <code>false</code> (default on <code>MemoryStorage</code>) to disable disk fallback.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-semibold text-primary align-top">isDeleted / isKeyDeleted</td>
                <td className="p-3 font-mono text-[11px] text-foreground align-top">
                  (key: string) =&gt; boolean | Promise&lt;boolean&gt;
                </td>
                <td className="p-3 font-mono text-[11px] text-muted-foreground align-top">Inherited</td>
                <td className="p-3 align-top leading-relaxed">
                  Tracks deletion tombstones so invalidated artifacts are never resurrected from <code>.dinou/dist2</code> or Edge assets. Distributed adapters (like <code>RedisStorage</code>) override <code>isKeyDeleted(key)</code> to check shared cluster tombstones.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-semibold text-primary align-top">markTagInvalidated[Async] / getTagInvalidatedAt[Async]</td>
                <td className="p-3 font-mono text-[11px] text-foreground align-top">
                  (tag: string) =&gt; void | Promise&lt;void&gt; / number | Promise&lt;number&gt;
                </td>
                <td className="p-3 font-mono text-[11px] text-muted-foreground align-top">Inherited</td>
                <td className="p-3 align-top leading-relaxed">
                  Records and queries per-tag invalidation timestamps used during <code>revalidateTag()</code> and cold-pod disk hydration. Override the <code>*Async</code> variants in custom multi-node adapters to share tag invalidations across replicas.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Sub-section 3: Storage Configuration & Custom Adapters */}
      <div id="storage-adapters-custom" className="scroll-mt-20 mt-6 pt-4 border-t border-border/60">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold text-foreground m-0 flex items-center gap-2">
            <Code2 className="h-4 w-4 text-amber-500" />
            <span>Production Configuration &amp; Custom Implementation</span>
          </h3>
        </div>
        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
          Configure distributed caching with built-in adapters like <code>RedisStorage</code> or extend <code>StorageAdapter</code> to implement a custom engine.
        </p>

        <div className="not-prose my-4">
          <TabbedCodeBlock
            defaultTab="redis-storage"
            tabs={[
              {
                id: "redis-storage",
                label: "dinou.config.ts (Redis Cluster)",
                language: "typescript",
                code: `// dinou.config.ts
import { defineConfig } from "dinou/config";
import { RedisStorage } from "dinou/server";
import Redis from "ioredis";

// Connect to shared Redis cache (AWS ElastiCache, Upstash, or Redis cluster)
const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

export default defineConfig({
  // Share ISR pages and <DinouCacheSlot> fragments across all Docker / K8s replicas
  // Accepts either a prefix string or { prefix?, hydrateFromDisk?, timeoutMs? }
  storage: new RedisStorage(redis, {
    prefix: "dinou:cache:",
    hydrateFromDisk: true,
    timeoutMs: 5000, // Per-operation I/O timeout (0 to disable; also DINOU_STORAGE_TIMEOUT_MS)
  }),
});`,
              },
              {
                id: "custom-adapter",
                label: "sqlite-storage.ts (Custom Engine)",
                language: "typescript",
                code: `// src/lib/storage/sqlite-storage.ts
import { StorageAdapter } from "dinou/server";
import Database from "better-sqlite3";

export class SQLiteStorage extends StorageAdapter {
  private db: Database.Database;

  constructor(dbPath: string = ".dinou/cache.db") {
    super();
    this.db = new Database(dbPath);
    this.db.exec(\`
      CREATE TABLE IF NOT EXISTS dinou_cache (
        key TEXT PRIMARY KEY,
        content TEXT NOT NULL,
        metadata TEXT
      );
    \`);
  }

  async get(key: string) {
    const row = this.db
      .prepare("SELECT content, metadata FROM dinou_cache WHERE key = ?")
      .get(key) as { content: string; metadata: string | null } | undefined;

    if (!row) return null;

    return {
      content: row.content,
      metadata: row.metadata ? JSON.parse(row.metadata) : null,
    };
  }

  async set(key: string, content: string, metadata: any = null): Promise<void> {
    const metaStr = metadata ? JSON.stringify(metadata) : null;
    this.db
      .prepare(
        "INSERT INTO dinou_cache (key, content, metadata) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET content = excluded.content, metadata = excluded.metadata"
      )
      .run(key, content, metaStr);
  }

  async has(key: string): Promise<boolean> {
    const row = this.db
      .prepare("SELECT 1 FROM dinou_cache WHERE key = ?")
      .get(key);
    return Boolean(row);
  }

  async delete(key: string): Promise<void> {
    this.db.prepare("DELETE FROM dinou_cache WHERE key = ?").run(key);
  }

  async keys(prefix: string = ""): Promise<string[]> {
    const rows = this.db
      .prepare("SELECT key FROM dinou_cache WHERE key LIKE ?")
      .all(\`\${prefix}%\`) as { key: string }[];
    return rows.map((r) => r.key);
  }
}`,
              },
              {
                id: "config-wiring",
                label: "dinou.config.js (Custom Wiring)",
                language: "javascript",
                code: `// dinou.config.js
import { defineConfig } from "dinou/config";
import { SQLiteStorage } from "./src/lib/storage/sqlite-storage.js";

export default defineConfig({
  // Register custom storage engine declaratively
  storage: new SQLiteStorage(".dinou/production-cache.db"),
});`,
              },
              {
                id: "programmatic-setup",
                label: "server-bootstrap.ts (Programmatic)",
                language: "typescript",
                code: `// server-bootstrap.ts
import { setStorageAdapter, getStorageAdapter } from "dinou/server";
import { SQLiteStorage } from "./src/lib/storage/sqlite-storage";

// Dynamically override or configure storage during server boot
const customStorage = new SQLiteStorage(".dinou/production-cache.db");
setStorageAdapter(customStorage);

// Inspect active storage adapter
const activeStorage = getStorageAdapter();
console.log("Dinou active storage adapter:", activeStorage.constructor.name);`,
              },
            ]}
          />
        </div>

        <Alert className="not-prose mt-4">
          <Database className="h-4 w-4 text-amber-500" />
          <AlertTitle>Options, Fault-Tolerance Timeouts &amp; Graceful Outage Degradation</AlertTitle>
          <AlertDescription className="space-y-2 text-xs leading-relaxed">
            <p>
              The optional second parameter in <code>new RedisStorage(redis, prefixOrOptions)</code> accepts either a namespace string (e.g. <code>&quot;dinou:prod:&quot;</code>) or a <code>RedisStorageOptions</code> object (<code>&#123; prefix?: string; hydrateFromDisk?: boolean; timeoutMs?: number &#125;</code>). Both <code>CloudflareKVStorage</code> and <code>DenoKVStorage</code> also accept <code>&#123; hydrateFromDisk?: boolean; timeoutMs?: number &#125;</code>:
            </p>
            <ul className="list-disc pl-4 space-y-1">
              <li>
                <strong>Concrete Example:</strong> When Dinou caches the page <code>/catalog</code> with the default prefix (<code>&quot;dinou:cache:&quot;</code>), the Redis key is <code>dinou:cache:catalog/index.html</code> (alongside cluster tombstones under <code>__tombstone__:</code> and tag invalidation timestamps under <code>__tag_inv__:</code>).
              </li>
              <li>
                <strong>Avoid Collisions:</strong> If your Redis server is shared with user sessions, BullMQ queues, or staging environments, customizing <code>prefix</code> isolates Dinou&apos;s keys completely.
              </li>
              <li>
                <strong>Disk Hydration (<code>hydrateFromDisk</code>):</strong> Defaults to <code>true</code> so cold pods lazily hydrate pre-rendered build-time <code>.dinou/dist2</code> artifacts on first read while honoring cluster tombstones. Set <code>hydrateFromDisk: false</code> if you want strict Redis-only reads.
              </li>
              <li>
                <strong>Bounded I/O Timeouts &amp; Live-SSR Fallback (<code>timeoutMs</code>):</strong> All remote adapters enforce a bounded per-operation timeout (default <code>5000</code> ms, overridable via <code>DINOU_STORAGE_TIMEOUT_MS</code>, or <code>0</code> to disable) with request-scoped short-circuiting so a stalled socket never amplifies latency across multiple cache reads on the same request. If Redis or Edge KV experiences <code>ECONNREFUSED</code>, <code>503</code>, or a network stall, Dinou degrades cleanly to live <code>200 OK</code> SSR/RSC/Slot rendering without <code>500</code> errors, leaked SWR locks, or poisoned tombstones/tag indexes—and probes fresh automatically on the next request once storage recovers.
              </li>
            </ul>
          </AlertDescription>
        </Alert>
      </div>
    </>
  );
}
