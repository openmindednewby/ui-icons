import { ICON_PATHS } from './iconPaths';

describe('ICON_PATHS.eyeOff', () => {
  it('next to eye, is a distinct icon for the hidden state', () => {
    const { eye, eyeOff } = ICON_PATHS;

    const same = eyeOff.paths[0]?.d === eye.paths[0]?.d;

    expect(same).toBe(false);
  });
});
