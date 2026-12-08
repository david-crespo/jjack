import { defineConfig } from "tsdown"

export default defineConfig({
  // The CLI, and the library with its types
  entry: { jjack: "jjack.ts", index: "src/index.ts" },
  outDir: "dist",
  clean: false,
  dts: { entry: "src/index.ts" },
  outExtensions: () => ({ js: ".js" }),
  // The build fails if it bundles any package but commander and its typed
  // wrapper, or if the output imports any package (Node built-ins are fine)
  deps: {
    onlyBundle: ["commander", "@commander-js/extra-typings"],
    onlyImport: [],
  },
})
