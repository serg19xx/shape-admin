import type { Svg } from '@svgdotjs/svg.js'
import type { Shape as SvgShape } from '@svgdotjs/svg.js'

export class IDGenerator {
  static generate(prefix: string = 'shape'): string {
    return `${prefix}-${Math.random().toString(36).substring(2, 9)}`
  }
}

export function getElementById(svgCanvas: Svg | null, id: string): SvgShape | null {
  return (svgCanvas?.findOne(`[data-id="${id}"]`) as SvgShape) ?? null
}
