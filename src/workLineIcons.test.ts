import { iconPaintOf } from './iconPaint';
import { IconStyle } from './IconStyle';
import { ICON_PATHS } from './iconPaths';
import { WORK_LINE_ICONS } from './workLineIcons';

const EARLIER = { tickLine: 'm7.5 12.5 3 3 6-6.5', clockLine: 'M12 7v5l3 2' };

describe('WORK_LINE_ICONS', () => {
  it('with the sixteen work icons, registers each one as a line icon', () => {
    const names = Object.keys(WORK_LINE_ICONS) as Array<keyof typeof WORK_LINE_ICONS>;

    const styles = names.map((name) => ICON_PATHS[name].style);

    expect(styles).toEqual(Array.from({ length: 16 }, () => IconStyle.Line));
  });

  it('with the larger tick and the ringed clock added, keeps the drawings of the earlier two', () => {
    const drawn = { tickLine: ICON_PATHS.tickLine.paths[0]?.d, clockLine: ICON_PATHS.clockLine.paths[0]?.d };

    expect(drawn).toEqual(EARLIER);
  });
});

describe('iconPaintOf line width', () => {
  it.each([
    ['no line width', undefined, 1.8],
    ['a line width of 2.6', 2.6, 2.6],
  ])('with %s, strokes a line icon at the expected width', (_name, lineWidth, expected) => {
    const paint = iconPaintOf(IconStyle.Line, 'currentColor', lineWidth);

    expect(paint.strokeWidth).toBe(expected);
  });

  it('with a line width on a fill icon, draws no stroke', () => {
    const paint = iconPaintOf(IconStyle.Fill, 'currentColor', 3);

    expect(paint).toEqual({ fill: 'currentColor' });
  });
});
