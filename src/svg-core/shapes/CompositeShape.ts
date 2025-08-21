import { Shape } from './Shape'
import { ShapeFactory } from '@/svg-core/shapeFactory/ShapeFactory'
import type { CompositeShapeJSON, ShapeJSON } from '../types/ShapeJSON'

export class CompositeShape extends Shape {
  children: Shape[] = []

  constructor(id: string, name: string) {
    super(id, name, 'composite')
  }

  add(shape: Shape) {
    this.children.push(shape)
  }

  renderSVG(): string {
    return `<g
      transform="rotate(\${this.rotation} \${this.x} \${this.y}) scale(\${this.scaleX} \${this.scaleY})">
      \${this.children.map(child => child.renderSVG()).join('\n')}
    </g>`
  }

  toJSON() {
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
      children: this.children.map((child) => child.toJSON()),
    }
  }

  static fromJSON(json: CompositeShapeJSON): CompositeShape {
    const group = new CompositeShape(json.id, json.name)
    Object.assign(group, json)

    if (json.children?.length) {
      group.children = json.children.map((child: ShapeJSON) => ShapeFactory.fromJSON(child))
    }

    return group
  }
}
