import { Shape } from './Shape'

export interface Point {
  x: number
  y: number
}

export class PolygonShape extends Shape {
  points: Point[]

  constructor(
    id: string,
    name: string,
    points: Point[] = [],
    fill = '#cccccc',
    strokeColor = '#000000',
    strokeWidth = 1,
  ) {
    super(id, name, 'polygon', fill, strokeColor, strokeWidth)
    this.points = points
  }

  renderSVG(): string {
    const pointsString = this.points.map((point) => `${point.x},${point.y}`).join(' ')

    return `<polygon
      points="${pointsString}"
      fill="${this.fill}"
      stroke="${this.strokeColor}"
      stroke-width="${this.strokeWidth}"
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

  updateLastPoint(point: Point) {
    if (this.points.length > 0) {
      this.points[this.points.length - 1] = point
    }
  }
}
