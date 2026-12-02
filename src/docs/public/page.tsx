import { Link } from "dinou";
import { TableOfContents } from "@/docs/components/table-of-contents";
import { DocsPager } from "@/docs/components/docs-pager";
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
import { Badge } from "@/docs/components/ui/badge";
import {
  FolderTree,
  Zap,
  ShieldCheck,
  ArrowRight,
  Layers,
  Globe,
} from "lucide-react";
import { CodeBlock } from "@/docs/components/code-block";

const tocItems = [
  { id: "overview", title: "1. Overview & Architecture", level: 2 },
  { id: "direct-copy", title: "Bypassing Bundlers (.dinou/dist3)", level: 3 },
  { id: "directory-structure", title: "Recommended Directory Structure", level: 3 },
  { id: "url-mapping", title: "2. URL Mapping & Multi-Runtime Serving", level: 2 },
  { id: "runtime-delivery", title: "Multi-Runtime Delivery & Cache-Control", level: 3 },
  { id: "common-use-cases", title: "3. Common Use Cases", level: 2 },
  { id: "favicons-icons", title: "Favicons & App Icons", level: 3 },
  { id: "seo-crawlers", title: "robots.txt & sitemap.xml", level: 3 },
  { id: "domain-verification", title: "Domain Verification & .well-known", level: 3 },
  { id: "og-social", title: "OpenGraph & Social Share Cards", level: 3 },
  { id: "public-vs-assets", title: "4. public/ vs Imported Assets", level: 2 },
];

export default function Page() {
  return (
    <div className="flex-1 flex flex-col xl:flex-row w-full max-w-[100vw]">
      <title>Public Directory | Dinou Docs</title>
      <meta
        name="description"
        content="Static asset delivery in Dinou. Learn how the public/ directory serves favicons, robots.txt, sitemaps, and domain verification files."
      />
      <link rel="canonical" href="https://dinou.dev/docs/public" />

      <main className="flex-1 py-6 lg:py-8 w-full min-w-0">
        <div className="container max-w-4xl px-4 md:px-6 mx-auto">
          {/* Header */}
          <div className="mb-8 space-y-4">
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="font-mono text-xs text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-900"
              >
                Static Assets
              </Badge>
              <Badge variant="outline" className="font-mono text-xs">
                Dinou Complete Guide
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                📂 Public Directory (<code>public/</code>)
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Static asset delivery in Dinou. Learn how the <code>public/</code> directory serves favicons,
              robots.txt, sitemaps, and domain verification files directly from <code>.dinou/dist3</code> without
              passing through bundlers.
            </p>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none w-full break-words">
            {/* ================================================================= */}
            {/* SECTION 1: OVERVIEW & ARCHITECTURE */}
            {/* ================================================================= */}
            <section id="overview" className="scroll-mt-20">
              <h2 className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <span>1. Overview &amp; Architecture</span>
                <span className="inline-flex items-center shrink-0 rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400 ring-1 ring-inset ring-emerald-500/20">
                  Static Filesystem
                </span>
              </h2>
              <p>
                Dinou provides a dedicated <code>public/</code> folder located at the root of your project
                (parallel to <code>src/</code> and <code>package.json</code>). This directory is the single home
                for all static files that must be accessible at fixed, unhashed URLs on the root path (<code>/</code>).
              </p>

              <section id="direct-copy" className="scroll-mt-20 mt-8">
                <h3>Bypassing Bundlers (Direct Copy to <code>.dinou/dist3</code>)</h3>
                <p>
                  Unlike application code, stylesheets, or imported media which are parsed and bundled by Webpack,
                  Rollup, or Esbuild, files placed in <code>public/</code> <strong>completely bypass the bundler pipeline</strong>:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose my-6 min-w-0">
                  <Card className="border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 min-w-0">
                    <CardHeader>
                      <div className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-300">
                        <Zap className="h-5 w-5 text-slate-500" />
                        <span>
                          Development Mode (<code>dinou dev</code>)
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground space-y-2">
                      <p>
                        Dinou&apos;s dev server intercepts static file requests matching paths in <code>public/</code> and
                        streams them instantly from disk with zero build step, hot-reloading, or cache latency.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-emerald-500/20 bg-emerald-50/30 dark:bg-emerald-950/10 min-w-0">
                    <CardHeader>
                      <div className="flex items-center gap-2 font-semibold text-emerald-600 dark:text-emerald-400">
                        <FolderTree className="h-5 w-5 text-emerald-500" />
                        <span>
                          Production Build (<code>dinou build</code>)
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground space-y-2">
                      <p>
                        During the build process (across Esbuild, Rollup, and Webpack), Dinou executes a direct recursive
                        copy from <code>./public</code> into <code className="font-mono text-xs">.dinou/dist3</code>,
                        preserving nested subdirectories and <code>.well-known/</code> files with accurate{" "}
                        <code>Content-Type</code> and <code>Cache-Control</code> headers.
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <div className="border border-border rounded-lg p-5 bg-card not-prose my-6">
                  <div className="flex items-center gap-2 font-semibold text-sm mb-3">
                    <Layers className="h-5 w-5 text-primary" />
                    <span>The Dinou Static Asset Pipeline Flow</span>
                  </div>
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono">
                    <div className="p-3 rounded bg-muted border text-center w-full md:w-auto flex-1">
                      <div className="font-bold text-foreground">./public/</div>
                      <div className="text-muted-foreground text-[11px] mt-1">robots.txt, favicon.ico, images/</div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 hidden md:block" />
                    <div className="p-3 rounded bg-amber-500/10 border border-amber-500/20 text-center w-full md:w-auto flex-1">
                      <div className="font-bold text-amber-700 dark:text-amber-400">Direct Copy (No Bundler)</div>
                      <div className="text-muted-foreground text-[11px] mt-1">Zero AST parse, no hash renaming</div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 hidden md:block" />
                    <div className="p-3 rounded bg-emerald-500/10 border border-emerald-500/20 text-center w-full md:w-auto flex-1">
                      <div className="font-bold text-emerald-700 dark:text-emerald-400">.dinou/dist3/</div>
                      <div className="text-muted-foreground text-[11px] mt-1">Served at root URL path (/)</div>
                    </div>
                  </div>
                </div>

                <Alert className="not-prose mt-4">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  <AlertTitle>Why Bypassing the Bundler Matters</AlertTitle>
                  <AlertDescription className="text-xs space-y-1 mt-1">
                    <p>
                      Third-party crawlers, browsers, and verification bots require exact, unchanging file paths like{" "}
                      <code>/robots.txt</code>, <code>/favicon.ico</code>, or <code>/google12345.html</code>. If these passed through a bundler,
                      they would be renamed with content hashes (e.g. <code>robots.a7b9c.txt</code>) or inlined as data URIs, breaking external protocol compliance.
                    </p>
                  </AlertDescription>
                </Alert>
              </section>

              <section id="directory-structure" className="scroll-mt-20 mt-8">
                <h3>Recommended Directory Structure</h3>
                <p>
                  Here is the standard layout of a production Dinou project using the <code>public/</code> folder:
                </p>
                <CodeBlock
                  language="bash"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
                  {`my-dinou-app/
├── public/
│   ├── favicon.ico                 # Legacy & fallback browser favicon
│   ├── favicon-16x16.png           # Small tab icon
│   ├── favicon-32x32.png           # Standard tab icon
│   ├── apple-touch-icon.png        # iOS home screen bookmark icon (180x180)
│   ├── site.webmanifest            # Progressive Web App (PWA) manifest
│   ├── robots.txt                  # Web crawler instructions
│   ├── sitemap.xml                 # Search engine sitemap index
│   ├── googlea1b2c3d4e5f6.html     # Google Search Console domain verification
│   ├── .well-known/                # Mobile app links & security metadata
│   │   ├── assetlinks.json         # Android App Links
│   │   └── apple-app-site-association # iOS Universal Links
│   └── images/
│       ├── og-image.png            # OpenGraph / Twitter social card
│       └── logo-transparent.png    # Unbundled high-res brand marks
├── src/
│   ├── layout.tsx                  # Root HTML shell linking public assets
│   └── page.tsx                    # Root route (/)
├── dinou.config.ts
└── package.json`}
                </CodeBlock>
              </section>
            </section>

            {/* ================================================================= */}
            {/* SECTION 2: URL MAPPING & SERVING */}
            {/* ================================================================= */}
            <section id="url-mapping" className="scroll-mt-20 mt-12 pt-8 border-t">
              <h2 className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <span>2. URL Mapping &amp; Multi-Runtime Serving</span>
                <span className="inline-flex items-center shrink-0 rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300 ring-1 ring-inset ring-slate-200 dark:ring-slate-700">
                  Zero-RSC Fast Path
                </span>
              </h2>
              <p>
                Every file and nested folder inside <code>public/</code> is served directly from the root URL (<code>/</code>).{" "}
                <strong>You must never include <code>/public/</code> in the URL path</strong>. URL-encoded filenames
                (such as spaces in <code>/docs/brochure%202026.pdf</code>) are automatically decoded and confined safely
                within the static root.
              </p>

              <div className="not-prose overflow-x-auto rounded-lg border border-border my-4 w-full min-w-0">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted text-muted-foreground font-medium">
                    <tr>
                      <th className="p-4">Filesystem Path</th>
                      <th className="p-4">Public URL Path</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    <tr>
                      <td className="p-4 font-mono text-xs">public/favicon.ico</td>
                      <td className="p-4 font-mono text-xs text-primary font-semibold">/favicon.ico</td>
                      <td className="p-4 text-xs font-medium text-emerald-600 dark:text-emerald-400">✓ Correct</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-mono text-xs">public/robots.txt</td>
                      <td className="p-4 font-mono text-xs text-primary font-semibold">/robots.txt</td>
                      <td className="p-4 text-xs font-medium text-emerald-600 dark:text-emerald-400">✓ Correct</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-mono text-xs">public/images/og-image.png</td>
                      <td className="p-4 font-mono text-xs text-primary font-semibold">/images/og-image.png</td>
                      <td className="p-4 text-xs font-medium text-emerald-600 dark:text-emerald-400">✓ Correct</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-mono text-xs">public/.well-known/assetlinks.json</td>
                      <td className="p-4 font-mono text-xs text-primary font-semibold">/.well-known/assetlinks.json</td>
                      <td className="p-4 text-xs font-medium text-emerald-600 dark:text-emerald-400">✓ Correct</td>
                    </tr>
                    <tr className="bg-rose-500/5">
                      <td className="p-4 font-mono text-xs text-muted-foreground">public/favicon.ico</td>
                      <td className="p-4 font-mono text-xs text-rose-600 dark:text-rose-400 line-through">/public/favicon.ico</td>
                      <td className="p-4 text-xs font-medium text-rose-600 dark:text-rose-400">✗ 404 Not Found</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <section id="runtime-delivery" className="scroll-mt-20 mt-8">
                <h3>Multi-Runtime Delivery &amp; <code>Cache-Control</code> Policy</h3>
                <p>
                  In production, Dinou intercepts <code>GET</code> and <code>HEAD</code> static asset requests{" "}
                  <strong>before</strong> invoking the React Server Components engine across every deployment target
                  (see <Link href="/docs/deployment" className="font-medium underline underline-offset-4">Deployment</Link>):
                </p>
                <ul>
                  <li>
                    <strong>Node.js:</strong> Streamed directly from <code>.dinou/dist3</code> via zero-copy{" "}
                    <code>Readable.toWeb(fs.createReadStream(...))</code> with full HTTP byte-range support (
                    <code>Accept-Ranges: bytes</code> / <code>206 Partial Content</code> for video, audio, and PDFs).
                  </li>
                  <li>
                    <strong>Bun:</strong> Served via kernel-level zero-copy <code>Bun.file()</code> (including byte-range
                    slicing via <code>file.slice(...)</code>).
                  </li>
                  <li>
                    <strong>Deno:</strong> Delivered directly from <code>.dinou/dist3</code> inside{" "}
                    <code>Deno.serve</code> with full HTTP byte-range support.
                  </li>
                  <li>
                    <strong>Cloudflare Workers:</strong> Copied cleanly into <code>.dinou/cloudflare/assets</code> and
                    served at the edge through the <code>env.ASSETS</code> static binding (including{" "}
                    <code>/.well-known/*</code>, <code>/sitemap.xml</code>, standalone verification{" "}
                    <code>.html</code> files, PDFs, and media) without waking the RSC renderer, while internal SSG/ISR
                    cache files remain isolated inside <code>.dinou/cloudflare/assets/__dinou_dist2</code>.
                  </li>
                  <li>
                    <strong>Netlify (Functions v2):</strong> Published directly from <code>.dinou/dist3</code> to
                    Netlify&apos;s global edge CDN (<code>publish = &quot;.dinou/dist3&quot;</code>). Dinou&apos;s
                    serverless handler sets <code>preferStatic: true</code>, so static assets in <code>public/</code>{" "}
                    and hashed chunks are served straight from the edge without invoking the SSR function.
                  </li>
                  <li>
                    <strong>Static Export (<code>dinou export-static</code>):</strong> Copies <code>public/</code> assets
                    and hashed client bundles from <code>.dinou/dist3</code> alongside pre-rendered SSG{" "}
                    <code>index.html</code>, <code>page.rsc</code>, and <code>layout.rsc</code> files from{" "}
                    <code>.dinou/dist2</code> into <code>out/</code> for full client-side SPA navigation on pure static
                    hosts, while automatically excluding internal ISR/PPR/Slot cache metadata.
                  </li>
                </ul>

                <Alert className="not-prose mt-4">
                  <Globe className="h-4 w-4 text-blue-500" />
                  <AlertTitle>Smart Cache-Control, Automatic ETag (304) &amp; Path Hardening</AlertTitle>
                  <AlertDescription className="text-xs space-y-1.5 mt-1">
                    <p>
                      Because files in <code>public/</code> have fixed, unhashed filenames, Dinou serves them with{" "}
                      <code>Cache-Control: public, max-age=0, must-revalidate</code> so updates to{" "}
                      <code>/sitemap.xml</code>, <code>/robots.txt</code>, or <code>/images/og-image.png</code> take
                      effect immediately on redeploy. To avoid re-downloading unchanged files on every visit, Dinou&apos;s
                      Node.js, Bun, and Deno servers also attach a lightweight <strong><code>ETag</code></strong>{" "}
                      (a tiny version fingerprint built from file size and modification time, <code>W/&quot;size-mtime&quot;</code>).
                      On repeat visits, the browser sends that fingerprint back in <code>If-None-Match</code> asking{" "}
                      <em>&quot;has this file changed?&quot;</em>—if not, Dinou replies{" "}
                      <strong><code>304 Not Modified</code></strong> with 0 body bytes so the browser reuses its local
                      copy instantly without downloading the file again. Content-hashed build outputs (<code>/assets/*</code>{" "}
                      and hashed bundler chunks) receive <code>Cache-Control: public, max-age=31536000, immutable</code>{" "}
                      (plus <code>ETag</code>), letting browsers cache them for a full year with zero revalidation roundtrips.
                    </p>
                    <p>
                      Server bundles and internal build manifests are physically isolated in <code>.dinou/dist1</code>{" "}
                      so <code>.dinou/dist3</code> remains a pure public static webroot (meaning you can also place a
                      PWA <code>public/manifest.json</code> in <code>public/</code> without naming conflicts). Hidden
                      dotfiles (such as <code>.env</code> or <code>.git</code>), sensitive env filenames anywhere in{" "}
                      <code>public/</code> (<code>*.env</code>, <code>.env*</code>, <code>.env~</code>, uppercase{" "}
                      <code>.ENV</code>, even inside <code>public/.well-known/</code>), multi-layer encoded traversal,
                      null-byte/semicolon probes (<code>%252e%252e</code>, <code>%255c</code>, <code>%00</code>,{" "}
                      <code>;</code>), and symlink escapes outside the static webroot (verified via{" "}
                      <code>fs.realpathSync()</code>) are strictly blocked from build copies and public HTTP access,
                      while RFC 8615 <code>/.well-known/*</code> routes remain publicly reachable.
                    </p>
                  </AlertDescription>
                </Alert>
              </section>
            </section>

            {/* ================================================================= */}
            {/* SECTION 3: COMMON USE CASES */}
            {/* ================================================================= */}
            <section id="common-use-cases" className="scroll-mt-20 mt-12 pt-8 border-t">
              <h2 className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <span>3. Common Use Cases</span>
                <span className="inline-flex items-center shrink-0 rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400 ring-1 ring-inset ring-emerald-500/20">
                  Guides
                </span>
              </h2>

              {/* 3.1 Favicons & Icons */}
              <section id="favicons-icons" className="scroll-mt-20">
                <h3>Favicons &amp; App Icons</h3>
                <p>
                  To provide branding across desktop browsers, mobile devices, and PWA home-screen bookmarks:
                </p>
                <ol className="list-decimal pl-5 space-y-2">
                  <li>
                    Generate your icon bundle using a standard tool (like <a href="https://favicon.io" target="_blank" rel="noreferrer" className="underline font-medium">favicon.io</a> or RealFaviconGenerator).
                  </li>
                  <li>
                    Place the generated icon files directly in <code>public/</code>.
                  </li>
                  <li>
                    Reference them in your Root Layout (<code>src/layout.tsx</code>) inside the <code>&lt;head&gt;</code> element
                    (alongside your global stylesheet—see{" "}
                    <Link href="/docs/styles" className="font-medium underline underline-offset-4">Styles</Link>):
                  </li>
                </ol>

                <CodeBlock
                  language="tsx"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
                  {`// src/layout.tsx
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>My Dinou Application</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        
        {/* Favicon & Multi-Resolution App Icons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        
        {/* Global Styles */}
        <link href="/styles.css" rel="stylesheet" precedence="default" />
      </head>
      <body>{children}</body>
    </html>
  );
}`}
                </CodeBlock>
              </section>

              {/* 3.2 robots.txt & sitemap.xml */}
              <section id="seo-crawlers" className="scroll-mt-20 mt-8">
                <h3><code>robots.txt</code> &amp; <code>sitemap.xml</code> (SEO)</h3>
                <p>
                  Search engine bots like Googlebot expect crawler instructions and sitemaps at standard URLs.
                  Create <code>public/robots.txt</code>:
                </p>
                <CodeBlock
                  language="txt"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
                  {`# public/robots.txt
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/private/

# Sitemap location
Sitemap: https://mydinouapp.com/sitemap.xml`}
                </CodeBlock>
                <p className="mt-3">
                  And create your static sitemap index at <code>public/sitemap.xml</code>:
                </p>
                <CodeBlock
                  language="xml"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
                  {`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://mydinouapp.com/</loc>
    <lastmod>2026-10-01</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://mydinouapp.com/docs</loc>
    <lastmod>2026-10-01</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`}
                </CodeBlock>
              </section>

              {/* 3.3 Domain Verification & .well-known */}
              <section id="domain-verification" className="scroll-mt-20 mt-8">
                <h3>Domain Verification &amp; <code>.well-known</code></h3>
                <p>
                  Domain ownership verification files (Google Search Console, Apple Pay, Pinterest, Bing) can be dropped straight into <code>public/</code>:
                </p>
                <CodeBlock
                  language="bash"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
                  {`# Google Search Console verification:
# Placed in: public/google1a2b3c4d5e6f.html
# Accessible at: https://mydinouapp.com/google1a2b3c4d5e6f.html`}
                </CodeBlock>

                <p className="mt-4">
                  For mobile deep-linking protocols (Universal Links on iOS and App Links on Android), create a{" "}
                  <code>.well-known</code> directory inside <code>public/</code>. Dinou automatically serves extensionless{" "}
                  <code>apple-app-site-association</code> files with <code>Content-Type: application/json; charset=utf-8</code>{" "}
                  as required by Apple&apos;s Universal Links specification:
                </p>
                <CodeBlock
                  language="bash"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
                  {`# Apple Universal Links:
public/.well-known/apple-app-site-association -> https://mydinouapp.com/.well-known/apple-app-site-association

# Android App Links:
public/.well-known/assetlinks.json -> https://mydinouapp.com/.well-known/assetlinks.json`}
                </CodeBlock>
              </section>

              {/* 3.4 OpenGraph & Social Media */}
              <section id="og-social" className="scroll-mt-20 mt-8">
                <h3>OpenGraph &amp; Social Share Cards</h3>
                <p>
                  Social platforms (Twitter/X, LinkedIn, Discord, Facebook) scrape static images when links to your site are shared.
                  Store your social preview cards in <code>public/images/</code> and link them in your HTML <code>&lt;head&gt;</code>:
                </p>
                <CodeBlock
                  language="tsx"
                  containerClassName="w-full overflow-hidden rounded-lg"
                >
                  {`// Inside your root layout <head>
<meta property="og:title" content="Dinou - High Performance Full-Stack Framework" />
<meta property="og:description" content="Next-generation React framework with 3D micro-segmentation and in-process execution." />
<meta property="og:image" content="https://mydinouapp.com/images/og-image.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />

<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="https://mydinouapp.com/images/og-image.png" />`}
                </CodeBlock>
              </section>
            </section>

            {/* ================================================================= */}
            {/* SECTION 4: PUBLIC VS IMPORTED ASSETS */}
            {/* ================================================================= */}
            <section id="public-vs-assets" className="scroll-mt-20 mt-12 pt-8 border-t">
              <h2 className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <span>4. <code>public/</code> vs. Imported Assets (<code>src/</code>)</span>
                <span className="inline-flex items-center shrink-0 rounded-md bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400 ring-1 ring-inset ring-amber-500/20">
                  Architecture Comparison
                </span>
              </h2>
              <p>
                Dinou provides two distinct mechanisms for handling assets: unbundled static files in <code>public/</code>{" "}
                and bundler-imported modules in{" "}
                <Link href="/docs/assets" className="font-medium underline underline-offset-4">Imported Assets (<code>src/</code>)</Link>.
                Choose the right pattern for your use case:
              </p>

              <div className="not-prose overflow-x-auto rounded-lg border border-border my-6 w-full min-w-0">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted text-muted-foreground font-medium">
                    <tr>
                      <th className="p-4">Feature</th>
                      <th className="p-4">Static Directory (<code>public/</code>)</th>
                      <th className="p-4">Imported Assets (<code>src/</code>)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    <tr>
                      <td className="p-4 font-semibold text-xs">Filesystem Location</td>
                      <td className="p-4 font-mono text-xs"><code>./public/**/*</code></td>
                      <td className="p-4 font-mono text-xs"><code>./src/**/*</code></td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-xs">Bundler Processing</td>
                      <td className="p-4 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                        None (Bypasses bundlers entirely)
                      </td>
                      <td className="p-4 text-xs font-medium text-slate-700 dark:text-slate-300">
                        Processed by Esbuild, Rollup, or Webpack
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-xs">Production Destination</td>
                      <td className="p-4 font-mono text-xs"><code>.dinou/dist3/**/*</code></td>
                      <td className="p-4 font-mono text-xs"><code>.dinou/dist3/assets/*</code></td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-xs">URL Path &amp; Naming</td>
                      <td className="p-4 text-xs">
                        <strong>Fixed, exact filename</strong> (e.g. <code>/favicon.ico</code>)
                      </td>
                      <td className="p-4 text-xs">
                        <strong>Hashed filename</strong> (e.g. <code>/assets/hero-a9f2bc14.png</code>)
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-xs">Default <code>Cache-Control</code></td>
                      <td className="p-4 font-mono text-xs">
                        <code>public, max-age=0, must-revalidate</code>
                      </td>
                      <td className="p-4 font-mono text-xs">
                        <code>public, max-age=31536000, immutable</code>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-xs">Referencing Syntax</td>
                      <td className="p-4 font-mono text-xs"><code>&lt;img src=&quot;/images/hero.png&quot; /&gt;</code></td>
                      <td className="p-4 font-mono text-xs space-y-1">
                        <div><code>import hero from &quot;./hero.png&quot;;</code></div>
                        <div><code>&lt;img src={"{hero}"} /&gt;</code></div>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-xs">Best For</td>
                      <td className="p-4 text-xs">
                        Favicons, robots.txt, sitemaps, verification files, PDFs, OpenGraph cards
                      </td>
                      <td className="p-4 text-xs">
                        Component UI icons, bundled CSS background images, media imported in JS/TSX
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Alert className="not-prose my-6 border-amber-500/20 bg-amber-50/40 dark:bg-amber-950/20">
                <ShieldCheck className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <AlertTitle className="text-sm font-semibold">
                  Precedence Rule for <code>public/styles.css</code>
                </AlertTitle>
                <AlertDescription className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  If your project imports <strong>no CSS files</strong> inside{" "}
                  <code>src/</code>, placing a static <code>public/styles.css</code>{" "}
                  serves it directly at <code>/styles.css</code>. Whenever any{" "}
                  <code>.css</code> or <code>.module.css</code> file is imported in{" "}
                  <code>src/</code>, Dinou&apos;s{" "}
                  <Link
                    href="/docs/styles#linking-stylesheet"
                    className="font-medium underline underline-offset-4"
                  >
                    compiled stylesheet bundle
                  </Link>{" "}
                  takes precedence at <code>/styles.css</code> across both{" "}
                  <code>dinou dev</code> and <code>dinou build</code>, ignoring root{" "}
                  <code>public/styles.css</code> with a warning (rename static files
                  in <code>public/</code> to e.g. <code>public/custom.css</code>).
                </AlertDescription>
              </Alert>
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
