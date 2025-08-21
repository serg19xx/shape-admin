import { Shape } from '@/svg-core/shapes/Shape'
import type { CircleShapeJSON } from '@/svg-core/types/ShapeJSON'
import type { ShapeType } from '../types/ShapeTypes'

export class CircleShape extends Shape {
  radius: number

  constructor(
    id: string,
    name: string,
    type: ShapeType = 'circle',
    radius: number,
    x: number = 0,
    y: number = 0,
    fill: string = '#cccccc',
    strokeColor: string = '#000000',
    strokeWidth: number = 1,
  ) {
    super(id, name, type, fill, strokeColor, strokeWidth)
    this.radius = radius
    this.x = x
    this.y = y
  }

  renderSVG(): string {
    return `<circle
      cx="${this.x + this.radius}"
      cy="${this.y + this.radius}"
      r="${this.radius}"
      fill="${this.fill}"
      stroke="${this.strokeColor}"
      stroke-width="${this.strokeWidth}"
      transform="rotate(${this.rotation} ${this.x + this.radius} ${this.y + this.radius}) scale(${this.scaleX} ${this.scaleY})"
    />`
  }

  override toJSON(): Record<string, unknown> {
    return {
      ...super.toJSON(),
      type: 'circle' as const,
      radius: this.radius,
    }
  }

  static fromJSON(json: CircleShapeJSON): CircleShape {
    return new CircleShape(
      json.id,
      json.name,
      'circle',
      json.radius,
      json.x ?? 0,
      json.y ?? 0,
      json.fill ?? '#cccccc',
      json.strokeColor ?? '#000000',
      json.strokeWidth ?? 1,
    )
  }
}
