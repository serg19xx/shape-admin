import type { ShapeType } from './ShapeTypes'

export interface BaseShapeJSON {
  id: string
  name: string
  type: ShapeType
  x?: number
  y?: number
  rotation?: number
  scaleX?: number
  scaleY?: number
  lockProportions?: boolean
  fill?: string
  strokeColor?: string
  strokeWidth?: number
}

// Прямоугольник
export interface RectShapeJSON extends BaseShapeJSON {
  type: 'rect'
  width: number
  height: number
}

// Круг
export interface CircleShapeJSON extends BaseShapeJSON {
  type: 'circle'
  radius: number
}

// Эллипс
export interface EllipseShapeJSON extends BaseShapeJSON {
  type: 'ellipse'
  rx: number
  ry: number
}

// Линия
export interface LineShapeJSON extends BaseShapeJSON {
  type: 'line'
  x1: number
  y1: number
  x2: number
  y2: number
}

// Путь (Path)
export interface PathShapeJSON extends BaseShapeJSON {
  type: 'path'
  d: string
}

// Сглаженный путь (SmoothShape)
export interface SmoothShapeJSON extends BaseShapeJSON {
  type: 'smooth'
  d: string
}

// Группа фигур (CompositeShape)
export interface CompositeShapeJSON extends BaseShapeJSON {
  type: 'composite'
  children: ShapeJSON[]
}

// Объединённый тип
export type ShapeJSON =
  | RectShapeJSON
  | CircleShapeJSON
  | EllipseShapeJSON
  | LineShapeJSON
  | PathShapeJSON
  | SmoothShapeJSON
  | CompositeShapeJSON
