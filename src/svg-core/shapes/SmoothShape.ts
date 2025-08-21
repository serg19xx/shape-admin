// SmoothShape.ts
import { Shape } from './Shape'
import type { SmoothShapeJSON } from '@/svg-core/types/ShapeJSON'

export class SmoothShape extends Shape {
  d: string
  strokeColor: string
  strokeWidth: number

  constructor(id: string, name: string, d: string, strokeColor = '#000000', strokeWidth = 1) {
    super(id, name, 'composite')
    this.d = d
    this.strokeColor = strokeColor
    this.strokeWidth = strokeWidth
  }

  renderSVG(): string {
    return `<path d="${this.d}" stroke="${this.strokeColor}" stroke-width="${this.strokeWidth}" fill="none" />`
  }

  toJSON() {
    return {
      ...super.toJSON(),
      d: this.d,
      strokeColor: this.strokeColor,
      strokeWidth: this.strokeWidth,
    }
  }

  static fromJSON(json: SmoothShapeJSON): SmoothShape {
    const smooth = new SmoothShape(json.id, json.name, json.d, json.strokeColor, json.strokeWidth)
    Object.assign(smooth, json)
    return smooth
  }
}
