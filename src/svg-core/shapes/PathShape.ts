// PathShape.ts
import { Shape } from './Shape'
import type { Point } from './PolygonShape'
import type { PathShapeJSON } from '../types/ShapeJSON'

export class PathShape extends Shape {
  points: Point[]

  constructor(
    id: string,
    name: string,
    points: Point[] = [],
    strokeColor = '#000000',
    strokeWidth = 1,
  ) {
    super(id, name, 'path')
    this.points = points
    this.strokeColor = strokeColor
    this.strokeWidth = strokeWidth
  }

  get d(): string {
    if (this.points.length === 0) return ''

    const [first, ...rest] = this.points
    return `M ${first.x} ${first.y} ` + rest.map((point) => `L ${point.x} ${point.y}`).join(' ')
  }

  renderSVG(): string {
    return `<path
      d="${this.d}"
      stroke="${this.strokeColor}"
      stroke-width="${this.strokeWidth}"
      fill="none"
    />`
  }

  addPoint(point: Point) {
    this.points.push(point)
  }

  removeLastPoint() {
    this.points.pop()
  }

  clear() {
    this.points = []
  }

  toJSON() {
    return {
      ...super.toJSON(),
      points: this.points,
      strokeColor: this.strokeColor,
      strokeWidth: this.strokeWidth,
    }
  }

  static fromJSON(json: PathShapeJSON): PathShape {
    const path = new PathShape(
      json.id,
      json.name,
      json.points,
      json.strokeColor,
      json.strokeWidth,
    )
    Object.assign(path, json)
    return path
  }
}
