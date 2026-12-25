import { IconStyle } from './IconStyle';

export interface IconPaint {
  fill: string;
  stroke?: string;
  strokeWidth?: number;
  strokeLinecap?: 'round';
  strokeLinejoin?: 'round';
}

const NO_FILL = 'none';
const LINE_WIDTH = 1.8;

/** The SVG paint of an icon: the colour as fill, or for line icons a round-capped stroke with no fill, `lineWidth` wide. */
export function iconPaintOf(style: IconStyle | undefined, color: string, lineWidth: number = LINE_WIDTH): IconPaint {
  if (style !== IconStyle.Line) return { fill: color };
  return { fill: NO_FILL, stroke: color, strokeWidth: lineWidth, strokeLinecap: 'round', strokeLinejoin: 'round' };
}
