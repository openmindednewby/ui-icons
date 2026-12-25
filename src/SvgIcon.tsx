/**
 * Lightweight SVG icon component.
 *
 * Renders icons from the `iconPaths` registry using react-native-svg.
 * Zero font loading, zero network requests — each icon is a few hundred
 * bytes of inline SVG path data.
 */
import React from 'react';

import { Platform } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { iconPaintOf } from './iconPaint';
import { ICON_PATHS } from './iconPaths';
import { resolveIconDef, warnInDev } from './resolveIconDef';
import { buildSvgA11yProps } from './svgA11yProps';

import type { IconName } from './iconPaths';

const DEFAULT_SIZE = 24;
const DEFAULT_COLOR = '#000000';
const VIEWBOX = '0 0 24 24';

export interface SvgIconProps {
  name: IconName;
  size?: number;
  color?: string;
  /** Stroke width of a line icon on the 24 px grid; omitted, 1.8. Fill icons ignore it. */
  lineWidth?: number;
  testID?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

export const SvgIcon = ({
  name,
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
  lineWidth,
  testID,
  accessibilityLabel,
  accessibilityHint,
}: SvgIconProps): React.ReactElement | null => {
  const iconDef = resolveIconDef(ICON_PATHS, name, warnInDev);
  if (iconDef === undefined) return null;
  const paint = iconPaintOf(iconDef.style, color, lineWidth);
  const a11yProps = buildSvgA11yProps(Platform.OS, { testID, accessibilityLabel, accessibilityHint });

  return (
    <Svg
      {...a11yProps}
      {...paint}
      height={size}
      viewBox={VIEWBOX}
      width={size}
    >
      {iconDef.paths.map((p) => (
        <Path
          key={p.d}
          d={p.d}
          {...paint}
          fillRule={p.fillRule}
        />
      ))}
    </Svg>
  );
};

export default SvgIcon;
