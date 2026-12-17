"use client";

import { CodeBlock } from "@/docs/components/code-block";
import { Globe, ShieldCheck, Code2 } from "lucide-react";

export function GetEffectiveHostSection() {
  return (
    <section id="geteffectivehost" className="scroll-mt-20 mt-12 pt-8 border-t">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="m-0">
          <code>getEffectiveHost()</code>
        </h3>
        <span className="inline-flex items-center rounded-md bg-purple-500/10 px-2 py-0.5 text-xs font-medium text-purple-600 dark:text-purple-400 ring-1 ring-inset ring-purple-500/20">
          Proxy-Safe Host Helper
        </span>
        <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-mono font-medium text-muted-foreground ring-1 ring-inset ring-border">
          dinou/config &bull; dinou/server
        </span>
      </div>

      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
        Returns the normalized lowercase hostname for an incoming HTTP request across all 5 runtimes (Node.js, Bun, Deno, Cloudflare Workers, and Netlify Functions). Designed specifically for multi-tenant host routing with <code>context.rewrite()</code>: it reads <code>X-Forwarded-Host</code> <strong>only</strong> when <code>security.trustProxy === true</code> (or <code>DINOU_TRUST_PROXY=true</code>), preventing untrusted clients from spoofing tenant hostnames.
      </p>

      {/* Signature & Parameters */}
      <div className="not-prose my-4">
        <CodeBlock language="typescript" containerClassName="w-full overflow-hidden rounded-lg">
{`import { getEffectiveHost, type EffectiveHostOptions } from "dinou/config";
// Also exported identically from "dinou/server"

function getEffectiveHost(
  request: Request | null | undefined,
  context?: RequestContextStore,
  options?: {
    /** Include ":port" in the returned host string (default: false -> hostname only). */
    includePort?: boolean;
    /** Optional explicit DinouConfig to read security.trustProxy from. */
    config?: DinouConfig;
  }
): string;`}
        </CodeBlock>
      </div>

      <div className="grid md:grid-cols-2 gap-4 my-4 not-prose text-xs">
        <div className="p-4 rounded-lg bg-card border border-border space-y-2">
          <div className="font-semibold text-foreground flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span>Anti-Spoofing Precedence</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            When <code>security.trustProxy</code> is <code>false</code> (the default), <code>X-Forwarded-Host</code> is completely ignored and the hostname is extracted from <code>Host</code> / <code>request.url</code>. When <code>trustProxy: true</code> (behind Nginx, Cloudflare, Caddy, Traefik, or AWS ALB), the first comma-separated value of <code>X-Forwarded-Host</code> is honored.
          </p>
        </div>

        <div className="p-4 rounded-lg bg-card border border-border space-y-2">
          <div className="font-semibold text-foreground flex items-center gap-1.5">
            <Globe className="h-4 w-4 text-purple-500" />
            <span>Edge-Safe &amp; Multi-Tenant Ready</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Zero Node built-in dependencies (safe on Cloudflare Workers &amp; Deno Deploy). Strips ports by default so <code>taller-norte.localhost:3000</code> normalizes cleanly to <code>&quot;taller-norte.localhost&quot;</code>; pass <code>&#123; includePort: true &#125;</code> if you need the port suffix preserved.
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-2 not-prose">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
          <Code2 className="h-4 w-4 text-purple-500" />
          <span>Example: Pairing <code>getEffectiveHost()</code> with <code>context.rewrite()</code></span>
        </div>
        <CodeBlock language="typescript" containerClassName="w-full overflow-hidden rounded-lg">
{`// dinou.config.ts
import { defineConfig, getEffectiveHost } from "dinou/config";

export default defineConfig({
  plugins: [
    {
      name: "tenant-domains",
      onRequest(request, context) {
        const host = getEffectiveHost(request, context);
        if (!host.endsWith(".myapp.com")) return;

        const slug = host.slice(0, -".myapp.com".length);
        context.tenant = { slug, host };

        if (context.req.path === "/") {
          context.rewrite(\`/storefront/\${slug}\`);
        } else if (!context.req.path.startsWith("/storefront/")) {
          context.rewrite(\`/storefront/\${slug}\${context.req.path}\`);
        }
      },
    },
  ],
});`}
        </CodeBlock>
      </div>
    </section>
  );
}
