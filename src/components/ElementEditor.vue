<template>
  <div class="h-screen flex flex-col bg-neutral-900">
    <!-- Top Menu Bar -->
    <div class="h-8 bg-neutral-800 flex items-center justify-between px-2 text-neutral-300 text-sm">
      <!-- Левая часть с меню -->
      <div class="flex space-x-4">
        <div class="hover:text-white cursor-pointer">{{ t('editor.menu.file') }}</div>
        <div class="hover:text-white cursor-pointer">{{ t('editor.menu.library') }}</div>
        <div class="hover:text-white cursor-pointer">{{ t('editor.menu.edit') }}</div>
        <div class="hover:text-white cursor-pointer">{{ t('editor.menu.view') }}</div>
      </div>

      <!-- Правая часть с кнопкой выхода -->
      <RouterLink
        to="/"
        class="flex items-center gap-1 hover:text-white cursor-pointer px-2 py-1 hover:bg-neutral-700 rounded"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="w-4 h-4"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"
          />
        </svg>
        {{ t('editor.menu.exit') }}
      </RouterLink>
    </div>

    <!-- Main Content Area -->
    <div class="flex-1 flex">
      <!-- Left Sidebar with Tools and Libraries -->
      <div class="w-64 bg-neutral-800 border-r border-neutral-700 flex flex-col">
        <!-- Tools -->
        <ShapeToolbar class="!static !transform-none mx-2 mt-2" @tool-selected="handleToolSelect" />

        <!-- Separator -->
        <div class="h-px bg-neutral-700 my-2"></div>

        <!-- Library Header -->
        <div class="px-2">
          <button
            @click="openLibraryDialog"
            class="w-full flex items-center gap-2 px-3 py-2 bg-neutral-750 rounded-md hover:bg-neutral-700 transition-colors"
          >
            <Icon icon="mdi:library" class="w-5 h-5 text-neutral-300" />
            <span class="text-neutral-300 text-sm truncate">
              {{ activeLibrary ? getActiveLibraryName() : t('editor.library.selectLibrary') }}
            </span>
            <Icon icon="mdi:chevron-down" class="w-5 h-5 text-neutral-400 ml-auto" />
          </button>
        </div>

        <!-- Library Items -->
        <div class="flex-1 overflow-y-auto p-2 mt-2">
          <div v-if="activeLibrary" class="grid grid-cols-2 gap-2">
            <div
              v-for="item in libraryItems"
              :key="item.id"
              class="aspect-square bg-neutral-700 rounded cursor-pointer hover:ring-2 hover:ring-blue-500"
            >
              <!-- Preview of library item -->
            </div>
          </div>
          <div v-else class="text-neutral-500 text-sm text-center mt-4">
            {{ t('editor.library.noLibrarySelected') }}
          </div>
        </div>
      </div>

      <!-- Canvas Area -->
      <div class="flex-1 bg-neutral-950 flex items-center justify-center">
        <div
          ref="canvasContainer"
          class="w-[800px] h-[600px] bg-white shadow-lg"
          @mousedown="handleMouseDown"
          @mousemove="handleMouseMove"
          @mouseup="handleMouseUp"
          @mouseleave="handleMouseUp"
          @dblclick="handleDoubleClick"
          @click="handleCanvasClick"
        >
          <!-- SVG canvas будет добавлен программно -->
        </div>
      </div>

      <!-- Properties Panel -->
      <div class="w-64 bg-neutral-800 border-l border-neutral-700">
        <h3 class="px-4 py-2 text-lg font-medium">{{ t('editor.properties.title') }}</h3>
        <ShapePropertypanel v-model="selectedShape" />
      </div>
    </div>
  </div>
  <Teleport to="body">
    <Dialog
      v-model:show="showLibraryDialog"
      :title="t('editor.library.selectLibrary')"
      @confirm="handleLibraryConfirm"
    >
      <div class="space-y-2">
        <div
          v-for="lib in libraries"
          :key="lib.id"
          class="p-3 bg-neutral-750 rounded-lg hover:bg-neutral-700 cursor-pointer transition-colors"
          :class="{ 'ring-2 ring-blue-500': selectedLibraryId === lib.id }"
          @click="selectedLibraryId = lib.id"
        >
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-neutral-600 flex items-center justify-center">
              <Icon :icon="lib.icon" class="w-6 h-6 text-neutral-300" />
            </div>
            <div class="flex-1">
              <h4 class="font-medium text-neutral-200">{{ lib.name }}</h4>
              <p class="text-sm text-neutral-400">{{ lib.description }}</p>
            </div>
            <div class="flex items-center gap-2">
              <span class="px-2 py-1 text-xs rounded" :class="getStatusClass(lib.status)">
                {{ t(`editor.library.status.${lib.status}`) }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Dialog>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { SVG, Svg, Element, Line, Path, Polygon, Rect, Circle, Ellipse } from '@svgdotjs/svg.js'
import '@svgdotjs/svg.draggable.js'
import ShapeToolbar from './ShapeToolbar.vue'
import ShapePropertypanel from './ShapePropertypanel.vue'
import { FreehandShape } from '@/svg-core/shapes/FreehandShape'
import type { ShapeType } from '@/svg-core/types/ShapeTypes'
import type { Shape } from '@/svg-core/shapes/Shape'
import type { Point } from '@/svg-core/shapes/PolygonShape'
import { RectShape } from '@/svg-core/shapes/RectShape'
import { CircleShape } from '@/svg-core/shapes/CircleShape'
import { EllipseShape } from '@/svg-core/shapes/EllipseShape'
import { LineShape } from '@/svg-core/shapes/LineShape'
import { PathShape } from '@/svg-core/shapes/PathShape'
import { PolygonShape } from '@/svg-core/shapes/PolygonShape'
import { IDGenerator } from '@/svg-core/utils/IDGenerator'
import { Icon } from '@iconify/vue'
import Dialog from './Dialog.vue'

const { t } = useI18n()

const canvasContainer = ref<HTMLElement | null>(null)
const svgCanvas = ref<Svg | null>(null)
const activeTool = ref<ShapeType>('select')
const selectedShape = ref<Shape | null>(null)
const shapes = ref<Shape[]>([])

// Состояние для freehand
const isDrawing = ref(false)
const currentFreehandPath = ref<{ element: Path | null; shape: FreehandShape | null }>({
  element: null,
  shape: null,
})

// Добавляем состояния для новых инструментов
const isDrawingLine = ref(false)
const isDrawingPath = ref(false)
const isDrawingPolygon = ref(false)

const currentLine = ref<{ element: Line | null; shape: LineShape | null }>({
  element: null,
  shape: null,
})
const currentPath = ref<{ element: Path | null; shape: PathShape | null }>({
  element: null,
  shape: null,
})
const currentPolygon = ref<{ element: Polygon | null; shape: PolygonShape | null }>({
  element: null,
  shape: null,
})

const activeLibrary = ref('')
const showLibraryDialog = ref(false)
const selectedLibraryId = ref('')

// Данные библиотек
const libraries = [
  {
    id: 'basic-shapes',
    name: 'Basic Shapes',
    description: 'Standard geometric shapes for basic design needs',
    icon: 'mdi:shape-outline',
    status: 'published',
  },
  {
    id: 'ui-elements',
    name: 'UI Elements',
    description: 'Common UI components and interface elements',
    icon: 'mdi:desktop-mac',
    status: 'draft',
  },
  {
    id: 'flowchart',
    name: 'Flowchart',
    description: 'Shapes for creating flowcharts and diagrams',
    icon: 'mdi:flowchart',
    status: 'development',
  },
]

const libraryItems = [
  { id: 'item1', name: 'Component 1' },
  { id: 'item2', name: 'Component 2' },
]

function getCanvasPoint(event: MouseEvent): Point {
  if (!svgCanvas.value) return { x: 0, y: 0 }
  const rect = svgCanvas.value.node.getBoundingClientRect()
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  }
}

function createShape(point: Point) {
  if (!svgCanvas.value || !activeTool.value) return

  const id = IDGenerator.generate(activeTool.value)
  let shape: Shape | null = null
  let element: Element | null = null

  switch (activeTool.value) {
    case 'rect':
      shape = new RectShape(id, 'Rectangle', 100, 100)
      shape.x = point.x
      shape.y = point.y
      element = svgCanvas.value
        .rect(100, 100)
        .move(point.x, point.y)
        .fill(shape.fill)
        .stroke({ color: shape.strokeColor, width: shape.strokeWidth })
        .attr('data-id', id)
        .attr('data-type', 'rect')
        .addClass('svg-element')
      break

    case 'circle':
      shape = new CircleShape(id, 'Circle', 'circle', 25, point.x, point.y)
      element = svgCanvas.value
        .circle(50)
        .move(point.x - 25, point.y - 25)
        .fill(shape.fill)
        .stroke({ color: shape.strokeColor, width: shape.strokeWidth })
        .attr('data-id', id)
        .attr('data-type', 'circle')
        .addClass('svg-element')
      break

    case 'ellipse':
      shape = new EllipseShape(id, 'Ellipse', 25, 25)
      shape.x = point.x
      shape.y = point.y
      element = svgCanvas.value
        .ellipse(50, 50)
        .move(point.x - 25, point.y - 25)
        .fill(shape.fill)
        .stroke({ color: shape.strokeColor, width: shape.strokeWidth })
        .attr('data-id', id)
        .attr('data-type', 'ellipse')
        .addClass('svg-element')
      break
  }

  if (shape && element) {
    shapes.value.push(shape)
    selectedShape.value = shape
  }
}

function handleMouseDown(event: MouseEvent) {
  if (!svgCanvas.value || !activeTool.value) return
  const point = getCanvasPoint(event)

  // Проверяем, кликнули ли мы по существующему элементу
  const target = event.target as Element
  if (target && target.hasClass && target.hasClass('svg-element')) {
    const elementId = target.attr('data-id')
    if (elementId) {
      const shape = shapes.value.find(s => s.id === elementId)
      if (shape) {
        selectedShape.value = shape
        return
      }
    }
  }

  switch (activeTool.value) {
    case 'select':
      // В режиме выбора ничего не рисуем
      return

    case 'rect':
    case 'circle':
    case 'ellipse':
      createShape(point)
      // После создания фигуры переключаемся в режим выбора
      activeTool.value = 'select'
      return

    case 'freehand':
      if (!isDrawing.value) {
        isDrawing.value = true
        const id = IDGenerator.generate('freehand')
        const shape = new FreehandShape(id, 'Freehand')
        shape.addPoint(point)

        const element = svgCanvas.value
          .path()
          .fill('none')
          .stroke({ color: shape.strokeColor, width: shape.strokeWidth })
          .attr('data-id', id)
          .attr('data-type', 'freehand')
          .addClass('svg-element')

        currentFreehandPath.value = { element, shape }
      }
      return

    case 'line':
      if (!isDrawingLine.value) {
        isDrawingLine.value = true
        const id = IDGenerator.generate('line')
        const shape = new LineShape(id, 'Line', point.x, point.y, point.x, point.y)

        const element = svgCanvas.value
          .line(point.x, point.y, point.x, point.y)
          .stroke({ color: shape.strokeColor, width: shape.strokeWidth })
          .attr('data-id', id)
          .attr('data-type', 'line')
          .addClass('svg-element')

        currentLine.value = { element, shape }
      }
      return

    case 'path':
      if (!isDrawingPath.value) {
        isDrawingPath.value = true
        const id = IDGenerator.generate('path')
        const shape = new PathShape(id, 'Path')
        shape.addPoint(point)

        const element = svgCanvas.value
          .path()
          .fill('none')
          .stroke({ color: shape.strokeColor, width: shape.strokeWidth })
          .attr('data-id', id)
          .attr('data-type', 'path')
          .addClass('svg-element')

        currentPath.value = { element, shape }
      }
      return

    case 'polygon':
      if (!isDrawingPolygon.value) {
        isDrawingPolygon.value = true
        const id = IDGenerator.generate('polygon')
        const shape = new PolygonShape(id, 'Polygon')
        shape.addPoint(point)

        const element = svgCanvas.value
          .polygon()
          .fill(shape.fill)
          .stroke({ color: shape.strokeColor, width: shape.strokeWidth })
          .attr('data-id', id)
          .attr('data-type', 'polygon')
          .addClass('svg-element')

        currentPolygon.value = { element, shape }
      }
      return
  }
}

function handleMouseMove(event: MouseEvent) {
  if (!svgCanvas.value) return
  const point = getCanvasPoint(event)

  if (isDrawing.value && currentFreehandPath.value.element && currentFreehandPath.value.shape) {
    currentFreehandPath.value.shape.addPoint(point)
    currentFreehandPath.value.element.plot(currentFreehandPath.value.shape.d)
  }

  if (isDrawingLine.value && currentLine.value.element && currentLine.value.shape) {
    currentLine.value.shape.endPoint = point
    currentLine.value.element.plot(
      currentLine.value.shape.x1,
      currentLine.value.shape.y1,
      point.x,
      point.y
    )
  }

  if (isDrawingPath.value && currentPath.value.element && currentPath.value.shape) {
    currentPath.value.shape.addPoint(point)
    currentPath.value.element.plot(currentPath.value.shape.d)
  }

  if (isDrawingPolygon.value && currentPolygon.value.element && currentPolygon.value.shape) {
    currentPolygon.value.shape.updateLastPoint(point)
    const pointsArray = currentPolygon.value.shape.points.flatMap(p => [p.x, p.y])
    currentPolygon.value.element.plot(pointsArray)
  }
}

function handleMouseUp() {
  if (isDrawing.value && currentFreehandPath.value.shape && currentFreehandPath.value.element) {
    shapes.value.push(currentFreehandPath.value.shape)
    selectedShape.value = currentFreehandPath.value.shape
    isDrawing.value = false
    currentFreehandPath.value = { element: null, shape: null }
    // Переключаемся в режим выбора после завершения рисования
    activeTool.value = 'select'
  }

  if (isDrawingLine.value && currentLine.value.shape && currentLine.value.element) {
    shapes.value.push(currentLine.value.shape)
    selectedShape.value = currentLine.value.shape
    isDrawingLine.value = false
    currentLine.value = { element: null, shape: null }
    // Переключаемся в режим выбора после завершения рисования
    activeTool.value = 'select'
  }

  if (isDrawingPath.value && currentPath.value.shape && currentPath.value.element) {
    shapes.value.push(currentPath.value.shape)
    selectedShape.value = currentPath.value.shape
    isDrawingPath.value = false
    currentPath.value = { element: null, shape: null }
    // Переключаемся в режим выбора после завершения рисования
    activeTool.value = 'select'
  }
}

function handleDoubleClick(event: MouseEvent) {
  if (isDrawingPolygon.value && currentPolygon.value.shape && currentPolygon.value.element) {
    shapes.value.push(currentPolygon.value.shape)
    selectedShape.value = currentPolygon.value.shape
    isDrawingPolygon.value = false
    currentPolygon.value = { element: null, shape: null }
    // Переключаемся в режим выбора после завершения рисования
    activeTool.value = 'select'
  }
}

function handleToolSelect(toolName: ShapeType) {
  activeTool.value = toolName
}

function handleCanvasClick(event: MouseEvent) {
  if (event.target === canvasContainer.value) {
    selectedShape.value = null
  }
}

watch(
  selectedShape,
  (newShape) => {
    if (!svgCanvas.value) return

    shapes.value.forEach((shape) => {
      const element = svgCanvas.value?.findOne(`[data-id="${shape.id}"]`) as Element
      if (!element) return

      const isSelected = shape.id === newShape?.id
      element.stroke({
        color: isSelected ? '#0000ff' : shape.strokeColor,
        width: isSelected ? 2 : shape.strokeWidth,
      })
    })
  },
  { deep: true }
)

onMounted(() => {
  if (!canvasContainer.value) return
  svgCanvas.value = SVG().addTo(canvasContainer.value).size('100%', '100%')
})

const getStatusClass = (status: string) => {
  switch (status) {
    case 'published':
      return 'bg-green-500/20 text-green-400'
    case 'draft':
      return 'bg-yellow-500/20 text-yellow-400'
    case 'development':
      return 'bg-blue-500/20 text-blue-400'
    default:
      return 'bg-neutral-500/20 text-neutral-400'
  }
}

const openLibraryDialog = () => {
  showLibraryDialog.value = true
}

const getActiveLibraryName = () => {
  const lib = libraries.find((lib) => lib.id === activeLibrary.value)
  return lib ? lib.name : t('editor.library.selectLibrary')
}

const handleLibraryConfirm = () => {
  if (selectedLibraryId.value) {
    activeLibrary.value = selectedLibraryId.value
  }
}
</script>
