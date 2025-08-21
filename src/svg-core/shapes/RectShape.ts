import { Shape } from '@/svg-core/shapes/Shape'
import type { RectShapeJSON } from '@/svg-core/types/ShapeJSON'

export class RectShape extends Shape {
  width: number
  height: number

  constructor(
    id: string,
    name: string,
    width: number,
    height: number,
    fill = '#cccccc',
    strokeColor = '#000000',
    strokeWidth = 1,
  ) {
    super(id, name, 'rect', fill, strokeColor, strokeWidth)
    this.width = width
    this.height = height
  }

  renderSVG(): string {
    return `<rect
      x="${this.x}" y="${this.y}"
      width="${this.width}" height="${this.height}"
      fill="${this.fill}"
      stroke="${this.strokeColor}"
      stroke-width="${this.strokeWidth}"
      transform="rotate(${this.rotation} ${this.x + this.width / 2} ${this.y + this.height / 2}) scale(${this.scaleX} ${this.scaleY})"
    />`
  }

  toJSON() {
    return {
      ...super.toJSON(),
      width: this.width,
      height: this.height,
      fill: this.fill,
      strokeColor: this.strokeColor,
      strokeWidth: this.strokeWidth,
    }
  }

  static fromJSON(json: RectShapeJSON): RectShape {
    const rect = new RectShape(
      json.id,
      json.name,
      json.width,
      json.height,
      json.fill,
      json.strokeColor,
      json.strokeWidth,
    )
    Object.assign(rect, json)
    return rect
  }
}
