import { TableOfContents } from "@/docs/components/table-of-contents";
import { DocsPager } from "@/docs/components/docs-pager";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/docs/components/ui/card";
import { Badge } from "@/docs/components/ui/badge";
import {
  Cpu,
  Zap,
  ShieldCheck,
  Layers,
  ArrowRight,
  Radio,
  FileCode,
  ArrowRightLeft,
  Sliders,
  Clock,
} from "lucide-react";
import { CodeBlock } from "@/docs/components/code-block";
import { TabbedCodeBlock } from "@/docs/components/tabbed-code-block";
import { Link } from "dinou";

const tocItems = [
  { id: "overview", title: "1. Configuration & Plugin System", level: 2 },
  { id: "config-file", title: "2. The dinou.config.ts File", level: 2 },
  { id: "config-bundling", title: "2.1 AOT Bundling, Dev Hot-Reload & Path Aliases", level: 3 },
  { id: "config-options", title: "3. Top-Level Configuration Options", level: 2 },
  { id: "ppr-option", title: "3.1 Global Partial Prerendering Default (ppr)", level: 3 },
  { id: "allow-isg-option", title: "3.2 Global ISG Default (allowISG)", level: 3 },
  { id: "html-etag-option", title: "3.3 Precomputed HTML ETag & 304 (htmlEtag)", level: 3 },
  { id: "react-compiler-option", title: "3.4 React Compiler (reactCompiler)", level: 3 },
  { id: "strict-mode-option", title: "3.5 React StrictMode (reactStrictMode)", level: 3 },
  { id: "asset-extensions-option", title: "3.6 Custom Static Asset Extensions (assetExtensions)", level: 3 },
  { id: "storage-option", title: "3.7 Storage Adapter (storage)", level: 3 },
  { id: "setup-files-option", title: "3.8 Universal Setup Files (setupFiles)", level: 3 },
  { id: "security-option", title: "3.9 Security & HTTP Hardening (security)", level: 3 },
  { id: "plugins-option", title: "3.10 Plugins Array (plugins)", level: 3 },
  { id: "plugin-architecture", title: "4. Dinou Plugin Architecture", level: 2 },
  { id: "configure-server", title: "5. Low-Level Node Hook: configureServer", level: 2 },
  { id: "configure-server-context", title: "5.1 Context Parameters: server, isDev, use", level: 3 },
  { id: "configure-server-pipeline", title: "5.2 The Node Middleware Pipeline (use)", level: 3 },
  { id: "configure-server-comparison", title: "5.3 configureServer vs. onRequest Decision Matrix", level: 3 },
  { id: "on-request-lifecycle", title: "6. Web Standards Hook: onRequest", level: 2 },
  { id: "context-reference", title: "6.1 The context Object (RequestContextStore)", level: 3 },
  { id: "pattern-intercept", title: "6.2 Pattern 1: Short-Circuit, Webhooks & SPA-Safe Redirects", level: 3 },
  { id: "pattern-context", title: "6.3 Pattern 2: Middleware, Response Headers & Context Mutation", level: 3 },
  { id: "context-server-functions", title: "6.4 Context Sharing with Server Functions", level: 3 },
  { id: "ssg-vs-runtime", title: "6.5 Build-Time SSG vs. Runtime Cached Pages", level: 3 },
  { id: "csp-nonce", title: "6.6 Deep Dive: Strict CSP & Per-Request Nonce", level: 3 },
  { id: "html-etag-deep-dive", title: "6.7 Deep Dive: HTTP Caching, HTML ETag & CDN Cache-Control", level: 3 },
  { id: "url-rewrites", title: "6.8 Deep Dive: Internal URL Rewrites (context.rewrite & getEffectiveHost)", level: 3 },
  { id: "execution-timeline", title: "7. Deep Dive: Execution Points (configureServer vs. onRequest)", level: 2 },
  { id: "universal-setup-files", title: "8. Compile-Time Setup Files (setupFiles)", level: 2 },
  { id: "setup-hierarchy", title: "8.1 Resolution & Precedence Hierarchy", level: 3 },
  { id: "setup-polyfills", title: "8.2 Environment Polyfills Recipe (DOMMatrix / Geometry)", level: 3 },
  { id: "real-world-examples", title: "9. Real-World Plugin Examples (Socket.IO, Stripe & Auth)", level: 2 },
  { id: "plugin-registration-order", title: "10. Registration & Execution Pipeline Order", level: 2 },
  { id: "fault-isolation", title: "11. Fault Isolation & Error Handling", level: 2 },
];

export default function Page() {
  return (
    <div className="flex-1 flex flex-col xl:flex-row w-full max-w-[100vw]">
      <title>Configuration &amp; Plugins | Dinou Docs</title>
      <meta
        name="description"
        content="Customize your Dinou application with dinou.config.ts, configureServer for native Node HTTP and WebSockets, setupFiles for compile-time polyfills, and Web Standards onRequest plugins."
      />
      <link rel="canonical" href="https://dinou.dev/docs/plugins" />

      <main className="flex-1 py-6 lg:py-8 w-full min-w-0">
        <div className="container max-w-4xl px-4 md:px-6 mx-auto">
          {/* Header */}
          <div className="mb-8 space-y-4">
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="font-mono text-xs text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-900"
              >
                Web Standards Pipeline
              </Badge>
              <Badge variant="outline" className="font-mono text-xs">
                Dinou Complete Guide
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Configuration &amp; Plugins
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Customize your Dinou application with <code>dinou.config.ts</code>, configure project-wide defaults for Partial Prerendering (<code>ppr</code>), Incremental Static Generation (<code>allowISG</code>), precomputed HTML <code>ETag</code> / <code>304</code> caching (<code>htmlEtag</code>), HTTP security hardening (<code>security</code>), the React Compiler, and custom static assets, attach low-level Node.js servers and WebSockets with <code>configureServer</code>, inject compile-time polyfills with <code>setupFiles</code>, and intercept or internally rewrite HTTP requests across every runtime using Web Standards plugins (<code>onRequest</code> &amp; <code>context.rewrite()</code>).
            </p>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none w-full break-words">
            {/* Overview */}
            <section id="overview" className="scroll-mt-20">
              <h2>1. Configuration &amp; Plugin System</h2>
              <p>
                In <strong>Dinou</strong>, the configuration and extensibility architecture is built around two complementary runtime hooks plus compile-time setup injection:
              </p>
              <ol>
                <li>
                  <strong>Universal Web Standards Layer (<code>onRequest</code>):</strong> Operates identically across <strong>all</strong> supported runtimes (Node.js, Bun, Deno, Cloudflare Workers, and Netlify Functions) using the standard Fetch API <code>Request</code> and <code>Response</code> interfaces.
                </li>
                <li>
                  <strong>Low-Level Node.js Server Hook (<code>configureServer</code>):</strong> Gives Node.js deployments (<code>dinou dev</code>, <code>dinou start</code>, and Node standalone binaries) direct, non-ejected access to the underlying <code>node:http</code> <code>Server</code>, allowing you to attach WebSocket servers (Socket.IO, <code>ws</code>) and Connect-compatible <code>(req, res, next)</code> middlewares.
                </li>
              </ol>

              <div className="grid gap-4 sm:grid-cols-3 not-prose my-6">
                <Card className="border-emerald-500/20 bg-emerald-50/50 dark:bg-emerald-950/10">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-sm">
                      <Zap className="h-4 w-4" />
                      <span>Web Standards First</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-xs text-muted-foreground">
                    Native <code>Request</code> &amp; <code>Response</code> APIs. AOT-bundled across Node, Bun, Deno, Cloudflare Workers, and Netlify.
                  </CardContent>
                </Card>

                <Card className="border-blue-500/20 bg-blue-50/50 dark:bg-blue-950/10">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-sm">
                      <Radio className="h-4 w-4" />
                      <span>Low-Level Node Hooks</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-xs text-muted-foreground">
                    <code>configureServer</code> grants direct access to Node&apos;s <code>http.Server</code> for WebSockets and <code>(req, res, next)</code> middlewares without ejecting.
                  </CardContent>
                </Card>

                <Card className="border-purple-500/20 bg-purple-50/50 dark:bg-purple-950/10">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-semibold text-sm">
                      <FileCode className="h-4 w-4" />
                      <span>Universal Setup Files</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-xs text-muted-foreground">
                    Compile-time <code>setupFiles</code> resolved with full <code>tsconfig.json</code> alias support and injected at Line 1 across all bundles.
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Config File */}
            <section id="config-file" className="mt-12 scroll-mt-20">
              <h2>2. The dinou.config.ts File</h2>
              <p>
                Dinou automatically discovers your configuration file in the project root using a deterministic precedence order: <code>dinou.config.ts</code> &rarr; <code>dinou.config.mjs</code> &rarr; <code>dinou.config.js</code> &rarr; <code>dinou.config.cjs</code>. Use the typed <code>defineConfig</code> helper exported from <code>&quot;dinou&quot;</code> (or <code>&quot;dinou/config&quot;</code>):
              </p>

              <CodeBlock
                language="typescript"
                containerClassName="w-full overflow-hidden rounded-lg"
              >
{`// dinou.config.ts
import { defineConfig } from "dinou";
// Optional: import storage adapters if running custom ISR persistence
// import { RedisStorage } from "dinou/server";

export default defineConfig({
  // Project-wide Partial Prerendering default across all segments (defaults to false)
  ppr: false,

  // Project-wide Incremental Static Generation default on dynamic segments (defaults to true)
  allowISG: true,

  // Precomputed weak ETag + 304 Not Modified on cached SSG/ISR HTML documents (defaults to true)
  htmlEtag: true,

  // Automatic React Compiler optimization in production builds (defaults to true)
  reactCompiler: true,

  // React StrictMode in development (defaults to true)
  reactStrictMode: true,

  // Extra static media/binary extensions fingerprinted into /assets/[name]-[hash].[ext]
  assetExtensions: ["glb", "hdr", "wasm"],

  // Pluggable ISR / cache slot storage adapter (defaults to FileSystemStorage in Node/Bun)
  // storage: new RedisStorage(redisClient),

  // Compile-time setup scripts injected at Line 1 across all target runtimes
  setupFiles: ["@/polyfills"],

  // HTTP security & Server Function hardening (reverse proxy, CSRF origins, payload limits)
  security: {
    trustProxy: false, // Set to true behind Nginx, Caddy, ALB, Traefik, or Cloudflare
    // allowedOrigins: ["https://app.example.com"],
    // maxServerFunctionBodyBytes: 1024 * 1024, // 1 MB JSON / 10 MB multipart by default
  },

  // Array of Dinou plugins
  plugins: [],
});`}
              </CodeBlock>

              <div id="config-bundling" className="mt-6 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Sliders className="h-5 w-5 text-blue-500" />
                  <span>2.1 AOT Bundling, Dev Hot-Reload &amp; Path Aliases</span>
                </h3>
                <p>
                  Dinou compiles <code>dinou.config.*</code> seamlessly across every bundler (<code>esbuild</code>, <code>rollup</code>, <code>webpack</code>) and target runtime:
                </p>
                <ul className="text-xs text-muted-foreground space-y-1.5 list-disc pl-5">
                  <li>
                    <strong>Native <code>tsconfig.json</code> &amp; <code>jsconfig.json</code> Path Aliases:</strong> Import plugin factories, shared constants, or polyfills using your configured aliases (for example, <code>import &#123; authPlugin &#125; from &quot;@/plugins/auth&quot;;</code>)—including recursive <code>&quot;extends&quot;</code> chains—without Node <code>ERR_MODULE_NOT_FOUND</code> errors. See <Link href="/docs/alias">Path Aliases</Link> for details.
                  </li>
                  <li>
                    <strong>Ahead-of-Time (AOT) Production Embedding:</strong> During <code>dinou build</code>, your configuration and plugins are statically bundled directly into the generated server artifacts (<code>.dinou/node/</code>, <code>.dinou/cloudflare/worker.js</code>, <code>.dinou/bun/server.js</code>, <code>.dinou/deno/main.js</code>, <code>.dinou/netlify/functions/ssr.mjs</code>, and <code>.dinou/dist1/server/</code>). Production containers (<code>npm ci --omit=dev</code>), Edge Workers, and single-file compiled binaries never require <code>esbuild</code> or raw <code>.ts</code> source files at runtime.
                  </li>
                  <li>
                    <strong>Live Development Hot-Reload:</strong> During <code>dinou dev</code>, editing <code>dinou.config.*</code> or root <code>dinou.setup.*</code> automatically reloads plugins, re-applies <code>configureServer</code> middlewares and listeners, refreshes <code>setupFiles</code>, regenerates route types, and triggers a clean browser reload without restarting the terminal process. If you save a temporary syntax error in <code>dinou.config.*</code> while editing, <code>dinou dev</code> logs the error clearly without crashing and recovers automatically on your next valid save.
                  </li>
                </ul>
              </div>
            </section>

            {/* Top-Level Config Options */}
            <section id="config-options" className="mt-12 scroll-mt-20">
              <h2>3. Top-Level Configuration Options</h2>
              <p>
                The <code>DinouConfig</code> interface provides ten top-level controls for rendering, HTTP caching, compilation, assets, storage, security, and plugins:
              </p>

              {/* PPR Option */}
              <div id="ppr-option" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">3.1 Global Partial Prerendering Default (<code>ppr</code>)</h3>
                <p>
                  Sets the project-wide default value for <strong>Partial Prerendering (PPR)</strong> across every route segment (<code>layout</code> and <code>page</code>). <strong>Defaults to <code>false</code>.</strong>
                </p>
                <ul>
                  <li>
                    <strong>When omitted (or <code>false</code>):</strong> Every layout and page defaults to standard rendering unless that specific segment explicitly opts in via <code>export const ppr = true</code> in its own <code>layout_functions.ts</code> or <code>page_functions.ts</code>.
                  </li>
                  <li>
                    <strong>When set to <code>true</code>:</strong> Every static-eligible layout and page defaults to PPR—pre-rendering an instant static HTML shell at build/ISR time while streaming dynamic React <code>&lt;Suspense&gt;</code> holes per request.
                  </li>
                </ul>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// dinou.config.ts
export default defineConfig({
  ppr: true,
});`}
                </CodeBlock>
                <p className="text-xs text-muted-foreground">
                  Because Dinou resolves <code>ppr</code> per segment without parent-to-child inheritance, any individual page or layout can override this global default in its own <code>page_functions.ts</code> or <code>layout_functions.ts</code>.
                </p>
              </div>

              {/* allowISG Option */}
              <div id="allow-isg-option" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">3.2 Global ISG Default (<code>allowISG</code>)</h3>
                <p>
                  Controls whether dynamic route segments (<code>[id]</code>, <code>[slug]</code>, <code>[...catchAll]</code>) not pre-rendered at build time by <code>getStaticPaths</code> are generated and cached on-demand at runtime. <strong>Defaults to <code>true</code>.</strong>
                </p>
                <ul>
                  <li>
                    <strong>When omitted (or <code>true</code>):</strong> On-demand Incremental Static Generation (ISG) is enabled by default across all dynamic layouts and pages unless a segment opts out with <code>export const allowISG = false</code>.
                  </li>
                  <li>
                    <strong>When set to <code>false</code>:</strong> Switches dynamic segments to <strong>strict SSG-only mode</strong> by default—returning <code>404 Not Found</code> for any parameter not pre-rendered at build time unless explicitly re-enabled on that segment.
                  </li>
                </ul>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// dinou.config.ts
export default defineConfig({
  allowISG: false,
});`}
                </CodeBlock>
              </div>

              {/* htmlEtag Option */}
              <div id="html-etag-option" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">3.3 Precomputed HTML <code>ETag</code> &amp; <code>304</code> (<code>htmlEtag</code>)</h3>
                <p>
                  Controls whether Dinou emits precomputed RFC 9110 weak <code>ETag</code> headers, defaults to <code>Cache-Control: no-cache</code>, and serves zero-byte <code>304 Not Modified</code> responses on matching <code>If-None-Match</code> requests for eligible cached <strong>SSG / ISR / ISG HTML documents</strong>. <strong>Defaults to <code>true</code></strong> with <strong>zero per-request hashing overhead</strong> (<code>ETag</code> is computed once at write time and persisted in <code>metadata.json</code>).
                </p>
                <ul>
                  <li>
                    <strong>When omitted (or <code>true</code>):</strong> Eligible cached HTML documents emit <code>Cache-Control: no-cache</code> (or preserve any custom <code>Cache-Control</code> set in <code>onRequest</code>) + a precomputed weak <code>ETag</code> (<code>W/&quot;...&quot;</code>), answering unchanged hard reloads (<code>F5</code>) and CDN origin checks with a 0-byte <code>304 Not Modified</code>. Dynamic SSR, PPR, dev mode, non-<code>200</code> statuses, <code>Set-Cookie</code> responses, per-request CSP <code>nonce</code> pages, and explicit <code>no-store</code> routes are automatically excluded.
                  </li>
                  <li>
                    <strong>When set to <code>false</code>:</strong> Disables HTML <code>ETag</code> / <code>304</code> globally and falls back to <code>Cache-Control: no-store, no-cache, must-revalidate</code> on cached HTML documents (unless overridden by a plugin).
                  </li>
                </ul>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// dinou.config.ts
export default defineConfig({
  // Enabled by default (true). Set to false to disable HTML ETag / 304 globally:
  htmlEtag: false,
});`}
                </CodeBlock>
                <p className="text-xs text-muted-foreground">
                  <strong>Scope note (HTML documents only):</strong> <code>htmlEtag: false</code> applies exclusively to cached SSG/ISR HTML documents. Static assets (<code>public/*</code>, content-hashed JS/CSS chunks, and <code>/assets/*</code>) always retain their dedicated <code>ETag</code> + <code>304 Not Modified</code> pipeline. See <a href="#html-etag-deep-dive" className="text-blue-500 hover:underline font-medium">Section 6.7 Deep Dive: HTTP Caching, HTML ETag &amp; CDN Cache-Control</a> for a full explanation and CDN recipes.
                </p>
              </div>

              {/* React Compiler Option */}
              <div id="react-compiler-option" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">3.4 React Compiler (<code>reactCompiler</code>)</h3>
                <p>
                  Enables or disables automatic memoization via <code>babel-plugin-react-compiler</code> during production client builds across Esbuild, Rollup, and Webpack. <strong>Defaults to <code>true</code>.</strong> Individual components or hooks can also opt out locally with the <code>&quot;use no memo&quot;</code> directive. See <Link href="/docs/compiler">React Compiler</Link>.
                </p>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// dinou.config.ts
export default defineConfig({
  // Enabled by default in production builds. Set to false to disable project-wide:
  reactCompiler: false,
});`}
                </CodeBlock>
              </div>

              {/* Strict Mode Option */}
              <div id="strict-mode-option" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">3.5 React StrictMode (<code>reactStrictMode</code>)</h3>
                <p>
                  Controls whether Dinou wraps your hydrated client tree in <code>&lt;React.StrictMode&gt;</code> during development. <strong>Defaults to <code>true</code>.</strong>
                </p>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// dinou.config.ts
export default defineConfig({
  reactStrictMode: false,
});`}
                </CodeBlock>
              </div>

              {/* Asset Extensions Option */}
              <div id="asset-extensions-option" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">3.6 Custom Static Asset Extensions (<code>assetExtensions</code>)</h3>
                <p>
                  Extends Dinou&apos;s 26 built-in media and font formats with custom binary or data extensions (with or without a leading dot, such as <code>[&quot;glb&quot;, &quot;gltf&quot;, &quot;hdr&quot;, &quot;wasm&quot;]</code>). Custom extensions are emitted to <code>/assets/[name]-[8hex].[ext]</code> across RSC, SSR, Client Components, and CSS <code>url(...)</code> in all three bundlers, and Dinou automatically generates ambient TypeScript module declarations in <code>.dinou/types/assets.d.ts</code> (referenced from <code>.dinou/types/routes.d.ts</code>). See <Link href="/docs/assets">Static Assets</Link>.
                </p>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// dinou.config.ts
export default defineConfig({
  assetExtensions: ["glb", "hdr", "wasm"],
});`}
                </CodeBlock>
              </div>

              {/* Storage Option */}
              <div id="storage-option" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">3.7 Storage Adapter (<code>storage</code>)</h3>
                <p>
                  Supplies a custom ISR, ISG, and 3D cache-slot persistence adapter (implementing <code>StorageAdapter</code> from <code>&quot;dinou/server&quot;</code>). When omitted, Dinou defaults to <code>FileSystemStorage</code> (Node.js &amp; Bun), <code>CloudflareKVStorage</code> / <code>MemoryStorage</code> (Cloudflare Workers), <code>DenoKVStorage</code> (Deno), or <code>MemoryStorage(&#123; hydrateFromDisk: true &#125;)</code> (Netlify Functions).
                </p>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// dinou.config.ts
import { defineConfig } from "dinou";
import { RedisStorage } from "dinou/server";
import Redis from "ioredis";

export default defineConfig({
  storage: new RedisStorage(new Redis(process.env.REDIS_URL!)),
});`}
              </CodeBlock>
              </div>

              {/* Setup Files Option */}
              <div id="setup-files-option" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">3.8 Universal Setup Files (<code>setupFiles</code>)</h3>
                <p>
                  An array of module specifiers (supporting relative paths, extensionless paths, <code>tsconfig.json</code> aliases like <code>&quot;@/polyfills&quot;</code>, and npm package subpaths) injected at <strong>Line 1</strong> across every server compilation pass before any application code evaluates.
                </p>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// dinou.config.ts
export default defineConfig({
  setupFiles: ["@/polyfills"],
});`}
                </CodeBlock>
              </div>

              {/* Security Option */}
              <div id="security-option" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-emerald-500" />
                  <span>3.9 Security &amp; HTTP Hardening (<code>security</code>)</span>
                </h3>
                <p>
                  Configures Dinou&apos;s built-in HTTP security guardrails for <Link href="/docs/server-functions">Server Functions</Link> (<code>POST /____server_function____</code>), reverse-proxy host resolution, and streaming payload limits via the <code>DinouSecurityConfig</code> object. Every setting uses safe production defaults out of the box so your app is protected even with zero configuration.
                </p>

                <div className="not-prose overflow-x-auto rounded-lg border border-border my-4">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead className="bg-muted text-muted-foreground font-semibold">
                      <tr>
                        <th className="p-3">Property</th>
                        <th className="p-3">Type</th>
                        <th className="p-3">Default</th>
                        <th className="p-3">Purpose &amp; Environment Override</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-card text-muted-foreground">
                      <tr>
                        <td className="p-3 font-mono font-semibold text-foreground align-top">trustProxy</td>
                        <td className="p-3 font-mono text-[11px] align-top">boolean</td>
                        <td className="p-3 font-mono text-[11px] align-top">false</td>
                        <td className="p-3 align-top leading-relaxed">
                          Controls whether Dinou honors incoming <code>X-Forwarded-Host</code> headers during Server Function CSRF <code>Origin</code> validation, <code>getEffectiveHost()</code> resolution, and automatic <code>Vary</code> headers on rewritten responses. Keep <code>false</code> when exposed directly to the internet (so attackers cannot spoof <code>X-Forwarded-Host</code>); enable it when running behind a trusted reverse proxy (Nginx, Caddy, Traefik, AWS ALB, Railway, Cloudflare) that overwrites the header. Also configurable via <code>DINOU_TRUST_PROXY=true</code>.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-semibold text-foreground align-top">allowedOrigins</td>
                        <td className="p-3 font-mono text-[11px] align-top">string[]</td>
                        <td className="p-3 font-mono text-[11px] align-top">[]</td>
                        <td className="p-3 align-top leading-relaxed">
                          Additional trusted origins or hostnames (e.g. <code>[&quot;https://app.example.com&quot;, &quot;admin.example.com&quot;]</code>) explicitly allowed to invoke Server Functions in production alongside the request&apos;s own <code>Host</code>. Matched case-insensitively against exact parsed <code>Origin</code> / host values—never via prefix matching.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-semibold text-foreground align-top">maxServerFunctionBodyBytes</td>
                        <td className="p-3 font-mono text-[11px] align-top">number</td>
                        <td className="p-3 font-mono text-[11px] align-top">1 MB JSON / 10 MB multipart</td>
                        <td className="p-3 align-top leading-relaxed">
                          Streaming byte cap enforced on incoming Server Function request bodies (arguments and <code>FormData</code> uploads) before buffering completes. Oversized requests abort early and return <code>413 Payload Too Large</code>, protecting container memory against DoS payloads. Does not limit outgoing responses. Also configurable via <code>DINOU_MAX_SERVER_FUNCTION_BODY_BYTES</code>.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-semibold text-foreground align-top">exposeRewrittenPathHeader</td>
                        <td className="p-3 font-mono text-[11px] align-top">boolean</td>
                        <td className="p-3 font-mono text-[11px] align-top">true</td>
                        <td className="p-3 align-top leading-relaxed">
                          Controls whether responses rewritten via <code>context.rewrite()</code> emit <code>X-Dinou-Rewritten-Path</code> and <code>window.__DINOU_REWRITTEN_TARGET_PATH__</code> (used for targeted client-router cache eviction). Set to <code>false</code> if internal rewritten folder names (such as A/B experiment buckets) should never be exposed to browsers; Dinou still evicts rewritten entries conservatively on revalidation.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// dinou.config.ts
import { defineConfig } from "dinou";

export default defineConfig({
  security: {
    // Enable when deployed behind Nginx, Caddy, ALB, Traefik, or Cloudflare
    trustProxy: true,

    // Optional: permit additional trusted subdomains/origins to call Server Functions
    allowedOrigins: ["https://app.example.com", "https://admin.example.com"],

    // Optional: raise upload ceiling to 25 MB for large multipart file forms
    maxServerFunctionBodyBytes: 25 * 1024 * 1024,
  },
});`}
                </CodeBlock>
                <p className="text-xs text-muted-foreground">
                  In addition to these configurable controls, Dinou automatically blocks cross-site <code>Sec-Fetch-Site: cross-site</code> Server Function calls in production, sanitizes all redirect destinations against open redirects, redacts uncaught Server Function errors in production (unless explicitly marked with <code>err.expose = true</code> or <code>err.digest</code>), and blocks double-encoded path traversal and symlink escapes. See <Link href="/docs/server-functions">Server Functions</Link> and <Link href="/docs/env-vars">Environment Variables</Link>.
                </p>
              </div>

              {/* Plugins Option */}
              <div id="plugins-option" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">3.10 Plugins Array (<code>plugins</code>)</h3>
                <p>
                  An ordered array of <code>DinouPlugin</code> objects executed sequentially during server bootstrap (<code>configureServer</code>) and on every runtime HTTP request (<code>onRequest</code>).
                </p>
              </div>
            </section>

            {/* Plugin Architecture */}
            <section id="plugin-architecture" className="mt-12 scroll-mt-20">
              <h2>4. Dinou Plugin Architecture</h2>
              <p>
                A Dinou plugin is a plain object (or factory returning an object) conforming to the <code>DinouPlugin</code> interface:
              </p>
              <CodeBlock
                language="typescript"
                containerClassName="w-full overflow-hidden rounded-lg"
              >
{`export interface DinouPlugin {
  /** Descriptive identifier used in logging and fault attribution */
  name?: string;

  /** Compile-time setup scripts (relative, extensionless, @/* alias, or package subpath) */
  setupFiles?: string[];

  /**
   * Low-level Node.js HTTP server configuration hook.
   * Runs in Node.js environments (dinou dev, dinou start, and Node standalone binaries)
   * before server.listen().
   */
  configureServer?(context: ServerHookContext): void | Promise<void>;

  /**
   * Universal Web Standards request interceptor.
   * Runs at runtime across Node.js, Bun, Deno, Cloudflare Workers, and Netlify Functions
   * on every incoming HTTP request (skipped during build-time SSG).
   */
  onRequest?(
    request: Request,
    context: RequestContextStore
  ): Promise<Response | void> | Response | void;
}`}
              </CodeBlock>
            </section>

            {/* configureServer */}
            <section id="configure-server" className="mt-12 scroll-mt-20">
              <h2>5. Low-Level Node Hook: <code>configureServer</code></h2>
              <p>
                Applications requiring direct access to Node.js HTTP primitives—attaching WebSocket servers, reusing existing Connect/Express-style <code>(req, res, next)</code> middlewares like <code>cors</code> or <code>helmet</code>, or serving sub-millisecond <code>/healthz</code> probes—can use <code>configureServer</code> without ejecting Dinou.
              </p>
              <p>
                <code>configureServer</code> runs in <strong>Node.js</strong> environments (<code>dinou dev</code>, <code>dinou start</code>, and <code>build:node:compile</code> standalone binaries) where an underlying <code>node:http</code> <code>Server</code> exists. Non-Node runtimes that use native fetch servers (<code>Bun.serve</code>, <code>Deno.serve</code>, Cloudflare Workers, Netlify Functions) ignore <code>configureServer</code> and execute <code>onRequest</code> directly.
              </p>

              <div id="configure-server-context" className="mt-8 space-y-4 scroll-mt-20">
                <h3 className="text-lg font-bold">5.1 Context Parameters: <code>&#123; server, isDev, use &#125;</code></h3>
                <p>
                  The hook receives a <code>ServerHookContext</code> object:
                </p>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`export interface ServerHookContext {
  /** The native Node.js http.Server instance */
  server: import("node:http").Server;

  /** Whether the server is running in development mode (dinou dev) */
  isDev: boolean;

  /** Registers a low-level Node.js HTTP middleware (req, res, next) before Dinou route handlers */
  use(middleware: NodeMiddleware): void;
}`}
                </CodeBlock>

                <div className="grid gap-4 sm:grid-cols-3 not-prose my-4">
                  <div className="p-3.5 rounded-lg border bg-card text-xs space-y-1">
                    <p className="font-mono font-semibold text-foreground">server</p>
                    <p className="text-muted-foreground leading-relaxed">
                      Bind WebSocket engines (<code>new Server(server)</code>), listen to <code>upgrade</code> events, or configure socket timeouts.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-lg border bg-card text-xs space-y-1">
                    <p className="font-mono font-semibold text-foreground">isDev</p>
                    <p className="text-muted-foreground leading-relaxed">
                      Toggle dev-only logging, configure permissive local CORS, or attach development inspection endpoints.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-lg border bg-card text-xs space-y-1">
                    <p className="font-mono font-semibold text-foreground">use(fn)</p>
                    <p className="text-muted-foreground leading-relaxed">
                      Register sync, <code>async</code> Promise, or callback-async <code>(req, res, next)</code> middlewares ahead of Dinou.
                    </p>
                  </div>
                </div>
              </div>

              <div id="configure-server-pipeline" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">5.2 The Node Middleware Pipeline (<code>use</code>)</h3>
                <p>
                  Middlewares registered via <code>use</code> follow the standard Node/Connect signature <code>(req, res, next)</code>:
                </p>
                <div className="not-prose my-3 p-3 rounded-lg border border-border bg-muted/40 text-xs text-muted-foreground leading-relaxed">
                  <strong>Architectural Note:</strong> Dinou runs directly on Node&apos;s native <code>http.createServer()</code> with zero Express dependency. Its middleware runner natively awaits Promise-returning middlewares, callback-async middlewares (such as <code>cors</code> with an async origin callback), and <code>next(err)</code> error propagation.
                </div>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`export type NodeMiddleware = (
  req: import("node:http").IncomingMessage,
  res: import("node:http").ServerResponse,
  next: (err?: any) => void
) => void | Promise<void>;`}
                </CodeBlock>
                <p>
                  For each incoming Node HTTP request, registered middlewares can:
                </p>
                <ul>
                  <li>
                    <strong>Call <code>next()</code> (sync or async):</strong> Hand off control to the next middleware in line and ultimately to Dinou&apos;s static asset server, <code>onRequest</code> plugins, and React SSR engine. Any response headers and <code>Set-Cookie</code> headers already staged on <code>res</code> by an Express/Connect middleware (such as session or CSRF cookie middleware) are automatically preserved and merged with Dinou&apos;s own outgoing cookies rather than overwritten. Compression middlewares (such as Express <code>compression()</code> or <code>zlib</code> <code>gzip</code>/<code>brotli</code>) also stream cleanly: Dinou preserves <code>Content-Encoding</code> and <code>Vary: Accept-Encoding</code>, omits conflicting uncompressed <code>Content-Length</code>, and flushes every chunk via <code>res.flush()</code> so <code>&lt;Suspense&gt;</code> and Pure PPR static shells stream immediately without buffering.
                  </li>
                  <li>
                    <strong>Call <code>next(err)</code>:</strong> Abort the middleware chain and propagate a <code>500 Internal Server Error</code> response.
                  </li>
                  <li>
                    <strong>Send a Response via <code>res.end()</code>:</strong> Serve Kubernetes probes (<code>/healthz</code>) or metrics (<code>/metrics</code>) directly; Dinou detects <code>res.headersSent</code> / <code>res.writableEnded</code> and halts immediately.
                  </li>
                  <li>
                    <strong>Defer to an External Server Listener:</strong> When another <code>server.on(&quot;request&quot;)</code> listener (such as Socket.IO on <code>/socket.io/*</code>) handles and ends <code>res</code>, returning without calling <code>next()</code> cleanly bypasses Dinou&apos;s router without triggering a 404.
                  </li>
                </ul>
              </div>

              <div id="configure-server-comparison" className="mt-8 space-y-4 scroll-mt-20">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <ArrowRightLeft className="h-5 w-5 text-emerald-500" />
                  <span>5.3 configureServer vs. onRequest Decision Matrix</span>
                </h3>
                <p className="text-xs text-muted-foreground">
                  Choose the right hook based on portability and protocol requirements:
                </p>

                <div className="not-prose overflow-x-auto rounded-lg border border-border">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-muted text-muted-foreground font-semibold">
                      <tr>
                        <th className="p-3">Feature</th>
                        <th className="p-3">configureServer(&#123; server, isDev, use &#125;)</th>
                        <th className="p-3">onRequest(request, context)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-card text-muted-foreground">
                      <tr>
                        <td className="p-3 font-semibold text-foreground">Target Runtime</td>
                        <td className="p-3 font-mono text-blue-600 dark:text-blue-400">Node.js (<code>dinou dev</code> / <code>dinou start</code>)</td>
                        <td className="p-3 font-mono text-emerald-600 dark:text-emerald-400">Universal (Node, Bun, Deno, Cloudflare, Netlify)</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-foreground">API Standard</td>
                        <td className="p-3">Node Streams (<code>IncomingMessage</code>, <code>ServerResponse</code>)</td>
                        <td className="p-3">Web Standards Fetch API (<code>Request</code>, <code>Response</code>)</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-foreground">Execution Point</td>
                        <td className="p-3">At Node HTTP entry, before static files &amp; Dinou router</td>
                        <td className="p-3">Inside Dinou handler, before dynamic &amp; cached SSG routes</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-foreground">WebSockets &amp; TCP</td>
                        <td className="p-3 font-semibold text-emerald-600 dark:text-emerald-400">Yes (Socket.IO, <code>ws</code>, <code>upgrade</code> events)</td>
                        <td className="p-3">No (HTTP request/response lifecycle)</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-foreground">Server Context</td>
                        <td className="p-3">Operates prior to <code>RequestContextStore</code> creation</td>
                        <td className="p-3 font-semibold text-emerald-600 dark:text-emerald-400">Enriches <code>context</code> for <code>getContext()</code> in RSC &amp; Actions</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-foreground">Best Used For</td>
                        <td className="p-3">WebSockets, Connect middlewares (<code>cors</code>, <code>helmet</code>), <code>/healthz</code></td>
                        <td className="p-3">Auth guards, internal URL rewrites (multi-tenant, A/B, i18n), webhooks, redirects, security headers, <code>context.user</code></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* onRequest Lifecycle */}
            <section id="on-request-lifecycle" className="mt-12 scroll-mt-20">
              <h2>6. Web Standards Hook: <code>onRequest</code></h2>
              <p>
                The <code>onRequest</code> hook receives the standard WHATWG <code>Request</code> object and Dinou&apos;s mutable <code>OnRequestContext</code> (an extension of <code>RequestContextStore</code> where <code>context.rewrite()</code> is guaranteed to be defined), running inside <code>AsyncLocalStorage</code> so <code>getContext()</code> is also available inside any helper function called by your plugin.
              </p>

              {/* The context Object */}
              <div id="context-reference" className="mt-8 space-y-4 scroll-mt-20">
                <h3 className="text-lg font-bold">6.1 The context Object (OnRequestContext &amp; RequestContextStore)</h3>
                <p>
                  The <code>context</code> parameter exposes normalized request metadata, outgoing response helpers, internal URL rewriting (<code>context.rewrite</code>), unified environment variables/bindings, and custom request-scoped state (the same store returned by <Link href="/docs/request-context" className="text-blue-500 hover:underline font-medium"><code>getContext()</code></Link> in Server Components, loaders, and Server Functions):
                </p>

                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`export interface RequestContextStore {
  /** Parsed incoming request metadata */
  req: {
    path: string;                    // Effective logical route pathname (updated immediately after context.rewrite())
    publicPath: string;              // Original browser-facing pathname before any rewrite (matches window.location.pathname)
    rawPath?: string;                // Raw HTTP wire pathname (e.g. "/____rsc_page____/dashboard")
    rewritten: boolean;              // True if one or more onRequest plugins rewrote this request
    isRscRequest?: boolean;          // True when serving an internal client-router RSC payload
    isInternalEndpoint?: boolean;    // True on internal wire endpoints (/____rsc_*, /____server_function____)
    method: string;                  // HTTP method ("GET", "POST", etc.)
    cookies: Record<string, string>; // Parsed cookie key-value pairs
    headers: IncomingHttpHeaders;    // Lowercased incoming HTTP headers
    query: Query;                    // Parsed URL search parameters (string | string[] | undefined)
    env: DinouEnv;                   // Unified env secrets + Edge bindings (KV, D1, R2)
    ctx?: any;                       // Platform execution context
  };

  /** Outgoing response mutation helpers */
  res: {
    cookie(name: string, value: string, options?: CookieOptions): void;
    clearCookie(name: string, options?: CookieOptions): void;
    setHeader(name: string, value: string | ReadonlyArray<string>): void;
    status(code: number): void;
    redirect(url: string): void;
    redirect(status: number, url: string): void;
  };

  /** Unified server environment (process.env / Deno.env + Cloudflare KV, D1, R2 bindings) */
  env: DinouEnv;

  /** Platform runtime context (e.g. ctx.waitUntil for background tasks) */
  ctx?: { waitUntil(promise: Promise<any>): void };

  /** Per-request CSP nonce (explicitly set or auto-extracted from Content-Security-Policy / x-nonce) */
  cspNonce?: string;

  /** Internally rewrite to another Dinou route (only valid inside plugin.onRequest; guaranteed on OnRequestContext) */
  rewrite?(target: string, options?: RewriteOptions): DinouRewriteResult;

  /** Custom state attached by plugins (context.user, context.tenant, etc.) */
  [key: string]: any;
}`}
                </CodeBlock>

                <div className="not-prose overflow-x-auto rounded-lg border border-border mt-4">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-muted text-muted-foreground font-semibold">
                      <tr>
                        <th className="p-3">Property</th>
                        <th className="p-3">Type</th>
                        <th className="p-3">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-card text-muted-foreground">
                      <tr>
                        <td className="p-3 font-mono font-semibold text-foreground">context.req.path</td>
                        <td className="p-3 font-mono text-[11px]">string</td>
                        <td className="p-3">
                          Effective normalized logical route pathname (e.g. <code>&quot;/dashboard&quot;</code>, or the rewritten target after <code>context.rewrite()</code>). Automatically strips internal <code>/____rsc_page____</code> and <code>/____rsc_layout____</code> prefixes during <code>&lt;Link&gt;</code> SPA navigations—<strong>always use <code>context.req.path</code> for route guards and rewrites</strong>.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-semibold text-foreground">context.req.publicPath / req.rewritten</td>
                        <td className="p-3 font-mono text-[11px]">string / boolean</td>
                        <td className="p-3">
                          <code>publicPath</code> preserves the original browser-facing logical pathname before any rewrite (equal to <code>req.path</code> when not rewritten), while <code>rewritten</code> is <code>true</code> once <code>context.rewrite()</code> has been applied.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-semibold text-foreground">context.req.rawPath / isRscRequest / isInternalEndpoint</td>
                        <td className="p-3 font-mono text-[11px]">string / boolean</td>
                        <td className="p-3">
                          Unmodified HTTP wire pathname before RSC normalization, paired with flags identifying internal RSC fetches (<code>/____rsc_*</code>) and framework wire endpoints (<code>/____server_function____</code>, <code>/____rsc_slot____/*</code>).
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-semibold text-foreground">context.rewrite(target, options?)</td>
                        <td className="p-3 font-mono text-[11px]">DinouRewriteResult</td>
                        <td className="p-3">
                          Internally rewrites the request to another Dinou route without changing the browser URL (guaranteed non-optional on <code>OnRequestContext</code> inside <code>onRequest</code>; throws if called outside <code>onRequest</code>). Call without <code>return</code> to chain downstream plugins, or <code>return context.rewrite(...)</code> to stop subsequent plugins immediately. See <a href="#url-rewrites" className="text-blue-500 hover:underline">6.8 Internal URL Rewrites</a>.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-semibold text-foreground">context.res</td>
                        <td className="p-3 font-mono text-[11px]">ResponseProxy</td>
                        <td className="p-3">
                          Response mutation helpers (<code>cookie()</code>, <code>clearCookie()</code>, <code>setHeader()</code>, <code>status()</code>, <code>redirect()</code>). Preserved across dynamic SSR, cached SSG/ISR/PPR pages, and merged onto returned <code>Response</code> objects.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-semibold text-foreground">context.env</td>
                        <td className="p-3 font-mono text-[11px]">DinouEnv</td>
                        <td className="p-3">
                          Unified server secrets and live Edge bindings (Cloudflare KV, D1, R2). See <Link href="/docs/env-vars">Environment Variables</Link>.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-semibold text-foreground">context.ctx</td>
                        <td className="p-3 font-mono text-[11px]">ExecutionContext</td>
                        <td className="p-3">
                          Platform execution context providing <code>ctx.waitUntil(promise)</code> for non-blocking background work.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-semibold text-foreground">context.cspNonce</td>
                        <td className="p-3 font-mono text-[11px]">string | undefined</td>
                        <td className="p-3">
                          Per-request cryptographic CSP nonce. Automatically resolved from <code>context.cspNonce</code>, a <code>&apos;nonce-...&apos;</code> directive in <code>Content-Security-Policy</code>, or an incoming <code>x-nonce</code> header; stamped onto every HTML <code>&lt;script&gt;</code> tag on delivery and readable via <code>getContext().cspNonce</code>. See <a href="#csp-nonce" className="text-blue-500 hover:underline">6.6 Strict CSP &amp; Nonce</a>.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-semibold text-foreground">context[key]</td>
                        <td className="p-3 font-mono text-[11px]">any</td>
                        <td className="p-3">
                          Custom properties attached to <code>context</code> (e.g. <code>context.user</code>) propagate automatically via <code>AsyncLocalStorage</code> to Server Components, <code>page_functions.ts</code>, and Server Functions via <code>getContext()</code>.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Pattern 1 */}
              <div id="pattern-intercept" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">6.2 Pattern 1: Short-Circuit, Webhooks &amp; SPA-Safe Redirects</h3>
                <p>
                  If <code>onRequest</code> returns a Web <code>Response</code> (or calls <code>context.res.redirect(...)</code>), Dinou <strong>immediately terminates the pipeline</strong> and skips downstream plugins and React rendering:
                </p>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`import type { DinouPlugin } from "dinou";

export const apiAndGuardPlugin: DinouPlugin = {
  name: "api-and-guard",
  onRequest(request, context) {
    // 1. Custom JSON API / webhook endpoint
    if (context.req.path === "/api/ping") {
      return Response.json({ status: "pong", timestamp: Date.now() });
    }

    // 2. SPA-safe route guard: context.req.path matches both hard loads AND <Link> navigations!
    if (context.req.path.startsWith("/dashboard") && !context.req.cookies.session) {
      return Response.redirect(new URL("/login", request.url), 302);
    }
  },
};`}
                </CodeBlock>
                <p className="text-xs text-muted-foreground">
                  <strong>Automatic RSC Redirect Translation:</strong> When an unauthenticated user clicks <code>&lt;Link href=&quot;/dashboard&quot;&gt;</code>, the browser fetches <code>/____rsc_page____/dashboard</code>. Dinou normalizes <code>context.req.path</code> to <code>&quot;/dashboard&quot;</code> and automatically converts any <code>3xx</code> <code>Response.redirect(...)</code> (or <code>context.res.redirect(...)</code>) into an <code>x-rsc-redirect</code> instruction (preserving any <code>Set-Cookie</code> headers) so the client router navigates cleanly without feeding HTML into the React Flight parser.
                </p>
                <p className="text-xs text-muted-foreground">
                  <strong>Streaming &amp; SSE Disconnect Cleanup (<code>request.signal</code>):</strong> You can also return streaming responses such as Server-Sent Events (<code>Content-Type: text/event-stream</code>) directly from <code>onRequest</code>. Across every runtime—including Node.js—Dinou propagates premature client disconnects to both <code>request.signal</code> (firing <code>&quot;abort&quot;</code>) and <code>ReadableStream.cancel()</code> so background timers and upstream subscriptions clean up immediately without leaking memory.
                </p>
              </div>

              {/* Pattern 2 */}
              <div id="pattern-context" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">6.3 Pattern 2: Middleware, Response Headers &amp; Context Mutation</h3>
                <p>
                  If <code>onRequest</code> returns <code>void</code> (<code>undefined</code>), Dinou continues to route resolution. Any headers, cookies, status codes, or custom context properties set during <code>onRequest</code> are preserved on the outgoing response (including explicit <code>Cache-Control</code> and custom HTTP status codes):
                </p>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`import type { DinouPlugin } from "dinou";

export const securityAndSessionPlugin: DinouPlugin = {
  name: "security-and-session",
  async onRequest(_request, context) {
    // Applied to every dynamic, SSG, ISR, PPR, and webhook response
    context.res.setHeader("X-Frame-Options", "DENY");
    context.res.setHeader("X-Content-Type-Options", "nosniff");

    const sessionId = context.req.cookies["session_id"];
    if (sessionId) {
      context.user = await validateSession(sessionId);
    }
  },
};`}
                </CodeBlock>
              </div>

              {/* Context in Server Functions */}
              <div id="context-server-functions" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-emerald-500" />
                  <span>6.4 Context Sharing with Server Functions</span>
                </h3>
                <p>
                  When a client invokes a <code>&quot;use server&quot;</code> Server Function (<code>POST /____server_function____</code>), Dinou:
                </p>
                <ol className="list-decimal pl-5 text-xs text-muted-foreground space-y-1.5">
                  <li>Runs all registered plugin <code>onRequest</code> hooks first (short-circuiting immediately if a plugin returns a <code>401</code>/<code>403</code> <code>Response</code> or calls <code>context.res.redirect()</code>).</li>
                  <li>Instantiates the Server Function context and copies all custom properties attached to <code>context</code> during <code>onRequest</code>.</li>
                </ol>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// src/actions/update-profile.ts
"use server";

import { getContext } from "dinou";

export async function updateProfile(formData: FormData) {
  const { user } = getContext();

  if (!user) {
    throw new Error("Unauthorized");
  }

  await db.user.update({
    where: { id: user.id },
    data: { name: String(formData.get("name") ?? "") },
  });
}`}
                </CodeBlock>
              </div>

              {/* SSG vs Runtime */}
              <div id="ssg-vs-runtime" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">6.5 Build-Time SSG vs. Runtime Cached Pages</h3>
                <p>
                  Dinou maintains a clean boundary between build-time static generation and live runtime traffic:
                </p>
                <ul>
                  <li>
                    <strong>During Build-Time SSG (<code>dinou build</code>):</strong> <code>onRequest</code> is <strong>not executed</strong> when pre-rendering static HTML and RSC payloads into <code>.dinou/dist2/</code>, ensuring authentication redirects, rate limiters, and request loggers never block or pollute static builds.
                  </li>
                  <li>
                    <strong>At Runtime (<code>dinou start</code> / Edge / Serverless):</strong> <code>onRequest</code> <strong>always executes on every incoming HTTP request before serving both dynamic pages and pre-rendered/cached SSG, ISR, and PPR pages</strong>. A statically pre-rendered page can still be protected by a runtime cookie/JWT guard or enriched with custom security headers in <code>onRequest</code>. (In pure serverless static exports generated via <code>dinou export-static</code>, no Dinou runtime server exists, so host-level rules handle routing.)
                  </li>
                </ul>
              </div>

              {/* Deep Dive: Strict CSP & Per-Request Nonce */}
              <div id="csp-nonce" className="mt-10 scroll-mt-20">
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-50/25 dark:bg-emerald-950/20 p-6 not-prose space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground m-0">
                        6.6 Deep Dive: Strict CSP &amp; Per-Request <code>nonce</code>
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Strong XSS protection without <code>&apos;unsafe-inline&apos;</code>—even on cached SSG, ISR, and PPR pages.
                      </p>
                    </div>
                  </div>

                  {/* Why it matters + How Dinou solves it */}
                  <div className="space-y-2.5 text-xs text-muted-foreground leading-relaxed">
                    <p>
                      <strong className="text-foreground">What problem does a CSP nonce solve?</strong> A strict <strong>Content Security Policy (CSP)</strong> protects users against XSS attacks by telling the browser to execute <em>only</em> <code>&lt;script&gt;</code> tags that carry a fresh, single-use random token (a <code>nonce</code>) matching the response&apos;s <code>Content-Security-Policy</code> header. That way, even if an attacker injects a rogue <code>&lt;script&gt;</code> tag into the page, the browser refuses to run it.
                    </p>
                    <p>
                      <strong className="text-foreground">Why static caching normally breaks it—and how Dinou solves it:</strong> Because every HTTP request needs a <em>different</em> random nonce, you cannot bake a single nonce into a shared static HTML file. Dinou solves this natively across <strong>all runtimes</strong> (Node.js, Cloudflare Workers, Deno, Bun, and Netlify): pre-rendered SSG, ISR, and PPR shells in <code>.dinou/dist2</code>, Redis, or Edge KV remain <strong>100% nonce-free and shareable</strong>, while Dinou&apos;s zero-buffering streaming HTML rewriter stamps <code>nonce=&quot;...&quot;</code> onto every opening <code>&lt;script&gt;</code> tag (React bootstrap modules, import maps, inline RSC payloads, PPR resume &amp; dynamic hole scripts) <strong>strictly at HTTP delivery time</strong>—skipping HTML comments, script bodies, and tags that already carry a <code>nonce</code>, with zero overhead on requests that do not use CSP nonces.
                    </p>
                  </div>

                  {/* Setting the Nonce: 3 Ways (Priority Order) */}
                  <div className="space-y-2.5">
                    <h4 className="text-sm font-semibold text-foreground m-0">
                      1. How to Set the Nonce (3 Supported Ways, in Priority Order)
                    </h4>
                    <div className="overflow-x-auto rounded-lg border border-border bg-card">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-muted text-muted-foreground font-semibold">
                          <tr>
                            <th className="p-3 w-16">Priority</th>
                            <th className="p-3 w-52">Method</th>
                            <th className="p-3">How It Works &amp; When to Use It</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border text-muted-foreground">
                          <tr>
                            <td className="p-3 font-mono font-semibold text-foreground align-top">1st</td>
                            <td className="p-3 font-mono font-semibold text-blue-600 dark:text-blue-400 align-top">
                              context.cspNonce = nonce
                            </td>
                            <td className="p-3 align-top leading-relaxed">
                              <strong>Explicit assignment in <code>onRequest</code>.</strong> Useful when your <code>Content-Security-Policy</code> header is added later (e.g. by another middleware or reverse proxy) or when you want to force a specific nonce value with top priority.
                            </td>
                          </tr>
                          <tr className="bg-emerald-500/5">
                            <td className="p-3 font-mono font-semibold text-emerald-700 dark:text-emerald-400 align-top">2nd<br /><span className="text-[10px] font-sans font-semibold uppercase">Recommended</span></td>
                            <td className="p-3 font-mono font-semibold text-emerald-700 dark:text-emerald-400 align-top">
                              Content-Security-Policy header
                            </td>
                            <td className="p-3 align-top leading-relaxed">
                              <strong>One-shot setup in <code>onRequest</code> via <code>context.res.setHeader(&quot;Content-Security-Policy&quot;, ...)</code></strong> (or <code>Content-Security-Policy-Report-Only</code>). Since the browser already requires this HTTP header to enforce CSP, setting it once does everything: Dinou automatically extracts <code>&apos;nonce-...&apos;</code> following W3C CSP3 precedence (<code>script-src-elem</code> &rarr; <code>script-src</code> &rarr; <code>default-src</code>), populates <code>getContext().cspNonce</code>, and stamps every HTML <code>&lt;script&gt;</code> tag on delivery.
                            </td>
                          </tr>
                          <tr>
                            <td className="p-3 font-mono font-semibold text-foreground align-top">3rd</td>
                            <td className="p-3 font-mono font-semibold text-purple-600 dark:text-purple-400 align-top">
                              x-nonce request header
                            </td>
                            <td className="p-3 align-top leading-relaxed">
                              <strong>Zero-plugin proxy / CDN mode.</strong> If an upstream proxy (Nginx, Caddy, Cloudflare) already generates the per-request nonce and injects the CSP header, simply forward it as <code>x-nonce</code>—Dinou picks it up automatically with zero plugin code.
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      All resolved nonces are validated strictly before injection so malformed or untrusted characters can never break out of an HTML attribute.
                    </p>
                  </div>

                  {/* Reading getContext().cspNonce: Do you even need to? */}
                  <div className="space-y-2.5">
                    <h4 className="text-sm font-semibold text-foreground m-0">
                      2. Reading <code>getContext().cspNonce</code>: When Do You Actually Need It?
                    </h4>
                    <div className="grid gap-4 md:grid-cols-2 text-xs">
                      <div className="p-4 rounded-lg border bg-background/80 space-y-1.5">
                        <div className="font-semibold text-emerald-700 dark:text-emerald-400">
                          For HTML &lt;script&gt; tags: Usually NOT needed!
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          Dinou&apos;s delivery-time HTML rewriter automatically stamps <code>nonce=&quot;...&quot;</code> onto <strong>every</strong> <code>&lt;script&gt;</code> tag in the response—including React/Dinou runtime scripts <em>and</em> any <code>&lt;script&gt;</code> tags you render yourself in JSX (if a tag already has <code>nonce=...</code>, Dinou leaves it untouched without duplicating).
                        </p>
                      </div>
                      <div className="p-4 rounded-lg border bg-background/80 space-y-1.5">
                        <div className="font-semibold text-blue-700 dark:text-blue-400">
                          When reading getContext().cspNonce IS useful
                        </div>
                        <ul className="list-disc pl-4 space-y-1 text-muted-foreground leading-relaxed">
                          <li>
                            <strong>Inline <code>&lt;style nonce=&#123;cspNonce&#125;&gt;</code> or CSS-in-JS:</strong> Dinou&apos;s automatic rewriter stamps <code>&lt;script&gt;</code> tags, not <code>&lt;style&gt;</code> tags.
                          </li>
                          <li>
                            <strong>Dynamic client loaders:</strong> Pass <code>cspNonce</code> as a prop from a Server Component to a Client Component or third-party SDK that creates scripts/styles dynamically at runtime.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Static / PPR Shell Caution */}
                  <div className="p-3.5 rounded-lg border border-amber-500/30 bg-amber-50/60 dark:bg-amber-950/30 text-xs text-muted-foreground leading-relaxed">
                    <strong className="text-amber-700 dark:text-amber-300">Important for Cached Static, ISR &amp; PPR Shells:</strong>{" "}
                    Never expect <code>getContext().cspNonce</code> to vary inside a cached static shell—static shells are rendered once and shared across all visitors. For <code>&lt;script&gt;</code> tags inside static/ISR/PPR shells, rely on Dinou&apos;s automatic delivery-time stamping. Only read <code>getContext().cspNonce</code> inside <strong>Dynamic SSR</strong> routes (<code>revalidate = 0</code>) or inside a <strong><code>&lt;Suspense&gt;</code> PPR dynamic hole</strong> (where code executes per request).
                  </div>

                  {/* Practical Code Tabs */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-foreground m-0">
                      3. Complete Implementation Examples
                    </h4>
                    <TabbedCodeBlock
                      containerClassName="w-full overflow-hidden rounded-lg"
                      tabs={[
                        {
                          id: "csp-plugin",
                          label: "Recommended: CSP Header in onRequest",
                          language: "typescript",
                          code: `// src/plugins/strict-csp.ts
import type { DinouPlugin } from "dinou";

function generateNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes));
}

export function strictCspPlugin(): DinouPlugin {
  return {
    name: "strict-csp",
    onRequest(_request, context) {
      const nonce = generateNonce();
      const csp = [
        "default-src 'self'",
        \`script-src 'self' 'nonce-\${nonce}' 'strict-dynamic'\`,
        "style-src 'self' 'unsafe-inline'",
        "object-src 'none'",
        "base-uri 'self'",
      ].join("; ");

      // One line does it all: sends the CSP header to the browser, populates
      // getContext().cspNonce automatically, and stamps every <script> tag on delivery!
      context.res.setHeader("Content-Security-Policy", csp);
    },
  };
}`,
                        },
                        {
                          id: "csp-explicit",
                          label: "Explicit context.cspNonce / Proxy x-nonce",
                          language: "typescript",
                          code: `// Option B: Explicit assignment when CSP headers are set elsewhere (e.g. proxy or later middleware)
import type { DinouPlugin } from "dinou";

export const explicitNoncePlugin: DinouPlugin = {
  name: "explicit-csp-nonce",
  onRequest(request, context) {
    // Takes highest precedence (overrides CSP header extraction & x-nonce)
    context.cspNonce = request.headers.get("x-edge-nonce") ?? undefined;
  },
};

// Option C: Upstream proxy (Nginx / Cloudflare / Caddy) already sets:
//   - Response header: Content-Security-Policy: script-src 'nonce-<VALUE>' 'strict-dynamic'
//   - Forwarded request header to Dinou: x-nonce: <VALUE>
// -> Zero plugin code needed! Dinou automatically reads x-nonce and stamps all <script> tags.`,
                        },
                        {
                          id: "csp-consume",
                          label: "Reading getContext().cspNonce (<style> / Dynamic Hole)",
                          language: "tsx",
                          code: `// Use inside a Dynamic SSR route (revalidate = 0) or a <Suspense> PPR dynamic hole
// (for ordinary <script> tags in static shells, Dinou stamps them automatically—no read needed!)
import { getContext } from "dinou";

export async function ThemeNonceStyle({ css }: { css: string }) {
  const { cspNonce } = getContext();

  return (
    // Useful for <style> tags (auto-stamping covers <script>, not <style>)
    // or passing cspNonce as a prop to a Client Component / CSS-in-JS provider
    <style nonce={cspNonce} dangerouslySetInnerHTML={{ __html: css }} />
  );
}`,
                        },
                      ]}
                    />
                  </div>
                </div>
              </div>

              {/* Deep Dive: HTTP Caching, Precomputed HTML ETag & CDN Cache-Control */}
              <div id="html-etag-deep-dive" className="mt-10 scroll-mt-20">
                <div className="rounded-xl border border-indigo-500/25 bg-indigo-50/25 dark:bg-indigo-950/20 p-6 not-prose space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0">
                      <Zap className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground m-0">
                        6.7 Deep Dive: HTTP Caching, Precomputed HTML <code>ETag</code> &amp; CDN <code>Cache-Control</code>
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        How <code>Cache-Control</code>, weak <code>ETag</code>s, <code>If-None-Match</code>, and <code>304 Not Modified</code> work in Dinou with <code>O(1)</code> zero-hashing runtime cost.
                      </p>
                    </div>
                  </div>

                  {/* 1. How the 3 HTTP headers cooperate */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-foreground m-0">
                      1. How <code>Cache-Control</code>, <code>ETag</code>, <code>If-None-Match</code> &amp; <code>304</code> Work Together
                    </h4>
                    <div className="grid gap-3 md:grid-cols-3 text-xs">
                      <div className="p-4 rounded-lg border bg-background/80 space-y-1.5">
                        <div className="font-semibold text-indigo-700 dark:text-indigo-400 font-mono">
                          Cache-Control (Server &rarr; Client)
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          Tells browsers and CDNs <strong>whether</strong> they may store a copy and <strong>whether</strong> to check with the server before reusing it:
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-muted-foreground leading-relaxed">
                          <li><code>no-store</code>: Never store anywhere (also disables browser <code>bfcache</code>). Essential for private/dynamic/cookie/CSP-nonce pages.</li>
                          <li><strong><code>no-cache</code></strong> <em>(misleading name!)</em>: <strong>Does allow caching &amp; <code>bfcache</code></strong>, but requires checking with the origin before reusing.</li>
                          <li><code>public, max-age=60, stale-while-revalidate=300</code>: Reuse for 60s without asking the origin, then revalidate conditionally.</li>
                        </ul>
                      </div>

                      <div className="p-4 rounded-lg border bg-background/80 space-y-1.5">
                        <div className="font-semibold text-blue-700 dark:text-blue-400 font-mono">
                          ETag: W/&quot;...&quot; (Content Fingerprint)
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          A compact version fingerprint of the HTML document (e.g. <code>ETag: W/&quot;1163f-8a4c91f2e0b137a4&quot;</code>).
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                          Dinou uses <strong>weak ETags (<code>W/&quot;...&quot;</code>)</strong> per RFC 9110 §8.8.3.2 so compression middleware or reverse proxies applying <code>gzip</code> / <code>brotli</code> stay 100% compliant without breaking <code>304</code> matches.
                        </p>
                      </div>

                      <div className="p-4 rounded-lg border bg-background/80 space-y-1.5">
                        <div className="font-semibold text-emerald-700 dark:text-emerald-400 font-mono">
                          If-None-Match &rarr; 304 (0 Bytes)
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          On <code>F5</code> reload, external revisits, or CDN expiry, the browser sends back <code>If-None-Match: W/&quot;...&quot;</code> asking: <em>&ldquo;Only resend the HTML if it changed.&rdquo;</em>
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-muted-foreground leading-relaxed">
                          <li><strong>Unchanged:</strong> Dinou replies <strong><code>304 Not Modified</code> (0 body bytes)</strong>—browser renders its stored copy immediately.</li>
                          <li><strong>Changed (after <code>revalidate*()</code>, ISR expiry, or deploy):</strong> Dinou replies <code>200 OK</code> with fresh HTML and the new <code>ETag</code>.</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* 2. Why no-cache + ETag is the ideal default */}
                  <div className="space-y-2.5">
                    <h4 className="text-sm font-semibold text-foreground m-0">
                      2. Why <code>Cache-Control: no-cache</code> + <code>ETag</code> Is Dinou&apos;s Default for Static / ISR HTML
                    </h4>
                    <div className="overflow-x-auto rounded-lg border border-border bg-card">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-muted text-muted-foreground font-semibold">
                          <tr>
                            <th className="p-3">Default HTML Policy</th>
                            <th className="p-3">Unchanged <code>F5</code> / Revisit</th>
                            <th className="p-3">Freshness after <code>revalidate*()</code> / Deploy</th>
                            <th className="p-3">Browser <code>bfcache</code></th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border text-muted-foreground">
                          <tr>
                            <td className="p-3 font-mono">Cache-Control: no-store</td>
                            <td className="p-3">Re-downloads full HTML every time</td>
                            <td className="p-3">Immediate</td>
                            <td className="p-3">Disabled</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-mono">Cache-Control: max-age=3600</td>
                            <td className="p-3">0 requests (local cache)</td>
                            <td className="p-3"><strong className="text-amber-600 dark:text-amber-400">Stale risk:</strong> old HTML &amp; asset refs stay cached until <code>max-age</code> expires</td>
                            <td className="p-3">Enabled</td>
                          </tr>
                          <tr className="bg-emerald-500/5">
                            <td className="p-3 font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                              Cache-Control: no-cache + ETag (Default)
                            </td>
                            <td className="p-3 font-semibold text-foreground">
                              Lightweight check &rarr; <code>304</code> (0 bytes)
                            </td>
                            <td className="p-3 font-semibold text-emerald-700 dark:text-emerald-400">
                              Immediate (<code>200 OK</code> + fresh HTML + new <code>ETag</code>)
                            </td>
                            <td className="p-3 font-semibold text-emerald-700 dark:text-emerald-400">
                              Enabled
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      <strong>SPA soft navigation note:</strong> In-app clicks via <code>&lt;Link&gt;</code>, <code>useRouter().push()</code>, and in-app Back/Forward already use Dinou&apos;s client-side <code>pageCache</code> / <code>layoutCache</code> (0 HTTP requests). HTML <code>ETag</code> / <code>304</code> complements that by optimizing hard loads (<code>F5</code>), cold tabs, external revisits, and CDN origin revalidations.
                    </p>
                  </div>

                  {/* 3. Zero Per-Request Hashing */}
                  <div className="p-4 rounded-lg border bg-background/80 text-xs text-muted-foreground space-y-1.5 leading-relaxed">
                    <div className="font-semibold text-foreground">
                      3. Zero Per-Request Hashing (<code>O(1)</code> Runtime Cost Across All Runtimes &amp; Storage Adapters)
                    </div>
                    <p>
                      Instead of burning CPU re-hashing 50–100 KB HTML payloads on every incoming request, Dinou computes a deterministic, zero-dependency 64-bit weak ETag (<code>W/&quot;&lt;utf8ByteLengthHex&gt;-&lt;hash16Hex&gt;&quot;</code>) <strong>once at write time</strong>—during build-time SSG, first-hit ISG, <code>revalidatePage()</code> / <code>revalidatePath()</code> / <code>revalidateTag()</code>, lazy <code>revalidateLayout()</code> HTML re-composition, and background ISR—and persists it directly inside <code>metadata.json</code>. Every cache hit across <code>FileSystemStorage</code>, <code>MemoryStorage</code>, <code>CloudflareKVStorage</code>, <code>DenoKVStorage</code>, and <code>RedisStorage</code> performs <strong>0 hashing at request time</strong> and emits identical ETags across Node.js, Bun, Deno, and Cloudflare Workers.
                    </p>
                  </div>

                  {/* 4. Default HTTP Caching Matrix & Automatic Safety Exclusions */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-foreground m-0">
                      4. Default HTTP Caching Matrix &amp; Automatic Safety Exclusions
                    </h4>
                    <div className="overflow-x-auto rounded-lg border border-border bg-card">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-muted text-muted-foreground font-semibold">
                          <tr>
                            <th className="p-3">Resource Type</th>
                            <th className="p-3">Default <code>Cache-Control</code></th>
                            <th className="p-3"><code>ETag</code> / <code>304</code></th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border text-muted-foreground">
                          <tr>
                            <td className="p-3 font-semibold text-foreground">Content-hashed chunks &amp; <code>/assets/*</code></td>
                            <td className="p-3 font-mono">public, max-age=31536000, immutable</td>
                            <td className="p-3">Yes (<code>stat</code>-based weak ETag)</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-semibold text-foreground">Unhashed <code>public/</code> files (<code>/robots.txt</code>, <code>/favicon.ico</code>)</td>
                            <td className="p-3 font-mono">public, max-age=0, must-revalidate</td>
                            <td className="p-3">Yes (<code>stat</code>-based weak ETag)</td>
                          </tr>
                          <tr className="bg-indigo-500/5">
                            <td className="p-3 font-semibold text-indigo-700 dark:text-indigo-400">Eligible cached SSG / ISR / ISG HTML (<code>200 OK</code>)</td>
                            <td className="p-3 font-mono font-semibold text-foreground">no-cache <span className="font-sans font-normal text-muted-foreground">(or custom plugin header)</span></td>
                            <td className="p-3 font-semibold text-emerald-600 dark:text-emerald-400">Yes (precomputed weak ETag)</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-semibold text-foreground">Dynamic SSR, PPR, rewritten routes, dev mode, non-<code>200</code>, <code>Set-Cookie</code>, CSP <code>nonce</code>, explicit <code>no-store</code>, or <code>htmlEtag: false</code></td>
                            <td className="p-3 font-mono">no-store, no-cache, must-revalidate <span className="font-sans text-muted-foreground">(or custom plugin header)</span></td>
                            <td className="p-3">No (automatically excluded)</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="p-3.5 rounded-lg border border-amber-500/30 bg-amber-50/50 dark:bg-amber-950/25 text-xs text-muted-foreground space-y-1.5 leading-relaxed">
                      <div className="font-semibold text-amber-700 dark:text-amber-300">
                        Automatic Safety Exclusions &amp; RFC 9110 <code>HEAD</code> Parity
                      </div>
                      <p>
                        HTML <code>ETag</code> and <code>304</code> are <strong>automatically skipped</strong> in dev mode, during SSG builds, on Dynamic SSR, PPR, or <code>context.rewrite()</code> routes (so a cached <code>304</code> can never serve a stale cross-variant/tenant response), on methods other than <code>GET</code> / <code>HEAD</code>, on non-<code>200</code> statuses (<code>404</code>, <code>410</code>, <code>302</code>, <code>500</code>, <code>error.tsx</code>), whenever a per-request CSP <code>nonce</code> is active (across <code>context.cspNonce</code>, <code>Content-Security-Policy</code>, <code>-Report-Only</code>, or <code>x-nonce</code>—so a <code>304</code> can never serve a stale nonce), whenever response cookies are set (<code>res.cookie</code> / <code>clearCookie</code> / <code>Set-Cookie</code>), when a plugin sets <code>no-store</code>, or when <code>htmlEtag: false</code> is configured. <code>HEAD</code> requests on eligible cached routes return exact <code>ETag</code>, <code>Cache-Control</code>, and <code>Content-Length</code> (or <code>304 Not Modified</code> on matching <code>If-None-Match</code>) with 0 body bytes.
                      </p>
                    </div>
                  </div>

                  {/* 5. Customizing CDN Cache-Control & Opting Out */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-foreground m-0">
                      5. Customizing <code>Cache-Control</code> for CDNs or Opting Out
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Set a custom <code>Cache-Control</code> header in an <code>onRequest</code> plugin to instruct CDNs (Cloudflare, CloudFront, Fastly, Nginx) to cache public pages for a time window. Dinou <strong>preserves your header verbatim</strong> and <strong>still attaches the precomputed <code>ETag</code></strong> (unless your header contains <code>no-store</code>, or you set a custom <code>ETag</code> header yourself—which Dinou also respects):
                    </p>
                    <TabbedCodeBlock
                      containerClassName="w-full overflow-hidden rounded-lg"
                      tabs={[
                        {
                          id: "cdn-plugin",
                          label: "CDN Cache-Control in onRequest",
                          language: "typescript",
                          code: `// dinou.config.ts
import { defineConfig } from "dinou";

export default defineConfig({
  plugins: [
    {
      name: "cdn-cache-headers",
      onRequest(request, context) {
        const method = request.method.toUpperCase();
        if (method !== "GET" && method !== "HEAD") return;
        if (context.req.isRscRequest) return; // HTML documents only (skip /____rsc_* SPA fetches)

        const { pathname } = new URL(request.url);

        // 1. Public marketing / blog pages:
        //    Dinou keeps your Cache-Control verbatim AND attaches the precomputed ETag + 304 support
        if (pathname === "/" || pathname.startsWith("/blog/")) {
          context.res.setHeader(
            "Cache-Control",
            "public, max-age=60, stale-while-revalidate=300"
          );
          return;
        }

        // 2. Private routes:
        //    Presence of \`no-store\` automatically suppresses HTML ETag and 304 responses
        if (pathname.startsWith("/account")) {
          context.res.setHeader("Cache-Control", "private, no-store");
        }
      },
    },
  ],
});`,
                        },
                        {
                          id: "http-wire",
                          label: "Wire Exchange (200 -> 304)",
                          language: "http",
                          code: `# 1. First request to /blog/hello-world (with the CDN plugin above):
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Cache-Control: public, max-age=60, stale-while-revalidate=300
ETag: W/"4a2f-9c10ab34e5f12890"
Content-Length: 18991

# 2. After 60s, browser or CDN revalidates conditionally:
GET /blog/hello-world HTTP/1.1
If-None-Match: W/"4a2f-9c10ab34e5f12890"

# 3a. If unchanged -> 0-byte 304 Not Modified!
HTTP/1.1 304 Not Modified
Cache-Control: public, max-age=60, stale-while-revalidate=300
ETag: W/"4a2f-9c10ab34e5f12890"

# 3b. If revalidated via revalidatePage()/revalidateTag()/ISR -> 200 OK + fresh HTML + new ETag`,
                        },
                        {
                          id: "opt-out",
                          label: "Disable Globally (htmlEtag: false)",
                          language: "typescript",
                          code: `// dinou.config.ts
import { defineConfig } from "dinou";

export default defineConfig({
  // Reverts cached SSG/ISR HTML documents to Cache-Control: no-store, no-cache, must-revalidate
  // with no HTML ETag or 304 responses.
  // Note: static assets in public/ and /assets/* ALWAYS retain ETag + 304 support!
  htmlEtag: false,
});`,
                        },
                      ]}
                    />
                  </div>
                </div>
              </div>

              {/* Deep Dive: Internal URL Rewrites (context.rewrite & getEffectiveHost) */}
              <div id="url-rewrites" className="mt-10 scroll-mt-20">
                <div className="rounded-xl border border-purple-500/25 bg-purple-50/25 dark:bg-purple-950/20 p-6 not-prose space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0">
                      <ArrowRightLeft className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground m-0">
                        6.8 Deep Dive: Internal URL Rewrites (<code>context.rewrite</code> &amp; <code>getEffectiveHost</code>)
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Transparent internal routing for multi-tenant SaaS domains, cookie/header A/B experiments, prefix-less i18n, and vanity URLs across SSR, 3D Caching, PPR, and segmented SPA navigation.
                      </p>
                    </div>
                  </div>

                  {/* 1. What context.rewrite() does vs redirect */}
                  <div className="space-y-2.5 text-xs text-muted-foreground leading-relaxed">
                    <p>
                      <strong className="text-foreground">Rewrites vs. Redirects:</strong> Use <code>Response.redirect()</code> or <code>context.res.redirect()</code> when the browser&apos;s address bar <em>should</em> change (e.g. sending unauthenticated users to <code>/login</code>). Use <strong><code>context.rewrite(target, options?)</code></strong> inside <code>plugin.onRequest</code> when you want to render <strong>another internal route</strong> in <code>src/</code> while <strong>keeping the user&apos;s visible URL completely unchanged</strong>:
                    </p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li><strong className="text-foreground">Multi-tenant SaaS &amp; white-label custom domains:</strong> <code>acme.myapp.com/</code> or <code>www.acme.es/products</code> &rarr; <code>/storefront/acme/products</code>.</li>
                      <li><strong className="text-foreground">Cookie / header / geo A/B experiments:</strong> <code>/shop</code> &rarr; <code>/internal/shop/beta</code> while keeping <code>/shop</code> in the address bar and swapping layouts atomically on <code>router.refresh()</code>.</li>
                      <li><strong className="text-foreground">Prefix-less i18n locale routing:</strong> <code>/about</code> &rarr; <code>/es/about</code> based on cookie or <code>Accept-Language</code>.</li>
                      <li><strong className="text-foreground">Vanity URLs &amp; custom status pages:</strong> <code>/old-promo</code> &rarr; <code>/archive/legacy-offer</code> with <code>&#123; status: 410 &#125;</code>.</li>
                    </ul>
                    <p>
                      You write <strong>one rule on logical paths</strong> (<code>context.req.path</code>). Dinou automatically reconciles initial HTML SSR, cached SSG/ISR, streaming PPR shells (including automatic CSP <code>nonce</code> stamping), client SPA soft navigation (<code>/____rsc_page____/*</code> &amp; <code>/____rsc_layout____/*</code>), granular <code>&lt;DinouCacheSlot&gt;</code> refreshes, <code>usePathname()</code>, and relative Server Function <code>redirect(&quot;./&quot;)</code> vs. <code>revalidatePath(&quot;./&quot;)</code> across all 5 runtimes and all 3 bundlers. Static assets (<code>public/</code>, <code>.dinou/dist3/</code>) are served before <code>onRequest</code> so your rules never intercept JS/CSS/font bundles, and in <code>dinou export-static</code> rewrites are cleanly skipped as a no-op.
                    </p>
                  </div>

                  {/* 2. Production Recipes */}
                  <div className="space-y-2.5">
                    <h4 className="text-sm font-semibold text-foreground m-0">
                      1. Production Recipes (Multi-Tenant, A/B Testing, Chaining &amp; Query/Status Policies)
                    </h4>
                    <TabbedCodeBlock
                      containerClassName="w-full overflow-hidden rounded-lg"
                      tabs={[
                        {
                          id: "multi-tenant",
                          label: "Multi-Tenant Domains (getEffectiveHost)",
                          language: "typescript",
                          code: `// dinou.config.ts
import { defineConfig, getEffectiveHost } from "dinou/config";
// getEffectiveHost is also exported from "dinou/server"

const CUSTOM_DOMAINS: Record<string, string> = {
  "www.tallernorte.es": "taller-norte",
};

export default defineConfig({
  // Enable ONLY behind a trusted reverse proxy (Nginx, Cloudflare, ALB)
  // that overwrites and sanitizes X-Forwarded-Host:
  security: {
    trustProxy: false,
  },
  plugins: [
    {
      name: "multi-tenant-router",
      onRequest(request, context) {
        const host = getEffectiveHost(request, context);
        const p = context.req.path;

        // Resolve tenant slug from custom domain or wildcard subdomain (*.myapp.com / *.localhost)
        let slug = CUSTOM_DOMAINS[host];
        if (!slug && host.endsWith(".localhost")) {
          slug = host.slice(0, -".localhost".length);
        }
        if (!slug) return;

        // Propagate tenant metadata to downstream plugins, Server Components & Actions via getContext()
        context.tenant = { slug, host };

        // Rewrite public tenant paths -> src/storefront/[shop]/ (use a public folder name, NOT _folder!)
        // Guard against double-rewriting internal paths or shared marketplace routes (/item/*, /api/*).
        // Calling WITHOUT \`return\` lets downstream auth/RBAC & CSP plugins run on the rewritten path!
        if (p === "/") {
          context.rewrite(\`/storefront/\${slug}\`);
        } else if (
          !p.startsWith("/storefront/") &&
          !p.startsWith("/item/") &&
          !p.startsWith("/api/")
        ) {
          context.rewrite(\`/storefront/\${slug}\${p}\`);
        }
      },
    },
  ],
});

/* Recommended multi-tenant folder layout (isolate white-label <html> with reset_layout):
src/
├── layout.tsx                        # Main platform RootLayout
├── item/[id]/page.tsx                # Shared non-rewritten route (uses RootLayout cleanly)
└── storefront/[shop]/
    ├── reset_layout                  # Empty marker file: isolates tenant <html>/<body> from RootLayout
    ├── layout.tsx                    # Tenant-branded layout
    ├── layout_functions.ts           # export const ppr = true; export const revalidate = 3600;
    ├── not_found.tsx                 # Tenant-branded 404 page
    ├── page.tsx                      # Rewritten from "/"
    └── products/
        ├── page.tsx                  # Rewritten from "/products"
        └── page_functions.ts         # export const ppr = true; export const revalidate = 3600;
*/`,
                        },
                        {
                          id: "ab-experiment",
                          label: "Cookie A/B Experiment + Layout Swap",
                          language: "typescript",
                          code: `// dinou.config.ts
import { defineConfig } from "dinou/config";

export default defineConfig({
  plugins: [
    {
      name: "ab-experiment",
      onRequest(request, context) {
        if (context.req.path === "/shop") {
          const cookie = request.headers.get("cookie") || "";
          const bucket = cookie.includes("exp_shop=beta") ? "beta" : "alpha";

          // Default clientCache: "dynamic" keeps <Link prefetch> volatile and lets
          // router.refresh() swap layouts atomically when the cookie flips—while URL stays "/shop"
          return context.rewrite(\`/internal/shop/\${bucket}\`);
        }
      },
    },
  ],
});`,
                        },
                        {
                          id: "chaining-vs-return",
                          label: "Chaining Plugins vs. Short-Circuit",
                          language: "typescript",
                          code: `// dinou.config.ts
import { defineConfig } from "dinou/config";

export default defineConfig({
  plugins: [
    {
      name: "tenant-ops-rewrite",
      onRequest(_request, context) {
        // 1. CHAINING (NO \`return\`):
        //    Updates context.req.path = "/ops/acme", sets context.req.rewritten = true,
        //    keeps context.req.publicPath = "/", and CONTINUES to Plugin 2 below!
        if (context.req.path === "/admin") {
          context.rewrite("/ops/acme");
          return; // returns void -> downstream plugins still run!
        }

        // 2. SHORT-CIRCUIT (EXPLICIT \`return context.rewrite(...)\`):
        //    Returns a branded DinouRewriteResult sentinel that STOPS all subsequent onRequest plugins.
        if (context.req.path === "/promo") {
          return context.rewrite("/campaigns/summer");
        }
      },
    },
    {
      name: "ops-rbac-guard",
      onRequest(request, context) {
        // Sees context.req.path === "/ops/acme" (already rewritten by Plugin 1!)
        if (context.req.path.startsWith("/ops/") && !context.req.cookies.session) {
          return Response.redirect(new URL("/login", request.url), 302);
        }
      },
    },
  ],
});`,
                        },
                        {
                          id: "query-status",
                          label: "Query Policies & Status Overrides",
                          language: "typescript",
                          code: `// Inside plugin.onRequest(request, context):

// 1. "merge" (default): keep incoming query params; colliding target keys override
//    e.g. /?sort=asc&page=2 -> /catalog/featured?sort=desc&page=2&source=promo
context.rewrite("/catalog/featured?source=promo&sort=desc");

// 2. "replace": discard incoming query params and use only the target's query string
context.rewrite("/catalog/featured?source=promo", { query: "replace" });

// 3. "preserve": ignore query params in target and keep only the incoming query string
context.rewrite("/catalog/featured?ignored=1", { query: "preserve" });

// 4. Custom document HTTP status code (e.g. 410 Gone) + preserve static client cache policy
return context.rewrite("/archive/legacy-offer", {
  status: 410,
  clientCache: "preserve", // Honor target's static revalidate cache on SPA revisits
  varyOnHost: false,       // Only disable when the rewrite does NOT depend on Host
});`,
                        },
                      ]}
                    />
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      <strong>Local multi-tenant tip:</strong> <code>http://&lt;tenant&gt;.localhost:3000/</code> resolves directly to <code>127.0.0.1</code> in Chromium, Firefox, and WebKit (per RFC 6761) with zero <code>/etc/hosts</code> edits. Also remember that folders prefixed with <code>_</code> (like <code>src/_tenant/</code>) are private non-route directories in Dinou—always use a public route folder such as <code>src/storefront/[shop]/</code> or <code>src/internal/...</code>.
                    </p>
                  </div>

                  {/* 3. API & Runtime Behavior Reference */}
                  <div className="space-y-2.5">
                    <h4 className="text-sm font-semibold text-foreground m-0">
                      2. Options &amp; Runtime Behavior Quick Reference
                    </h4>
                    <div className="overflow-x-auto rounded-lg border border-border bg-card">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-muted text-muted-foreground font-semibold">
                          <tr>
                            <th className="p-3 w-52">Surface / Option</th>
                            <th className="p-3">Behavior on Rewritten Routes</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border text-muted-foreground">
                          <tr>
                            <td className="p-3 font-mono font-semibold text-foreground align-top">context.rewrite(target, opts?)</td>
                            <td className="p-3 align-top leading-relaxed">Valid <strong>only inside <code>plugin.onRequest</code></strong> (throws if invoked from Server Components, <code>getProps()</code>, or Server Functions).</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-mono font-semibold text-foreground align-top">opts.query</td>
                            <td className="p-3 align-top leading-relaxed"><code>&quot;merge&quot;</code> (default) | <code>&quot;replace&quot;</code> | <code>&quot;preserve&quot;</code>.</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-mono font-semibold text-foreground align-top">opts.status</td>
                            <td className="p-3 align-top leading-relaxed">Optional HTTP status code override for document responses (e.g. <code>200</code>, <code>404</code>, <code>410</code>). Ignored on internal <code>/____rsc_*</code> wire fetches.</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-mono font-semibold text-foreground align-top">opts.varyOnHost</td>
                            <td className="p-3 align-top leading-relaxed">Default <code>true</code>. Appends <code>Vary: Host</code> (plus <code>X-Forwarded-Host</code> when <code>security.trustProxy: true</code>) so CDNs never mix tenants. Set <code>false</code> only if the rewrite does not depend on hostname.</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-mono font-semibold text-foreground align-top">opts.clientCache</td>
                            <td className="p-3 align-top leading-relaxed">Default <code>&quot;dynamic&quot;</code> (emits <code>X-Dinou-Cache-Mode: dynamic</code> so <code>&lt;Link prefetch&gt;</code> and SPA revisits always re-evaluate <code>onRequest</code>—essential for cookie/header A/B routing). Set <code>&quot;preserve&quot;</code> to honor the target route&apos;s static <code>revalidate</code> policy on the client.</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-mono font-semibold text-foreground align-top">getEffectiveHost(req, ctx?, opts?)</td>
                            <td className="p-3 align-top leading-relaxed">Exported from <code>&quot;dinou/config&quot;</code> and <code>&quot;dinou/server&quot;</code>. Returns normalized lowercase hostname (pass <code>&#123; includePort: true &#125;</code> to keep <code>:port</code>). Ignores <code>X-Forwarded-Host</code> unless <code>security.trustProxy: true</code> or <code>DINOU_TRUST_PROXY=true</code>.</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-mono font-semibold text-foreground align-top">req.path vs. req.publicPath</td>
                            <td className="p-3 align-top leading-relaxed"><code>req.path</code> is the <strong>internal rewritten path</strong> (<code>&quot;/storefront/acme/products&quot;</code>); <code>req.publicPath</code> is the <strong>browser-facing URL</strong> (<code>&quot;/products&quot;</code>). Route <code>params</code> are extracted from the rewritten target.</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-mono font-semibold text-foreground align-top">usePathname()</td>
                            <td className="p-3 align-top leading-relaxed">Always resolves cleanly to the <strong>public browser pathname</strong> with zero React <code>#418</code> hydration mismatch (even on pre-rendered static/PPR shells).</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-mono font-semibold text-foreground align-top">revalidatePath(&quot;./&quot;) vs. redirect(&quot;./&quot;)</td>
                            <td className="p-3 align-top leading-relaxed">Inside Server Functions, relative <code>revalidatePath(&quot;./&quot;)</code> / <code>revalidatePage(&quot;./&quot;)</code> / <code>revalidateLayout(&quot;./&quot;)</code> target the <strong>internal rewritten cache artifact</strong> AND evict the matching public URL from browser cache; relative <code>redirect(&quot;./gracias&quot;)</code> resolves against <strong><code>publicPath</code></strong> (<code>&quot;/gracias&quot;</code>, never leaking internal routes!).</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-mono font-semibold text-foreground align-top">no_layout targets</td>
                            <td className="p-3 align-top leading-relaxed">Fully supported on both direct SSR and soft <code>&lt;Link&gt;</code> SPA navigation (cleanly unmounts any previous layout).</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* 4. Critical 3D Caching & Multi-Tenant Rules */}
                  <div className="space-y-2.5">
                    <h4 className="text-sm font-semibold text-foreground m-0">
                      3. Critical Rules for 3D Caching, Multi-Tenant Isolation &amp; Security
                    </h4>
                    <div className="grid gap-4 md:grid-cols-2 text-xs">
                      <div className="p-4 rounded-lg border border-amber-500/30 bg-amber-50/50 dark:bg-amber-950/20 space-y-2">
                        <div className="font-semibold text-amber-800 dark:text-amber-300">
                          Always Scope <code>&lt;DinouCacheSlot id&gt;</code> per Tenant &amp; Keep Private Data in PPR Holes
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          <code>&lt;DinouCacheSlot&gt;</code> keys storage globally by its <code>id</code> (<code>slots/&lt;id&gt;/slot.json</code>). Always include the tenant identifier in <code>id</code> (e.g. <code>id=&#123;`products-$&#123;params.shop&#125;`&#125;</code>) so tenants never overwrite each other&apos;s cached catalog. Never store per-user private data (carts, cookies, auth panels) inside a cached <code>&lt;DinouCacheSlot&gt;</code>—render private data inside a dynamic <code>&lt;Suspense&gt;</code> PPR hole instead.
                        </p>
                      </div>

                      <div className="p-4 rounded-lg border bg-background/80 space-y-2">
                        <div className="font-semibold text-foreground">
                          Automatic 3D Storage Isolation &amp; Built-In Security Guardrails
                        </div>
                        <ul className="list-disc pl-4 space-y-1 text-muted-foreground leading-relaxed">
                          <li><strong>Pure Storage:</strong> <code>.dinou/dist2</code> artifacts (<code>layout.rsc</code>, <code>page.rsc</code>, <code>shell.html</code>) are keyed by the rewritten internal path and never store rewrite scripts on disk.</li>
                          <li><strong>Same-App Only (Anti-SSRF):</strong> Rejects external URLs (<code>https://</code>, <code>//</code>), backslashes, <code>..</code> traversal, control chars, reserved internal prefixes (<code>/____rsc_*</code>, <code>/____server_function____</code>, <code>/.dinou</code>, <code>/__dinou_*</code>), and loops exceeding <strong>4 rewrites</strong>.</li>
                          <li><strong>Anti-Forging &amp; Privacy:</strong> Forged <code>X-Dinou-Target-Path</code> layout probes fail with <code>403 Forbidden</code>; set <code>security.exposeRewrittenPathHeader: false</code> to hide internal folder names from browsers.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Deep Dive: Execution Points & Lifecycle Timeline */}
            <section id="execution-timeline" className="mt-12 scroll-mt-20">
              <div className="rounded-xl border border-blue-500/25 bg-blue-50/30 dark:bg-blue-950/20 p-6 not-prose space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground m-0">
                      7. Deep Dive: Execution Points (configureServer vs. onRequest)
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Understanding the distinction between one-time Node server bootstrap and per-request runtime execution.
                    </p>
                  </div>
                </div>

                {/* Comparison Table */}
                <div className="overflow-x-auto rounded-lg border border-border bg-card">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-muted text-muted-foreground font-semibold">
                      <tr>
                        <th className="p-3">Plugin Hook</th>
                        <th className="p-3">Execution Phase</th>
                        <th className="p-3">Frequency</th>
                        <th className="p-3">Scope &amp; Inputs</th>
                        <th className="p-3">Primary Purpose</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr>
                        <td className="p-3 font-mono font-semibold text-blue-600 dark:text-blue-400">configureServer</td>
                        <td className="p-3 font-semibold text-foreground">Node Server Bootstrap</td>
                        <td className="p-3">
                          <span className="inline-flex items-center rounded bg-blue-500/10 px-2 py-0.5 font-medium text-blue-600 dark:text-blue-400">
                            1 time on boot (hot-reloaded in dev)
                          </span>
                        </td>
                        <td className="p-3">
                          <code>http.Server</code>, <code>isDev</code>, <code>use(fn)</code>
                        </td>
                        <td className="p-3">
                          Attach WebSockets, socket listeners, and raw Node <code>(req, res, next)</code> middlewares.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-semibold text-emerald-600 dark:text-emerald-400">onRequest</td>
                        <td className="p-3 font-semibold text-foreground">Per-Request Runtime</td>
                        <td className="p-3">
                          <span className="inline-flex items-center rounded bg-emerald-500/10 px-2 py-0.5 font-medium text-emerald-600 dark:text-emerald-400">
                            Every runtime HTTP request
                          </span>
                        </td>
                        <td className="p-3">
                          Web Standards <code>Request</code>, <code>RequestContextStore</code>
                        </td>
                        <td className="p-3">
                          Webhooks, auth guards, SPA-safe redirects, response headers/cookies, and <code>context</code> enrichment.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Chronological Flow */}
                <div className="space-y-4 pt-2">
                  <h4 className="text-sm font-semibold text-foreground m-0 flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-blue-500" />
                    <span>Chronological Execution Flow: From Startup to Page Delivery</span>
                  </h4>

                  <div className="grid gap-4 md:grid-cols-2 text-xs">
                    {/* Phase 1 */}
                    <div className="p-4 rounded-lg border bg-background/80 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider text-[11px]">
                          Phase 1: Server Startup
                        </span>
                        <span className="text-[10px] rounded bg-muted px-1.5 py-0.5 font-mono text-muted-foreground">
                          Boot time
                        </span>
                      </div>
                      <ol className="list-decimal pl-4 space-y-1.5 text-muted-foreground leading-relaxed">
                        <li>
                          <strong>Setup Injection:</strong> Plugin and user <code>setupFiles</code> evaluate first at Line 1.
                        </li>
                        <li>
                          <strong>configureServer (Node.js):</strong> Each plugin&apos;s <code>configureServer</code> hook runs before <code>server.listen()</code>:
                          <ul className="list-disc pl-4 mt-1 space-y-0.5">
                            <li>WebSocket engines (Socket.IO, <code>ws</code>) bind to <code>server</code>.</li>
                            <li>Node middlewares register via <code>use((req, res, next) =&gt; ...)</code>.</li>
                          </ul>
                        </li>
                        <li>
                          <strong>Port Listening:</strong> Server begins accepting HTTP and WebSocket connections.
                        </li>
                      </ol>
                    </div>

                    {/* Phase 2 */}
                    <div className="p-4 rounded-lg border bg-background/80 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider text-[11px]">
                          Phase 2: Incoming Client Request
                        </span>
                        <span className="text-[10px] rounded bg-muted px-1.5 py-0.5 font-mono text-muted-foreground">
                          Per request
                        </span>
                      </div>
                      <ol className="list-decimal pl-4 space-y-1.5 text-muted-foreground leading-relaxed" start={4}>
                        <li>
                          <strong>Node Middlewares (Node.js):</strong> Registered <code>use()</code> functions run; if they end <code>res</code>, Dinou stops immediately.
                        </li>
                        <li>
                          <strong>Static Public Assets:</strong> Requests matching <code>.dinou/dist3</code> (or <code>public/</code> in dev) stream directly with byte-range support.
                        </li>
                        <li>
                          <strong>Context Normalization:</strong> Dinou creates <code>RequestContextStore</code> and normalizes <code>context.req.path</code>.
                        </li>
                        <li>
                          <strong>onRequest Hooks:</strong> Plugins execute sequentially. Returning a <code>Response</code> or calling <code>context.res.redirect()</code> short-circuits immediately; calling <code>context.rewrite()</code> updates <code>context.req.path</code> for downstream plugins (or stops them if explicitly returned).
                        </li>
                        <li>
                          <strong>Cached SSG/ISR/PPR or Dynamic RSC/SSR:</strong> Dinou serves cached artifacts from <code>.dinou/dist2</code> / storage or streams fresh React 19 RSC &amp; SSR HTML.
                        </li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Universal Setup Files */}
            <section id="universal-setup-files" className="mt-12 scroll-mt-20">
              <h2>8. Compile-Time Setup Files (<code>setupFiles</code>)</h2>
              <p>
                In ECMAScript Modules (ESM), static <code>import</code> graphs evaluate before module bodies execute. Libraries that expect globals such as <code>DOMMatrix</code> or OpenTelemetry SDK hooks at module evaluation time will fail with a <code>ReferenceError</code> if polyfilled inside a component or <code>dinou.config.ts</code>.
              </p>
              <p>
                Dinou&apos;s <strong>Setup Files</strong> pipeline guarantees your initialization modules run at <strong>Line 1</strong> across Node.js, Cloudflare Workers, Bun, Deno, and Netlify Functions.
              </p>

              <div id="setup-hierarchy" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">8.1 Resolution &amp; Precedence Hierarchy</h3>
                <p>
                  Setup file paths support relative paths (<code>&quot;./src/polyfills.ts&quot;</code>), extensionless paths (<code>&quot;./src/polyfills&quot;</code>), <code>tsconfig.json</code> / <code>jsconfig.json</code> path aliases (<code>&quot;@/polyfills&quot;</code>), and npm package subpaths (<code>&quot;my-plugin/setup&quot;</code>), deduplicated in exact execution order:
                </p>
                <ol className="list-decimal pl-5 text-xs text-muted-foreground space-y-2">
                  <li>
                    <strong>Plugin Setup Files (<code>plugin.setupFiles: string[]</code>):</strong> Always execute first, in plugin registration order, so tracing/APM plugins instrument globals before user code runs.
                  </li>
                  <li>
                    <strong>Explicit User Config (<code>config.setupFiles: string[]</code>):</strong> Defined in <code>dinou.config.*</code>. When provided, it acts as the sole source of truth for user setup files (pass <code>setupFiles: []</code> to explicitly disable the root convention file).
                  </li>
                  <li>
                    <strong>Zero-Config Root Convention:</strong> When <code>config.setupFiles</code> is omitted, Dinou automatically checks the project root in precedence order: <code>dinou.setup.mjs</code> &rarr; <code>dinou.setup.js</code> &rarr; <code>dinou.setup.ts</code>.
                  </li>
                </ol>
              </div>

              <div id="setup-polyfills" className="mt-8 space-y-3 scroll-mt-20">
                <h3 className="text-lg font-bold">8.2 Environment Polyfills Recipe (DOMMatrix / Geometry)</h3>
                <p>
                  To polyfill W3C geometry interfaces (required by packages like <code>pdfjs-dist</code>) in headless server runtimes and standalone compiled binaries:
                </p>
                <CodeBlock
                  language="typescript"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
{`// dinou.setup.ts (Project Root)
import { DOMMatrix, DOMPoint, DOMRect } from "@napi-rs/canvas/geometry.js";

if (typeof globalThis.DOMMatrix === "undefined") {
  (globalThis as any).DOMMatrix = DOMMatrix;
  (globalThis as any).DOMPoint = DOMPoint;
  (globalThis as any).DOMRect = DOMRect;
}

if (typeof globalThis.ImageData === "undefined") {
  (globalThis as any).ImageData = class ImageData {
    width: number;
    height: number;
    data: Uint8ClampedArray;
    constructor(width: number, height: number) {
      this.width = width;
      this.height = height;
      this.data = new Uint8ClampedArray(width * height * 4);
    }
  };
}`}
                </CodeBlock>
              </div>
            </section>

            {/* Real-World Examples */}
            <section id="real-world-examples" className="mt-12 scroll-mt-20">
              <h2>9. Real-World Plugin Examples (Socket.IO, Stripe &amp; Auth)</h2>
              <p>
                Place plugin modules in a clean directory such as <code>src/plugins/</code>—any folder without a <code>page.tsx</code> is automatically ignored by Dinou&apos;s file-system router while retaining full <code>@/*</code> alias support and dev hot-reloading (avoid leading underscores like <code>_plugins/</code>, which Dinou reserves for parked/excluded directories; see <Link href="/docs/routing#private-folders">Routing</Link>):
              </p>

              <TabbedCodeBlock
                containerClassName="w-full overflow-hidden rounded-lg my-6"
                tabs={[
                  {
                    id: "config-example",
                    label: "dinou.config.ts",
                    language: "typescript",
                    code: `// dinou.config.ts
import { defineConfig } from "dinou";
import { socketServerPlugin } from "@/plugins/socket-server";
import { stripeWebhookPlugin } from "@/plugins/stripe-webhook";
import { authGuardPlugin } from "@/plugins/auth-guard";

export default defineConfig({
  ppr: true,
  reactStrictMode: true,
  plugins: [
    // 1. Node HTTP / WebSocket Engine & Health Probe
    socketServerPlugin(),

    // 2. Short-Circuit Stripe Webhook + On-Demand Cache Revalidation
    stripeWebhookPlugin(),

    // 3. Session Resolution & SPA-Safe Route Guard
    authGuardPlugin(),
  ],
});`,
                  },
                  {
                    id: "socket-plugin",
                    label: "src/plugins/socket-server.ts",
                    language: "typescript",
                    code: `// src/plugins/socket-server.ts
import type { DinouPlugin } from "dinou";
import { Server as SocketIOServer } from "socket.io";
import { createClient } from "redis";
import { createAdapter } from "@socket.io/redis-adapter";

export function socketServerPlugin(): DinouPlugin {
  return {
    name: "socket-io-redis",
    async configureServer({ server, isDev, use }) {
      // 1. Sub-millisecond Kubernetes health probe (bypasses Dinou SSR)
      use((req, res, next) => {
        if (req.url === "/healthz") {
          res.writeHead(200, { "Content-Type": "text/plain" });
          res.end("OK");
          return;
        }
        next();
      });

      // 2. Yield /socket.io/* requests to Socket.IO's own server listener
      use((req, _res, next) => {
        if (req.url && (req.url === "/socket.io" || req.url.startsWith("/socket.io/"))) {
          return;
        }
        next();
      });

      // 3. Bind Socket.IO to the native Node HTTP Server
      const io = new SocketIOServer(server, {
        cors: { origin: isDev ? "*" : false },
      });

      // 4. Optional horizontal scaling with Redis pub/sub
      const redisUrl = process.env.REDIS_URL;
      if (redisUrl) {
        const pubClient = createClient({ url: redisUrl });
        const subClient = pubClient.duplicate();
        await pubClient.connect();
        await subClient.connect();
        io.adapter(createAdapter(pubClient, subClient));
      }

      io.on("connection", (socket) => {
        console.log("Client connected:", socket.id);
      });
    },
  };
}`,
                  },
                  {
                    id: "stripe-plugin",
                    label: "src/plugins/stripe-webhook.ts",
                    language: "typescript",
                    code: `// src/plugins/stripe-webhook.ts
import type { DinouPlugin } from "dinou";
import { revalidateTag } from "dinou/server";
import Stripe from "stripe";

export function stripeWebhookPlugin(): DinouPlugin {
  return {
    name: "stripe-webhook",
    async onRequest(request, context) {
      if (context.req.path === "/api/webhooks/stripe" && request.method === "POST") {
        const stripe = new Stripe(context.env.STRIPE_SECRET_KEY);
        const sig = request.headers.get("stripe-signature") ?? "";
        const rawBody = await request.text();

        try {
          const event = stripe.webhooks.constructEvent(
            rawBody,
            sig,
            context.env.STRIPE_WEBHOOK_SECRET
          );

          if (event.type === "checkout.session.completed") {
            await revalidateTag("orders");
          }

          return Response.json({ received: true });
        } catch (err: any) {
          return new Response(\`Webhook Error: \${err.message}\`, { status: 400 });
        }
      }
    },
  };
}`,
                  },
                  {
                    id: "auth-plugin",
                    label: "src/plugins/auth-guard.ts",
                    language: "typescript",
                    code: `// src/plugins/auth-guard.ts
import type { DinouPlugin } from "dinou";

declare function verifyToken(token: string): Promise<{ id: string; email: string } | null>;

export function authGuardPlugin(): DinouPlugin {
  return {
    name: "auth-guard",
    async onRequest(request, context) {
      // context.req.path is normalized on both hard loads (/dashboard)
      // and <Link> SPA navigations (/____rsc_page____/dashboard)
      if (context.req.path.startsWith("/dashboard")) {
        const token = context.req.cookies["auth_token"];
        if (!token) {
          return Response.redirect(new URL("/login", request.url), 302);
        }

        const user = await verifyToken(token);
        if (!user) {
          context.res.clearCookie("auth_token", { path: "/" });
          return Response.redirect(new URL("/login", request.url), 302);
        }

        // Accessible in Server Components, page_functions.ts, & Server Functions via getContext()
        context.user = user;
      }
    },
  };
}`,
                  },
                ]}
              />
            </section>

            {/* Registration & Execution Pipeline Order */}
            <section id="plugin-registration-order" className="mt-12 scroll-mt-20">
              <h2>10. Registration &amp; Execution Pipeline Order</h2>
              <p>
                Plugins declared in the <code>plugins</code> array of <code>defineConfig</code> execute deterministically from top to bottom:
              </p>

              <div className="border rounded-xl p-5 bg-card not-prose my-6 space-y-3">
                <div className="flex items-center gap-2 font-semibold text-sm">
                  <Layers className="h-4 w-4 text-amber-500" />
                  <span>Pipeline Execution Rules</span>
                </div>
                <ol className="list-decimal pl-5 text-xs text-muted-foreground space-y-2 leading-relaxed">
                  <li>
                    <strong>Strict Sequential Execution:</strong> Dinou awaits each plugin&apos;s <code>onRequest</code> hook in array order (<code>plugins[0]</code> &rarr; <code>plugins[1]</code> &rarr; <code>plugins[2]</code>) before evaluating the next.
                  </li>
                  <li>
                    <strong>Short-Circuit Precedence:</strong> Returning a <code>Response</code> or calling <code>context.res.redirect(...)</code> terminates the pipeline immediately, merging any headers or cookies accumulated on <code>context.res</code> by earlier plugins onto the outgoing response.
                  </li>
                  <li>
                    <strong>Cumulative Context Enrichment:</strong> Downstream plugins, route functions, Server Components, and Server Functions receive the exact custom properties attached by upstream plugins.
                  </li>
                </ol>
              </div>

              <div className="space-y-2 mt-4 text-xs text-muted-foreground">
                <p className="font-semibold text-foreground text-sm">Recommended Layering Order:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Layer 1 (Node Infrastructure &amp; WebSockets):</strong> Plugins declaring <code>configureServer</code> (Socket.IO, <code>cors</code>, <code>/healthz</code>).</li>
                  <li><strong>Layer 2 (Security Headers &amp; Public Webhooks):</strong> Global headers (<code>CSP</code>, <code>X-Frame-Options</code>) and webhook endpoints returning early <code>Response</code> objects.</li>
                  <li><strong>Layer 3 (Session &amp; Tenant Resolution):</strong> Cookie/JWT decoders attaching <code>context.user</code> and <code>context.tenant</code>.</li>
                  <li><strong>Layer 4 (Route Guards &amp; Access Control):</strong> Plugins enforcing authorization on <code>context.req.path</code> and issuing redirects.</li>
                </ul>
              </div>
            </section>

            {/* Fault Isolation */}
            <section id="fault-isolation" className="mt-12 scroll-mt-20">
              <h2>11. Fault Isolation &amp; Error Handling</h2>
              <p>
                Dinou wraps both server-startup and per-request plugin hooks in isolated error boundaries:
              </p>
              <div className="grid gap-6 md:grid-cols-2 not-prose my-6">
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-semibold text-sm">
                      <Cpu className="h-4 w-4" />
                      <span>Per-Plugin Startup Isolation</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-xs text-muted-foreground leading-relaxed">
                    Each plugin&apos;s <code>configureServer</code> hook runs in its own isolated boundary. If one plugin throws during startup, Dinou logs an attributed diagnostic and continues registering all remaining plugins:
                    <code className="block mt-2 p-2 rounded bg-slate-100 dark:bg-slate-800 text-[11px] font-mono text-foreground">
                      [Dinou Plugin Error: &quot;my-plugin&quot; (configureServer)]: Error ...
                    </code>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-sm">
                      <ShieldCheck className="h-4 w-4" />
                      <span>Safe Runtime Fallback</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-xs text-muted-foreground leading-relaxed">
                    Unhandled exceptions thrown inside <code>onRequest</code> are logged with <code>[Dinou Plugin Error: &quot;name&quot;]:</code> and safely converted into a <code>500 Internal Server Error</code> HTTP response without crashing the worker or server process.
                  </CardContent>
                </Card>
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
