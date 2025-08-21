import type { ShapeType } from '../types/ShapeTypes'

export abstract class Shape {
  id: string
  name: string
  type: ShapeType
  x: number = 0
  y: number = 0
  rotation: number = 0
  scaleX: number = 1
  scaleY: number = 1
  lockProportions: boolean = false
  fill: string
  strokeColor: string
  strokeWidth: number

  constructor(
    id: string,
    name: string,
    type: ShapeType,
    fill = '#cccccc',
    strokeColor = '#000000',
    strokeWidth = 1,
  ) {
    this.id = id
    this.name = name
    this.type = type
    this.fill = fill
    this.strokeColor = strokeColor
    this.strokeWidth = strokeWidth
  }

  abstract renderSVG(): string

  toJSON(): Record<string, unknown> {
    return {
      id: this.id,
      name: this.name,
      type: this.type,
      x: this.x,
      y: this.y,
      rotation: this.rotation,
      scaleX: this.scaleX,
      scaleY: this.scaleY,
      lockProportions: this.lockProportions,
      fill: this.fill,
      strokeColor: this.strokeColor,
      strokeWidth: this.strokeWidth,
    }
  }
}
