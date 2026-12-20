import { ICON_PATHS } from './iconPaths';

describe('ICON_PATHS.sync', () => {
  it('next to refresh, is a distinct icon with two arrow heads', () => {
    const { refresh } = ICON_PATHS;

    const path = ICON_PATHS.sync.paths[0].d;

    expect(path).not.toBe(refresh.paths[0].d);
    expect(path.match(/V1L8 5l4 4|l4-4-4-4/g)).toHaveLength(2);
  });
});
