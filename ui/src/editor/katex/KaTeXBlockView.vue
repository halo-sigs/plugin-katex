<script lang="ts" setup>
import { NodeViewWrapper, nodeViewProps } from "@halo-dev/richtext-editor";
import { VButton } from "@halo-dev/components";
import { computed, watch } from "vue";
import IcOutlineTipsAndUpdates from "~icons/ic/outline-tips-and-updates";
import IcOutlineFullscreen from "~icons/ic/outline-fullscreen";
import IcOutlineFullscreenExit from "~icons/ic/outline-fullscreen-exit";
import { ref } from "vue";
import { useMagicKeys } from "@vueuse/core";
import { renderKatex } from "./render-katex";

const props = defineProps(nodeViewProps);

const content = computed(() => {
  return props.node.attrs.content || "";
});

const renderedKatex = computed(() => {
  if (!content.value) {
    return "";
  }
  return renderKatex(content.value, false);
});

const fullscreen = ref(false);

const { escape } = useMagicKeys();

watch(
  () => escape?.value,
  (value) => {
    if (value && fullscreen.value) {
      fullscreen.value = false;
    }
  },
);

function onEditorChange(value: string) {
  props.updateAttributes({ content: value });
}
</script>

<template>
  <node-view-wrapper
    class="katex-block-container"
    :class="{ 'katex-block-fullscreen': fullscreen }"
    as="div"
  >
    <div class="katex-block-nav">
      <div class="katex-block-nav-start">
        <div>KaTeX 公式</div>
        <VButton
          as="a"
          href="https://katex.org/"
          target="_blank"
          rel="noopener noreferrer"
          label="查阅 KaTeX 的文档"
          color="neutral"
          variant="ghost"
          size="sm"
          shape="circle"
        >
          <template #icon>
            <IcOutlineTipsAndUpdates />
          </template>
        </VButton>
      </div>
      <div class="katex-block-nav-end">
        <VButton
          :label="fullscreen ? '退出全屏' : '全屏'"
          color="neutral"
          variant="ghost"
          size="sm"
          shape="circle"
          @click="fullscreen = !fullscreen"
        >
          <template #icon>
            <IcOutlineFullscreenExit v-if="fullscreen" />
            <IcOutlineFullscreen v-else />
          </template>
        </VButton>
      </div>
    </div>
    <div class="katex-block-editor-panel">
      <div class="katex-block-code">
        <VCodemirror
          :model-value="content"
          height="100%"
          @change="onEditorChange"
        />
      </div>
      <div
        ref="previewRef"
        class="katex-block-preview"
        v-html="renderedKatex"
      ></div>
    </div>
  </node-view-wrapper>
</template>

<style scoped>
@layer halo-plugins.plugin-katex.components {
  .katex-block-container {
    display: flex;
    flex-direction: column;
    border: 1px solid var(--ui-color-border);
    border-radius: var(--ui-radius-md);
    overflow: hidden;
    margin-top: 0.75em;
    background: var(--ui-color-surface);
    color: var(--ui-color-foreground);
  }

  .katex-block-nav {
    border-bottom: 1px solid var(--ui-color-border);
    display: flex;
    padding: var(--ui-control-gap-sm) var(--ui-control-padding-x-sm);
    align-items: center;
    gap: var(--ui-control-gap-sm);
    position: sticky;
    top: 0;
    z-index: 1;
    background: var(--ui-color-surface);
  }

  .katex-block-nav-start {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: var(--ui-control-gap-sm);
    font-size: var(--ui-control-font-size-sm);
  }

  .katex-block-nav-end {
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }

  .katex-block-editor-panel {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    width: 100%;
    height: 100%;
    overflow: auto;
  }

  .katex-block-code {
    min-width: 0;
    height: 100%;
    border-right: 1px solid var(--ui-color-border);
  }

  .katex-block-preview {
    min-width: 0;
    padding: var(--ui-control-gap-sm);
    height: 100%;
    overflow: auto;
    text-align: center;
  }

  .katex-block-fullscreen {
    position: fixed;
    inset: 0;
    z-index: 9999;
    width: 100%;
    height: 100%;
    background: var(--ui-color-background);
    margin-top: 0;
  }

  @media (max-width: 640px) {
    .katex-block-editor-panel {
      grid-template-columns: minmax(0, 1fr);
    }

    .katex-block-code {
      border-right: none;
      border-bottom: 1px solid var(--ui-color-border);
    }
  }
}
</style>
