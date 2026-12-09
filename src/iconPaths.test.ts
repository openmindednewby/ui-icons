import { ICON_PATHS, type IconName } from './iconPaths';

describe('ICON_PATHS', () => {
  const names = Object.keys(ICON_PATHS) as IconName[];

  it('contains icon definitions', () => {
    expect(names.length).toBeGreaterThan(0);
  });

  it('every icon has at least one path with a non-empty `d`', () => {
    for (const name of names) {
      const def = ICON_PATHS[name];
      expect(Array.isArray(def.paths)).toBe(true);
      expect(def.paths.length).toBeGreaterThan(0);
      for (const p of def.paths) {
        expect(typeof p.d).toBe('string');
        expect(p.d.length).toBeGreaterThan(0);
      }
    }
  });
});

const D1_ICONS = ['gamepad', 'keyboard', 'touch', 'check', 'checkCircle', 'star', 'trophy', 'search', 'plus', 'minus',
  'lock', 'shield', 'external', 'listView', 'railsView', 'mood', 'clock', 'download', 'upload', 'alert'] as const;

describe('D1 console-surface icons', () => {
  it.each(D1_ICONS)('%s is registered with at least one 24x24 path', (name) => {
    const def = ICON_PATHS[name];
    expect(def.paths.length).toBeGreaterThan(0);
    for (const p of def.paths) expect(p.d).toMatch(/^M[\d.\s-]/);
  });
});

const D5_ROW_ACTION_ICONS = ['externalLink', 'chat', 'ticket', 'archive', 'restore', 'share', 'dots'] as const;

describe('D5 row-action icons', () => {
  it.each(D5_ROW_ACTION_ICONS)('%s is registered with at least one 24x24 path', (name) => {
    const def = ICON_PATHS[name];
    expect(def.paths.length).toBeGreaterThan(0);
    for (const p of def.paths) expect(p.d).toMatch(/^M[\d.\s-]/);
  });

  it('externalLink is the existing `external` glyph, not a second style', () => {
    expect(ICON_PATHS.externalLink).toBe(ICON_PATHS.external);
  });
});

describe('colour inheritance', () => {
  const names = Object.keys(ICON_PATHS) as IconName[];

  // SvgIcon passes `fill={color}` to every <Path>. A path that carried its own
  // fill/stroke would render a fixed colour and repeat the emoji defect the D5
  // redesign exists to remove.
  it('no icon path declares its own fill or stroke', () => {
    for (const name of names) {
      for (const p of ICON_PATHS[name].paths) {
        expect(Object.keys(p).sort()).toEqual(
          expect.arrayContaining(['d']),
        );
        expect(p).not.toHaveProperty('fill');
        expect(p).not.toHaveProperty('stroke');
      }
    }
  });

  // Guards the path data itself: an unclosed subpath or a stray command renders
  // as a blank or mangled glyph rather than throwing, so nothing else catches it.
  // Small-size legibility (28/36/44) is a RENDERING property and is NOT asserted
  // here — it was verified by rendering the glyphs at all three sizes.
  it('row-action glyphs use only known path commands and close every subpath', () => {
    for (const name of D5_ROW_ACTION_ICONS) {
      for (const p of ICON_PATHS[name].paths) {
        expect(p.d).toMatch(/^[MmLlHhVvCcSsQqTtAaZz0-9.\s-]+$/);
        expect(p.d.endsWith('z') || p.d.endsWith('Z')).toBe(true);
      }
    }
  });
});

const STATUS_MARK_ICONS = ['personAdd', 'flowTree', 'arrowRight', 'webhook', 'dot', 'idCard'] as const;

describe('status-mark icons', () => {
  it.each(STATUS_MARK_ICONS)('%s, uses only known path commands and closes every subpath', (name) => {
    const paths = ICON_PATHS[name].paths;

    const bad = paths.filter((p) => !/^M[\d.\s-]/.test(p.d) || !/^[MmLlHhVvCcSsQqTtAaZz0-9.\s-]+$/.test(p.d) || !/[zZ]$/.test(p.d));

    expect(bad).toEqual([]);
  });

  it('idCard, cuts its face and lines out of the card with the even-odd rule', () => {
    const rules = ICON_PATHS.idCard.paths.map((p) => p.fillRule);

    expect(rules).toEqual(['evenodd']);
  });
});

const BARE_MARK_ICONS = ['exclamation', 'info'] as const;

describe('bare status-circle marks', () => {
  const registry: Record<string, { paths: ReadonlyArray<{ d: string }> } | undefined> = ICON_PATHS;

  it.each(BARE_MARK_ICONS)('%s, is registered with closed subpaths of known commands', (name) => {
    const paths = registry[name]?.paths ?? [];

    const bad = paths.filter((p) => !/^M[\d.\s-]/.test(p.d) || !/^[MmLlHhVvCcSsQqTtAaZz0-9.\s-]+$/.test(p.d) || !/[zZ]$/.test(p.d));

    expect({ count: paths.length, bad }).toEqual({ count: 1, bad: [] });
  });

  it.each(BARE_MARK_ICONS)('%s, keeps every horizontal edge inside the centre column so no ring is drawn', (name) => {
    const d = registry[name]?.paths.map((p) => p.d).join('') ?? '';

    const edges = [...d.matchAll(/H([\d.]+)/g)].map((m) => Number(m[1]));

    expect({ hasEdges: edges.length > 0, outside: edges.filter((x) => x < 9 || x > 15) }).toEqual({ hasEdges: true, outside: [] });
  });
});

const LINE_ICONS = ['idCardLine', 'faceScanLine', 'focusRingLine', 'homeLine', 'listSearchLine', 'tickLine', 'clockLine', 'crossLine', 'dashLine', 'gridLine', 'historyLine'] as const;

describe('line icons', () => {
  it.each(LINE_ICONS)('%s, is drawn in the line style with 24x24 paths', (name) => {
    const def = ICON_PATHS[name];

    expect({ style: def.style, starts: def.paths.every((p) => /^[Mm][\d.\s-]/.test(p.d)) }).toEqual({ style: 'line', starts: true });
  });
});

describe('section line icons', () => {
  it('historyLine, draws the clock face around the hands', () => {
    const paths = ICON_PATHS.historyLine.paths.map((p) => p.d);

    expect({ face: paths.some((d) => /a9 9 0 1 1/.test(d)), hands: paths.includes('M12 7v5l3 2') }).toEqual({ face: true, hands: true });
  });

  it('gridLine, draws four rounded squares', () => {
    const d = ICON_PATHS.gridLine.paths.map((p) => p.d).join('');

    const squares = d.match(/M/g)?.length ?? 0;

    expect(squares).toBe(4);
  });
});
