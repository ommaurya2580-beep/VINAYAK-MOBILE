import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "vinayak-mobile",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-25",
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        id: "e34e8439-e3e6-4378-9521-e80ccff758a0",
        name: "vinayak-mobile-db",
      }),
    },
  }),
});
