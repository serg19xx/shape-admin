<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Icon } from '@iconify/vue'

const { t } = useI18n()

const activeTool = ref(null)

const tools = [
  { name: 'select', icon: 'mdi:cursor-pointer', label: t('editor.tools.select') },
  { name: 'rectangle', icon: 'gis:rectangle-pt', label: t('editor.tools.rectangle') },
  { name: 'circle', icon: 'charm:circle', label: t('editor.tools.circle') },
  { name: 'ellipse', icon: 'fluent-mdl2:ellipse', label: t('editor.tools.ellipse') },
  { name: 'line', icon: 'mdi:vector-line', label: t('editor.tools.line') },
  { name: 'path', icon: 'gis:polyline-pt', label: t('editor.tools.path') },
  { name: 'polygon', icon: 'ph:polygon', label: t('editor.tools.polygon') },
  { name: 'freehand', icon: 'mdi:freehand-line', label: t('editor.tools.freehand') },
]

const selectTool = (toolName) => {
  activeTool.value = toolName
  emit('tool-selected', toolName)
}

const emit = defineEmits(['tool-selected'])
</script>

<template>
  <div class="flex flex-wrap gap-1 p-2">
    <div v-for="tool in tools" :key="tool.name" class="relative group">
      <button
        class="tool-button"
        :class="{ 'bg-neutral-700': activeTool === tool.name }"
        @click="selectTool(tool.name)"
      >
        <Icon
          :icon="tool.icon"
          class="w-5 h-5 text-neutral-300"
          :class="{ 'text-white': activeTool === tool.name }"
        />
      </button>
      <div
        class="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block z-50"
      >
        <div
          class="bg-white text-neutral-800 text-sm py-1 px-2 rounded shadow-lg whitespace-nowrap border border-neutral-200"
        >
          {{ tool.label }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tool-button {
  width: 2.5rem;
  height: 2.5rem;
  padding: 0.5rem;
  border-radius: 0.375rem;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background-color: rgb(38, 38, 38);
}

.tool-button:hover {
  background-color: rgb(64, 64, 64);
}
</style>
