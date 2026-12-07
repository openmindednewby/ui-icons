import { iconPaintOf } from './iconPaint';
import { IconStyle } from './IconStyle';

describe('iconPaintOf', () => {
  it('with no style, fills with the colour and draws no stroke', () => {
    const paint = iconPaintOf(undefined, 'currentColor');

    expect(paint).toEqual({ fill: 'currentColor' });
  });

  it('with the line style, strokes with the colour and leaves the fill empty', () => {
    const paint = iconPaintOf(IconStyle.Line, 'currentColor');

    expect(paint).toEqual({ fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' });
  });
});
