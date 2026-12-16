import { IconStyle } from './IconStyle';
import { ICON_PATHS, type IconName } from './iconPaths';

const HISTORY_KIND_ICONS = ['swapLine', 'playLine', 'flagLine', 'searchLine', 'noteLine', 'paperclipLine', 'personLine', 'banLine'];

describe('ICON_PATHS history kind icons', () => {
  it.each(HISTORY_KIND_ICONS)('%s, is a registered line icon', (name) => {
    const registry: Partial<Record<string, { style?: IconStyle }>> = ICON_PATHS;

    const style = registry[name as IconName]?.style;

    expect(style).toBe(IconStyle.Line);
  });
});
