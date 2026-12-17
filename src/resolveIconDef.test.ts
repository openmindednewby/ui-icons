import { resolveIconDef } from './resolveIconDef';

const triangle = { paths: [{ d: 'M12 4l8 16H4z' }] };

describe('resolveIconDef', () => {
  it('with an unknown name, returns undefined and reports one warning naming the icon', () => {
    const report = jest.fn();

    const def = resolveIconDef({ triangle }, 'no-such-icon', report);

    expect(def).toBeUndefined();
    expect(report).toHaveBeenCalledTimes(1);
    expect(report.mock.calls[0][0]).toContain('no-such-icon');
  });

  it('with the same unknown name twice, warns only the first time', () => {
    const report = jest.fn();
    resolveIconDef({ triangle }, 'twice-missing', report);

    resolveIconDef({ triangle }, 'twice-missing', report);

    expect(report).toHaveBeenCalledTimes(1);
  });

  it('with a name that only exists on the object prototype, returns undefined', () => {
    const report = jest.fn();

    const def = resolveIconDef({ triangle }, 'toString', report);

    expect(def).toBeUndefined();
  });

  it('with a definition that has no style, returns it without a warning', () => {
    const report = jest.fn();

    const def = resolveIconDef({ triangle }, 'triangle', report);

    expect(def).toBe(triangle);
    expect(report).not.toHaveBeenCalled();
  });

  it('with a definition that has no paths, returns undefined and warns', () => {
    const report = jest.fn();

    const def = resolveIconDef({ broken: {} as typeof triangle }, 'broken', report);

    expect(def).toBeUndefined();
    expect(report).toHaveBeenCalledTimes(1);
  });
});
