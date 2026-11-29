import path from "node:path";
import { sentryVitePlugin } from "@sentry/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Source maps are emitted and uploaded to Sentry only when the build supplies
// SENTRY_AUTH_TOKEN (the published Docker image does; dev and the source-archive
// build do not). Debug IDs tie each build's bundle to its own maps, so upload
// works regardless of release. Maps are deleted after upload so they never ship.
const sentryAuthToken = process.env.SENTRY_AUTH_TOKEN;
const sentryRelease = process.env.SENTRY_RELEASE;

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Must come after the other plugins so it sees the final bundle.
    sentryVitePlugin({
      org: "snapotter",
      // Web source maps upload to the browser project; api events live on "node".
      project: "web",
      authToken: sentryAuthToken,
      telemetry: false,
      disable: !sentryAuthToken,
      applicationKey: "snapotter-web",
      // Don't inject the release into the bundle; the SDK reads it explicitly
      // from VITE_SENTRY_RELEASE so there is a single source of truth.
      release: { name: sentryRelease, inject: false },
      sourcemaps: { filesToDeleteAfterUpload: ["./dist/**/*.map"] },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom"],
  },
  server: {
    host: true,
    port: Number(process.env.PORT) || 1351,
    proxy: {
      "/api": {
        target: process.env.VITE_API_URL || "http://127.0.0.1:13490",
        timeout: 300_000,
        proxyTimeout: 300_000,
      },
    },
  },
  // vite preview serves the production build for e2e runs; it needs the same
  // /api proxy the dev server has (the app always calls relative /api).
  preview: {
    host: true,
    port: Number(process.env.PORT) || 1351,
    proxy: {
      "/api": {
        target: process.env.VITE_API_URL || "http://127.0.0.1:13490",
        timeout: 300_000,
        proxyTimeout: 300_000,
      },
    },
  },
  build: {
    // Hidden source maps: generated for upload but not referenced from the
    // shipped JS, so browsers never fetch them. Off entirely when not uploading.
    sourcemap: sentryAuthToken ? "hidden" : false,
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          const norm = id.replace(/\\/g, "/");
          if (norm.includes("node_modules")) {
            if (norm.includes("react-dom") || norm.includes("react-router") || norm.includes("/react/")) {
              return "vendor-react";
            }
            if (norm.includes("framer-motion") || norm.includes("gsap")) {
              return "vendor-motion";
            }
            if (norm.includes("lucide-react")) {
              return "vendor-icons";
            }
            if (norm.includes("pdf-lib") || norm.includes("pdfjs-dist")) {
              return "vendor-pdf";
            }
            return undefined;
          }

          // App-internal large catalog & below-the-fold E-E-A-T chunking
          if (norm.includes("/src/i18n/dict/")) {
            if (norm.includes("/dict/ko/") || norm.includes("/dict/en/")) {
              return "i18n-core-dicts";
            }
            return "i18n-extra-dicts";
          }
          if (norm.includes("tools_config.json") || norm.includes("/src/lib/tools-config-bridge")) {
            return "tools-config-catalog";
          }
          if (norm.includes("/src/lib/tools_spec_registry")) {
            return "eeat-spec-registry";
          }
          if (
            norm.includes("/src/lib/i18n-tool-spec-overlay") ||
            norm.includes("/src/lib/custom-i18n") ||
            norm.includes("/src/data/tool_pro_tips_catalog")
          ) {
            return "eeat-spec-overlay";
          }
          if (norm.includes("/src/components/tools/eeat/humbleops_anchored/viewers/")) {
            return "eeat-humbleops-viewers";
          }
          if (norm.includes("/src/components/tools/eeat/")) {
            if (norm.includes("/eeat/Video")) return "eeat-showcases-video";
            if (norm.includes("/eeat/Pdf")) return "eeat-showcases-pdf";
            if (norm.includes("/eeat/Audio")) return "eeat-showcases-audio";
            if (norm.includes("ShowcaseStage")) return "eeat-showcases-misc";
          }
          return undefined;
        },
      },
    },
  },
});
