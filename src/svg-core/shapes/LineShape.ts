// LineShape.ts
import { Shape } from './Shape'
import type { LineShapeJSON } from '../types/ShapeJSON'
import type { Point } from './PolygonShape'

export class LineShape extends Shape {
  x1: number
  y1: number
  x2: number
  y2: number

  constructor(id: string, name: string, x1: number, y1: number, x2: number, y2: number) {
    super(id, name, 'line')
    this.x1 = x1
    this.y1 = y1
    this.x2 = x2
    this.y2 = y2
  }

  renderSVG(): string {
    return `<line x1="${this.x1}" y1="${this.y1}" x2="${this.x2}" y2="${this.y2}"
      stroke="${this.strokeColor}" stroke-width="${this.strokeWidth}"/>`
  }

  toJSON() {
    return {
      ...super.toJSON(),
      x1: this.x1,
      y1: this.y1,
      x2: this.x2,
      y2: this.y2,
    }
  }

  static fromJSON(json: LineShapeJSON): LineShape {
    const line = new LineShape(
      json.id,
      json.name,
      json.x1,
      json.y1,
      json.x2,
      json.y2,
    )
    Object.assign(line, json)
    return line
  }

  get startPoint(): Point {
    return { x: this.x1, y: this.y1 }
  }

  get endPoint(): Point {
    return { x: this.x2, y: this.y2 }
  }

  set endPoint(point: Point) {
    this.x2 = point.x
    this.y2 = point.y
  }
}
