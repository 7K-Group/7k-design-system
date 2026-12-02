import { createElement } from 'react';
import type { IconProps } from '../types';
import { iconGlyphs } from './icon-data';

const aliases: Record<string, string> = {
  icon: 'clock',
  close: 'x',
  success: 'circle-check-big',
  danger: 'circle-x',
  warning: 'triangle-alert',
};

export function Icon({ name, size = 24, className = '', style }: IconProps) {
  const canonicalName = aliases[name] ?? name;
  const glyph = iconGlyphs[canonicalName];
  if (!glyph) return null;

  const classes = ['icon', name === 'loader-circle' ? 'icon-loader-circle' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <span
      className={classes}
      style={{
        display: 'inline-flex',
        width: size,
        height: size,
        lineHeight: 0,
        ...style,
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="100%"
        height="100%"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        {glyph.map((node, index) =>
          createElement(node.tag, { ...node.attributes, key: `${canonicalName}-${index}` })
        )}
      </svg>
    </span>
  );
}
