// LineShape.ts
import { Shape } from './Shape'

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
}
