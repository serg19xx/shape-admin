<template>
  <div class="flex flex-col gap-4 p-4">
    <!-- Test message -->
    <div class="bg-blue-500 text-white p-4 rounded-lg text-center">
      Если этот текст белый на синем фоне - Tailwind работает!
    </div>

    <!-- Grid items with hover effects -->
    <div class="grid grid-cols-2 gap-4">
      <div
        class="bg-green-200 p-4 rounded-lg shadow hover:bg-green-300 transition-colors cursor-pointer"
        @click="handleGridClick(1)"
      >
        Grid item 1
      </div>
      <div
        class="bg-yellow-200 p-4 rounded-lg shadow hover:bg-yellow-300 transition-colors cursor-pointer"
        @click="handleGridClick(2)"
      >
        Grid item 2
      </div>
    </div>

    <!-- Toolbar -->
    <div class="bg-white shadow-md rounded-lg p-3 flex gap-2">
      <button
        v-for="tool in tools"
        :key="tool.name"
        class="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        :class="{ 'bg-gray-200': activeTool === tool.name }"
        @click="selectTool(tool.name)"
      >
        {{ tool.label }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Types
type Tool = {
  name: string
  label: string
}

// Tools configuration
const tools: Tool[] = [
  { name: 'select', label: 'Select' },
  { name: 'rectangle', label: 'Rectangle' },
  { name: 'circle', label: 'Circle' },
  { name: 'line', label: 'Line' },
  { name: 'text', label: 'Text' },
]

// Reactive state
const activeTool = ref('select')

// Methods
const selectTool = (toolName: string) => {
  activeTool.value = toolName
  console.log(`Selected tool: ${toolName}`)
}

const handleGridClick = (gridNumber: number) => {
  console.log(`Clicked grid item ${gridNumber}`)
}
</script>
