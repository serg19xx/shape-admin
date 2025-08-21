import { Shape } from '@/svg-core/shapes/Shape'
import type { ShapeType } from '@/svg-core/types/ShapeTypes'
import type { EllipseShapeJSON } from '@/svg-core/types/ShapeJSON'

export class EllipseShape extends Shape {
  rx: number
  ry: number
  fill: string
  strokeColor: string
  strokeWidth: number

  constructor(
    id: string,
    name: string,
    rx: number,
    ry: number,
    fill = '#cccccc',
    strokeColor = '#000000',
    strokeWidth = 1,
  ) {
    super(id, name, 'ellipse' as ShapeType)
    this.rx = rx
    this.ry = ry
    this.fill = fill
    this.strokeColor = strokeColor
    this.strokeWidth = strokeWidth
  }

  renderSVG(): string {
    return `<ellipse
      cx="${this.x + this.rx}"
      cy="${this.y + this.ry}"
      rx="${this.rx}"
      ry="${this.ry}"
      fill="${this.fill}"
      stroke="${this.strokeColor}"
      stroke-width="${this.strokeWidth}"
      transform="rotate(${this.rotation} ${this.x + this.rx} ${this.y + this.ry}) scale(${this.scaleX} ${this.scaleY})"
    />`
  }

  toJSON() {
    return {
      ...super.toJSON(),
      rx: this.rx,
      ry: this.ry,
      fill: this.fill,
      strokeColor: this.strokeColor,
      strokeWidth: this.strokeWidth,
    }
  }

  static fromJSON(json: EllipseShapeJSON): EllipseShape {
    const ellipse = new EllipseShape(
      json.id,
      json.name,
      json.rx,
      json.ry,
      json.fill,
      json.strokeColor,
      json.strokeWidth,
    )
    Object.assign(ellipse, json)
    return ellipse
  }
}
