<script setup lang="ts">
import { computed } from 'vue'
import type {
  Shape,
  RectShape,
  CircleShape,
  EllipseShape,
  LineShape,
  PathShape,
  PolygonShape,
} from '@/svg-core/shapes/Shape'

// Удаляем эти импорты, так как они уже импортированы выше как типы
// import { PathShape } from '@/svg-core/shapes/PathShape'
// import { PolygonShape } from '@/svg-core/shapes/PolygonShape'

const props = defineProps<{
  modelValue: Shape | null
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: Shape | null): void
}>()

const model = computed({
  get: () => props.modelValue,
  set: (value) => {
    emit('update:modelValue', value)
  },
})

const fill = computed({
  get: () => model.value?.fill || '#cccccc',
  set: (val: string) => {
    if (model.value) {
      model.value.fill = val.startsWith('#') ? val : `#${val}`
      emit('update:modelValue', model.value)
    }
  },
})

const strokeColor = computed({
  get: () => model.value?.strokeColor || '#000000',
  set: (val: string) => {
    if (model.value) {
      model.value.strokeColor = val.startsWith('#') ? val : `#${val}`
      emit('update:modelValue', model.value)
    }
  },
})
</script>

<template>
  <div v-if="model" class="p-4 border rounded-lg shadow bg-white w-[280px]">
    <h3 class="text-lg font-semibold mb-4">{{ model.name }} Properties</h3>

    <!-- Common properties -->
    <div v-if="['rect', 'circle', 'ellipse'].includes(model.type)" class="mb-3">
      <label class="text-sm font-medium">X</label>
      <InputNumber
        v-model="model.x"
        class="w-full"
        inputClass="w-full"
        @update:modelValue="emit('update:modelValue', model)"
      />
    </div>

    <div v-if="['rect', 'circle', 'ellipse'].includes(model.type)" class="mb-3">
      <label class="text-sm font-medium">Y</label>
      <InputNumber
        v-model="model.y"
        class="w-full"
        inputClass="w-full"
        @update:modelValue="emit('update:modelValue', model)"
      />
    </div>

    <!-- Shape-specific properties -->
    <template v-if="model.type === 'rect'">
      <div class="mb-3">
        <label class="text-sm font-medium">Width</label>
        <InputNumber
          v-model="(model as RectShape).width"
          class="w-full"
          inputClass="w-full"
          @update:modelValue="emit('update:modelValue', model)"
        />
      </div>
      <div class="mb-3">
        <label class="text-sm font-medium">Height</label>
        <InputNumber
          v-model="(model as RectShape).height"
          class="w-full"
          inputClass="w-full"
          @update:modelValue="emit('update:modelValue', model)"
        />
      </div>
    </template>

    <template v-if="model.type === 'circle'">
      <div class="mb-3">
        <label class="text-sm font-medium">Radius</label>
        <InputNumber
          v-model="(model as CircleShape).radius"
          class="w-full"
          inputClass="w-full"
          @update:modelValue="emit('update:modelValue', model)"
        />
      </div>
    </template>

    <template v-if="model.type === 'ellipse'">
      <div class="mb-3">
        <label class="text-sm font-medium">Radius X</label>
        <InputNumber
          v-model="(model as EllipseShape).rx"
          class="w-full"
          inputClass="w-full"
          @update:modelValue="emit('update:modelValue', model)"
        />
      </div>
      <div class="mb-3">
        <label class="text-sm font-medium">Radius Y</label>
        <InputNumber
          v-model="(model as EllipseShape).ry"
          class="w-full"
          inputClass="w-full"
          @update:modelValue="emit('update:modelValue', model)"
        />
      </div>
    </template>

    <template v-if="model.type === 'line'">
      <div class="mb-3">
        <label class="text-sm font-medium">Start X</label>
        <InputNumber
          v-model="(model as LineShape).x1"
          class="w-full"
          inputClass="w-full"
          @update:modelValue="emit('update:modelValue', model)"
        />
      </div>
      <div class="mb-3">
        <label class="text-sm font-medium">Start Y</label>
        <InputNumber
          v-model="(model as LineShape).y1"
          class="w-full"
          inputClass="w-full"
          @update:modelValue="emit('update:modelValue', model)"
        />
      </div>
      <div class="mb-3">
        <label class="text-sm font-medium">End X</label>
        <InputNumber
          v-model="(model as LineShape).x2"
          class="w-full"
          inputClass="w-full"
          @update:modelValue="emit('update:modelValue', model)"
        />
      </div>
      <div class="mb-3">
        <label class="text-sm font-medium">End Y</label>
        <InputNumber
          v-model="(model as LineShape).y2"
          class="w-full"
          inputClass="w-full"
          @update:modelValue="emit('update:modelValue', model)"
        />
      </div>
    </template>

    <!-- Path properties -->
    <template v-if="model.type === 'path'">
      <div class="mb-3">
        <label class="text-sm font-medium">Stroke Color</label>
        <input type="color" v-model="strokeColor" class="w-full" />
      </div>
      <div class="mb-3">
        <label class="text-sm font-medium">Stroke Width</label>
        <InputNumber
          v-model="model.strokeWidth"
          class="w-full"
          inputClass="w-full"
          :min="1"
          :max="10"
          @update:modelValue="emit('update:modelValue', model)"
        />
      </div>
      <div class="mb-3">
        <label class="text-sm font-medium">Points</label>
        <div class="text-sm text-gray-600">
          Total points: {{ (model as PathShape).points.length }}
        </div>
      </div>
    </template>

    <!-- Polygon properties -->
    <template v-if="model.type === 'polygon'">
      <div class="mb-3">
        <label class="text-sm font-medium">Fill</label>
        <input type="color" v-model="fill" class="w-full" />
      </div>
      <div class="mb-3">
        <label class="text-sm font-medium">Stroke Color</label>
        <input type="color" v-model="strokeColor" class="w-full" />
      </div>
      <div class="mb-3">
        <label class="text-sm font-medium">Stroke Width</label>
        <InputNumber
          v-model="model.strokeWidth"
          class="w-full"
          inputClass="w-full"
          :min="1"
          :max="10"
          @update:modelValue="emit('update:modelValue', model)"
        />
      </div>
      <div class="mb-3">
        <label class="text-sm font-medium">Points</label>
        <div class="text-sm text-gray-600">
          Total vertices: {{ (model as PolygonShape).points.length }}
        </div>
      </div>
    </template>

    <!-- Common style properties -->
    <div v-if="['rect', 'circle', 'ellipse'].includes(model.type)" class="mb-3">
      <label class="text-sm font-medium">Fill</label>
      <input type="color" v-model="fill" class="w-full" />
    </div>

    <div class="mb-3">
      <label class="text-sm font-medium">Stroke Color</label>
      <input type="color" v-model="strokeColor" class="w-full" />
    </div>

    <div class="mb-3">
      <label class="text-sm font-medium">Stroke Width</label>
      <InputNumber
        v-model="model.strokeWidth"
        class="w-full"
        inputClass="w-full"
        @update:modelValue="emit('update:modelValue', model)"
      />
    </div>
  </div>
</template>

<style scoped>
label {
  display: block;
  margin-bottom: 0.25rem;
}
</style>
