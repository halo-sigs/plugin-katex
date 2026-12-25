import { cpSync, mkdirSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath, URL } from "node:url";
import { viteConfig } from "@halo-dev/ui-plugin-bundler-kit/vite";
import Icons from "unplugin-icons/vite";
import type { Plugin } from "vite";

const katexDist = fileURLToPath(
  new URL("./node_modules/katex/dist", import.meta.url),
);

function copyKatexAssets(): Plugin {
  return {
    name: "plugin-katex:copy-katex-assets",
    apply: "build",
    writeBundle(options) {
      if (!options.dir) {
        return;
      }
      const staticDir = resolve(options.dir, "..", "static");
      mkdirSync(staticDir, { recursive: true });
      for (const entry of readdirSync(katexDist)) {
        cpSync(join(katexDist, entry), join(staticDir, entry), {
          recursive: true,
        });
      }
    },
  };
}

export default viteConfig({
  vite: {
    plugins: [Icons({ compiler: "vue3" }), copyKatexAssets()],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  },
});
