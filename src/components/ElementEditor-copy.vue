<template>
  <div class="flex flex-col gap-4 p-4 max-w-screen-xl mx-auto">
    <div class="toolbar-container mb-4">
      <ShapeToolbar :active-tool="activeTool" @select-shape="handleShapeSelect" />
    </div>
    <div class="flex gap-4">
      <div
        ref="canvasContainer"
        class="canvas-container flex-grow border rounded bg-white"
        @mousedown="handleMouseDown"
        @mousemove="handleMouseMove"
        @mouseup="handleMouseUp"
        @mouseleave="handleMouseUp"
        @dblclick="handleDoubleClick"
        @click="handleCanvasClick"
      >
        <!-- SVG canvas будет создан здесь программно -->
      </div>
      <div class="w-64">
        <ShapePropertypanel v-model="selectedShape" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { SVG, type Svg, type Element as SVGElement } from '@svgdotjs/svg.js'
import '@svgdotjs/svg.draggable.js'
import { IDGenerator } from '@/svg-core/utils/IDGenerator'

import ShapeToolbar from './ShapeToolbar.vue'
import ShapePropertypanel from './ShapePropertypanel.vue'
import { FreehandShape } from '@/svg-core/shapes/FreehandShape'
import type { ShapeType } from '@/svg-core/types/ShapeTypes'
import type { Shape } from '@/svg-core/shapes/Shape'
import type { Point } from '@/svg-core/types/Point'
import { RectShape } from '@/svg-core/shapes/RectShape'
import { CircleShape } from '@/svg-core/shapes/CircleShape'
import { EllipseShape } from '@/svg-core/shapes/EllipseShape'
import { LineShape } from '@/svg-core/shapes/LineShape'
import { PathShape } from '@/svg-core/shapes/PathShape'
import { PolygonShape } from '@/svg-core/shapes/PolygonShape'

const canvasContainer = ref<HTMLElement | null>(null)
const svgCanvas = ref<Svg | null>(null)
const activeTool = ref<ShapeType | null>(null)
const selectedShape = ref<Shape | null>(null)
const shapes = ref<Shape[]>([])

// Состояние для freehand
const isDrawing = ref(false)
const currentFreehandPath = ref<{ element: SVGElement | null; shape: FreehandShape | null }>({
  element: null,
  shape: null,
})

// Добавляем состояния для новых инструментов
const isDrawingLine = ref(false)
const isDrawingPath = ref(false)
const isDrawingPolygon = ref(false)

const currentLine = ref<{ element: SVGElement | null; shape: LineShape | null }>({
  element: null,
  shape: null,
})
const currentPath = ref<{ element: SVGElement | null; shape: PathShape | null }>({
  element: null,
  shape: null,
})
const currentPolygon = ref<{ element: SVGElement | null; shape: PolygonShape | null }>({
  element: null,
  shape: null,
})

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
  let element: SVGElement | null = null

  switch (activeTool.value) {
    case 'rect': {
      const width = 100
      const height = 100
      shape = new RectShape(id, 'Rectangle', width, height)
      shape.x = point.x - width / 2
      shape.y = point.y - height / 2

      element = svgCanvas.value
        .rect(width, height)
        .move(shape.x, shape.y)
        .fill(shape.fill)
        .stroke({ color: shape.strokeColor, width: shape.strokeWidth })
        .attr('data-id', id)
        .attr('data-type', 'rect')
      break
    }
    case 'circle': {
      const radius = 50
      shape = new CircleShape(id, 'Circle', 'circle', radius)
      shape.x = point.x - radius
      shape.y = point.y - radius

      element = svgCanvas.value
        .circle(radius * 2)
        .move(shape.x, shape.y)
        .fill(shape.fill)
        .stroke({ color: shape.strokeColor, width: shape.strokeWidth })
        .attr('data-id', id)
        .attr('data-type', 'circle')
      break
    }
    case 'ellipse': {
      const rx = 75
      const ry = 50
      shape = new EllipseShape(id, 'Ellipse', rx, ry)
      shape.x = point.x - rx
      shape.y = point.y - ry

      element = svgCanvas.value
        .ellipse(rx * 2, ry * 2)
        .move(shape.x, shape.y)
        .fill(shape.fill)
        .stroke({ color: shape.strokeColor, width: shape.strokeWidth })
        .attr('data-id', id)
        .attr('data-type', 'ellipse')
      break
    }
  }

  if (shape && element) {
    element
      .draggable()
      .on('dragmove', function (this: SVGElement) {
        const bbox = this.bbox()
        if (shape) {
          shape.x = bbox.x
          shape.y = bbox.y
        }
      })
      .on('mousedown', (e: Event) => {
        e.stopPropagation()
        selectedShape.value = shape
      })

    shapes.value.push(shape)
    selectedShape.value = shape
    activeTool.value = null
  }
}

function handleMouseDown(event: MouseEvent) {
  if (!svgCanvas.value || !activeTool.value) return
  const point = getCanvasPoint(event)

  switch (activeTool.value) {
    case 'rect':
    case 'circle':
    case 'ellipse':
      createShape(point)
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

        currentPath.value = { element, shape }
      } else if (currentPath.value.shape) {
        currentPath.value.shape.addPoint(point)
        currentPath.value.element?.plot(currentPath.value.shape.d)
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

        currentPolygon.value = { element, shape }
      } else if (currentPolygon.value.shape) {
        currentPolygon.value.shape.addPoint(point)
        const pointsString = currentPolygon.value.shape.points.map((p) => `${p.x},${p.y}`).join(' ')
        currentPolygon.value.element?.plot(pointsString)
      }
      return
  }
}

function handleMouseMove(event: MouseEvent) {
  const point = getCanvasPoint(event)

  if (activeTool.value === 'freehand' && isDrawing.value && currentFreehandPath.value.shape) {
    currentFreehandPath.value.shape.addPoint(point)
    currentFreehandPath.value.element?.plot(currentFreehandPath.value.shape.d)
  }

  if (activeTool.value === 'line' && isDrawingLine.value && currentLine.value.shape) {
    currentLine.value.shape.x2 = point.x
    currentLine.value.shape.y2 = point.y
    currentLine.value.element?.plot(
      currentLine.value.shape.x1,
      currentLine.value.shape.y1,
      point.x,
      point.y,
    )
  }

  // Добавляем отрисовку временной линии для пути
  if (activeTool.value === 'path' && isDrawingPath.value && currentPath.value.shape) {
    const points = [...currentPath.value.shape.points, point]
    const pathData =
      `M ${points[0].x} ${points[0].y} ` +
      points
        .slice(1)
        .map((p) => `L ${p.x} ${p.y}`)
        .join(' ')
    currentPath.value.element?.plot(pathData)
  }

  // Добавляем отрисовку временной линии для полигона
  if (activeTool.value === 'polygon' && isDrawingPolygon.value && currentPolygon.value.shape) {
    const points = [...currentPolygon.value.shape.points, point]
    // Добавляем линию к первой точке для замыкания полигона
    if (points.length > 2) {
      points.push(points[0])
    }
    const pointsString = points.map((p) => `${p.x},${p.y}`).join(' ')
    currentPolygon.value.element?.plot(pointsString)
  }
}

function handleMouseUp() {
  // Оставляем пустым, так как нам не нужно обрабатывать отпускание кнопки мыши
}

function handleDoubleClick() {
  if (!svgCanvas.value) return

  switch (activeTool.value) {
    case 'freehand':
      finishFreehandDrawing()
      break
    case 'line':
      finishLineDrawing()
      break
    case 'path':
      finishPathDrawing()
      break
    case 'polygon':
      finishPolygonDrawing()
      break
  }
}

function finishLineDrawing() {
  if (!isDrawingLine.value || !currentLine.value.shape || !currentLine.value.element) return

  const { shape, element } = currentLine.value
  shapes.value.push(shape)
  selectedShape.value = shape

  element
    .draggable()
    .on('dragmove', function (this: SVGElement) {
      const bbox = this.bbox()
      if (shape) {
        const dx = bbox.x - shape.x1
        const dy = bbox.y - shape.y1
        shape.x1 += dx
        shape.y1 += dy
        shape.x2 += dx
        shape.y2 += dy
      }
    })
    .on('mousedown', (e: Event) => {
      e.stopPropagation()
      selectedShape.value = shape
    })

  isDrawingLine.value = false
  currentLine.value = { element: null, shape: null }
  activeTool.value = null
}

function finishPathDrawing() {
  if (!isDrawingPath.value || !currentPath.value.shape || !currentPath.value.element) return

  const { shape, element } = currentPath.value
  shapes.value.push(shape)
  selectedShape.value = shape

  element
    .draggable()
    .on('dragmove', function (this: SVGElement) {
      const bbox = this.bbox()
      if (shape) {
        const dx = bbox.x - shape.points[0].x
        const dy = bbox.y - shape.points[0].y
        shape.points = shape.points.map((point) => ({
          x: point.x + dx,
          y: point.y + dy,
        }))
      }
    })
    .on('mousedown', (e: Event) => {
      e.stopPropagation()
      selectedShape.value = shape
    })

  isDrawingPath.value = false
  currentPath.value = { element: null, shape: null }
  activeTool.value = null
}

function finishPolygonDrawing() {
  if (!isDrawingPolygon.value || !currentPolygon.value.shape || !currentPolygon.value.element)
    return

  const { shape, element } = currentPolygon.value
  shapes.value.push(shape)
  selectedShape.value = shape

  element
    .draggable()
    .on('dragmove', function (this: SVGElement) {
      const bbox = this.bbox()
      if (shape) {
        const dx = bbox.x - shape.points[0].x
        const dy = bbox.y - shape.points[0].y
        shape.points = shape.points.map((point) => ({
          x: point.x + dx,
          y: point.y + dy,
        }))
      }
    })
    .on('mousedown', (e: Event) => {
      e.stopPropagation()
      selectedShape.value = shape
    })

  isDrawingPolygon.value = false
  currentPolygon.value = { element: null, shape: null }
  activeTool.value = null
}

function finishFreehandDrawing() {
  if (!isDrawing.value || !currentFreehandPath.value.shape || !currentFreehandPath.value.element)
    return

  const { shape, element } = currentFreehandPath.value
  shapes.value.push(shape)
  selectedShape.value = shape

  element
    .draggable()
    .on('dragmove', function (this: SVGElement) {
      const bbox = this.bbox()
      if (shape) {
        const dx = bbox.x - shape.points[0].x
        const dy = bbox.y - shape.points[0].y
        shape.points = shape.points.map((point) => ({
          x: point.x + dx,
          y: point.y + dy,
        }))
        element.plot(shape.d)
      }
    })
    .on('mousedown', (e: Event) => {
      e.stopPropagation()
      selectedShape.value = shape
    })

  isDrawing.value = false
  currentFreehandPath.value = { element: null, shape: null }
  activeTool.value = null
}

function handleShapeSelect(shape: ShapeType) {
  activeTool.value = activeTool.value === shape ? null : shape
}

watch(
  selectedShape,
  (newShape) => {
    if (!svgCanvas.value) return

    // Обновляем стили для всех фигур
    shapes.value.forEach((shape) => {
      const element = svgCanvas.value?.findOne(`[data-id="${shape.id}"]`) as SVGElement
      if (!element) return

      const isSelected = shape.id === newShape?.id
      element.stroke({
        color: isSelected ? '#0000ff' : shape.strokeColor,
        width: isSelected ? 2 : shape.strokeWidth,
      })
    })
  },
  { deep: true },
)

function handleCanvasClick(event: MouseEvent) {
  // Если кликнули по самому canvas (не по фигуре), снимаем выделение
  if (event.target === canvasContainer.value) {
    selectedShape.value = null
  }
}

onMounted(() => {
  if (!canvasContainer.value) return
  svgCanvas.value = SVG().addTo(canvasContainer.value).size('100%', '100%')
  svgCanvas.value.rect('100%', '100%').fill('white').back()
})
</script>

<style scoped>
.canvas-container {
  height: 600px;
}
</style>
