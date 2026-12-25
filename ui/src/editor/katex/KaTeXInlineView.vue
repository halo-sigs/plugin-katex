<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { nodeViewProps, NodeViewWrapper } from "@halo-dev/richtext-editor";
import { VPopover } from "@halo-dev/components";
import { renderKatex } from "./render-katex";

const props = defineProps(nodeViewProps);

const content = computed(() => {
  return props.node.attrs.content || "";
});

const renderedKatex = computed(() => {
  if (!content.value) {
    return "";
  }
  return renderKatex(content.value, true);
});

const showEditor = ref(false);

onMounted(() => {
  showEditor.value = props.node.attrs.editMode;
});

function onEditorChange(value: string) {
  props.updateAttributes({ content: value });
}
</script>
<template>
  <node-view-wrapper
    class="katex-inline-container"
    as="span"
    contenteditable="false"
    :class="{ 'katex-node-view-selected': props.selected }"
  >
    <VPopover
      v-model:open="showEditor"
      placement="bottom"
      :offset="12"
      content-class="!p-0"
    >
      <div class="katex-node-view-content-wrapper">
        <span
          v-if="node.attrs.content"
          contenteditable="false"
          v-html="renderedKatex"
        ></span>
        <span v-else> 添加LaTeX公式 </span>
      </div>
      <template #content>
        <div class="katex-inline-view-code">
          <VCodemirror
            :model-value="content"
            height="180px"
            @change="onEditorChange"
          />
        </div>
      </template>
    </VPopover>
  </node-view-wrapper>
</template>
<style>
@layer halo-plugins.plugin-katex.components {
  .katex-inline-container {
    cursor: pointer;
    padding: 0 var(--ui-control-gap-xs);
    transition: background 0.2s;
    display: inline-block;
  }

  .katex-node-view-content-wrapper {
    background: var(--ui-color-surface-subtle);
    display: inline-block;
    padding: var(--ui-control-gap-xs);
    border-radius: var(--ui-radius-sm);
  }

  .katex-node-view-content-wrapper:hover {
    background: var(--ui-color-surface-hover);
  }

  .katex-node-view-selected .katex-node-view-content-wrapper,
  .katex-node-view-selected .katex-node-view-content-wrapper:hover {
    background: var(--ui-color-surface-selected);
  }

  .katex-inline-view-code {
    width: min(18rem, calc(100vw - 2rem));
  }
}
</style>
