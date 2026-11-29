// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { Plugin } from "vite";

function reviewOverlayPlugin(): Plugin {
  const enabled = process.env.GOODWORKS_REVIEW_OVERLAY === "1";
  return {
    name: "goodworks-review-overlay",
    apply: "serve",
    transformIndexHtml(html) {
      if (!enabled) return html;
      return html.replace(
        "</body>",
        '<script type="module" src="/tools/ui-review-overlay/review-overlay.js"></script></body>',
      );
    },
    transform(code, id) {
      if (!enabled || !id.replaceAll("\\", "/").split("?")[0].endsWith("/src/routes/__root.tsx")) return null;
      return `${code}\nif (import.meta.env.DEV && !import.meta.env.SSR) { void import("/tools/ui-review-overlay/review-overlay.js"); }`;
    },
  };
}

export default defineConfig({
  plugins: [reviewOverlayPlugin()],
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    prerender: {
      enabled: true,
      autoStaticPathsDiscovery: true,
      crawlLinks: true,
      failOnError: true,
    },
    server: { entry: "server" },
  },
});
