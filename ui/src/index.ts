import { definePlugin } from "@halo-dev/ui-shared";
import "./styles/index.css";

export default definePlugin({
  components: {},
  routes: [],
  extensionPoints: {
    "default:editor:extension:create": async () => {
      const { ExtensionKatexBlock, ExtensionKatexInline } =
        await import("./editor/katex");
      return [ExtensionKatexBlock, ExtensionKatexInline];
    },
  },
});
