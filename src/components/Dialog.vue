<template>
  <Transition name="dialog">
    <div v-if="show" class="fixed inset-0 z-50 overflow-y-auto">
      <!-- Backdrop -->
      <div class="fixed inset-0 bg-black/50 transition-opacity" @click="closeDialog"></div>

      <!-- Dialog -->
      <div class="flex min-h-full items-center justify-center p-4">
        <div
          class="relative bg-neutral-800 rounded-lg shadow-xl w-full max-w-lg transform transition-all"
        >
          <!-- Header -->
          <div class="px-6 py-4 border-b border-neutral-700">
            <div class="flex items-center justify-between">
              <slot name="header">
                <h3 class="text-lg font-medium text-neutral-200">{{ title }}</h3>
              </slot>
              <button
                @click="closeDialog"
                class="text-neutral-400 hover:text-neutral-200 transition-colors"
              >
                <Icon icon="mdi:close" class="w-6 h-6" />
              </button>
            </div>
          </div>

          <!-- Content -->
          <div class="px-6 py-4">
            <slot></slot>
          </div>

          <!-- Footer -->
          <div class="px-6 py-4 border-t border-neutral-700 flex justify-end gap-3">
            <button
              @click="closeDialog"
              class="px-4 py-2 text-sm font-medium text-neutral-200 hover:text-white bg-neutral-700 hover:bg-neutral-600 rounded-md transition-colors"
            >
              {{ cancelText }}
            </button>
            <button
              @click="handleConfirm"
              class="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-500 rounded-md transition-colors"
            >
              {{ confirmText }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'

interface Props {
  show: boolean
  title?: string
  confirmText?: string
  cancelText?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Dialog Title',
  confirmText: 'Выбрать',
  cancelText: 'Закрыть',
})

const emit = defineEmits(['update:show', 'confirm'])

const closeDialog = () => {
  emit('update:show', false)
}

const handleConfirm = () => {
  emit('confirm')
  closeDialog()
}
</script>

<style scoped>
.dialog-enter-active,
.dialog-leave-active {
  transition: opacity 0.3s ease;
}

.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}
</style>
