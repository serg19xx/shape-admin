import type { Shape } from '../shapes/Shape'
import type { ShapeJSON } from '../types/ShapeJSON'

import { RectShape } from '../shapes/RectShape'
import { CircleShape } from '../shapes/CircleShape'
import { EllipseShape } from '../shapes/EllipseShape'
import { LineShape } from '../shapes/LineShape'
import { PathShape } from '../shapes/PathShape'
import { SmoothShape } from '../shapes/SmoothShape'
import { CompositeShape } from '../shapes/CompositeShape'

export class ShapeFactory {
  static fromJSON(json: ShapeJSON & { type: string }): Shape {
    const shapeJson = json as ShapeJSON
    switch (shapeJson.type) {
      case 'rect':
        return RectShape.fromJSON(shapeJson)
      case 'circle':
        return CircleShape.fromJSON(shapeJson)
      case 'ellipse':
        return EllipseShape.fromJSON(shapeJson)
      case 'line':
        return LineShape.fromJSON(shapeJson)
      case 'path':
        return PathShape.fromJSON(shapeJson)
      case 'smooth':
        return SmoothShape.fromJSON(shapeJson)
      case 'composite':
        return CompositeShape.fromJSON(shapeJson)
      default:
        throw new Error(`Unknown shape type: ${shapeJson}`)
    }
  }
}
