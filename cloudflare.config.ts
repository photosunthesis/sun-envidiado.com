import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "personal-website-astro",
    compatibilityDate: "2026-01-27",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "@astrojs/cloudflare/entrypoints/server",
    env: {
      RESEND_API_KEY: bindings.secret(),
      JWT_SECRET: bindings.secret(),
      BLOG_SEGMENT_ID: bindings.secret(),
      PUBLIC_SITE_URL: bindings.text("https://sun-envidiado.com"),
      SESSION: bindings.kv({ id: "eb1ef060c0744a499791c75f6f483537" }),
    },
    observability: {
      enabled: false,
      headSamplingRate: 1,
      logs: {
        enabled: true,
        headSamplingRate: 1,
        persist: true,
        invocationLogs: true,
      },
      traces: {
        enabled: false,
        persist: true,
        headSamplingRate: 1,
      },
    },
  },
});
