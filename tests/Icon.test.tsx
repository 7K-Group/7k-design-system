/** @vitest-environment jsdom */
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Icon } from '../src/react';
import type { IconName } from '../src/react';

const canonicalNames = [
  'building-2',
  'check',
  'chevron-down',
  'chevron-left',
  'chevron-right',
  'chevron-up',
  'chevrons-up-down',
  'circle',
  'circle-check-big',
  'circle-user-round',
  'circle-x',
  'clock',
  'copy',
  'download',
  'external-link',
  'folder-git-2',
  'git-branch',
  'git-fork',
  'globe',
  'info',
  'key-round',
  'layout-grid',
  'list',
  'loader-circle',
  'log-out',
  'menu',
  'minus',
  'moon',
  'plus',
  'search',
  'shield-alert',
  'sun',
  'triangle-alert',
  'x',
] as const;

function renderIcon(name: string, size?: number) {
  return render(<Icon name={name as IconName} size={size} />);
}

describe('canonical Lucide icon contract', () => {
  it.each(canonicalNames)('renders %s with the shared 24px SVG contract', (name) => {
    const { container } = renderIcon(name);
    const svg = container.querySelector('svg');
    expect(svg, `Missing canonical icon ${name}`).not.toBeNull();
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24');
    expect(svg).toHaveAttribute('width', '100%');
    expect(svg).toHaveAttribute('height', '100%');
    expect(svg).toHaveAttribute('fill', 'none');
    expect(svg).toHaveAttribute('stroke', 'currentColor');
    expect(svg).toHaveAttribute('stroke-width', '2');
    expect(svg).toHaveAttribute('stroke-linecap', 'round');
    expect(svg).toHaveAttribute('stroke-linejoin', 'round');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('focusable', 'false');
    expect(svg?.children.length).toBeGreaterThan(0);
  });

  it.each([
    ['icon', 'clock'],
    ['close', 'x'],
    ['success', 'circle-check-big'],
    ['danger', 'circle-x'],
    ['warning', 'triangle-alert'],
  ])('preserves %s as an alias of %s', (alias, canonical) => {
    const aliasRender = renderIcon(alias);
    const canonicalRender = renderIcon(canonical);
    expect(aliasRender.container.querySelector('svg')?.innerHTML).toBe(
      canonicalRender.container.querySelector('svg')?.innerHTML
    );
  });

  it('sizes the rendered SVG and its wrapper together', () => {
    const { container } = renderIcon('search', 16);
    const wrapper = container.firstElementChild;
    expect(wrapper).toHaveStyle({ width: '16px', height: '16px' });
    expect(container.querySelector('svg')).toHaveAttribute('width', '100%');
    expect(container.querySelector('svg')).toHaveAttribute('height', '100%');
  });

  it('uses exact CircleCheckBig geometry instead of the legacy substitute', () => {
    const { container } = renderIcon('circle-check-big');
    expect([...container.querySelectorAll('path')].map((path) => path.getAttribute('d'))).toEqual([
      'M21.801 10A10 10 0 1 1 17 3.335',
      'm9 11 3 3L22 4',
    ]);
  });

  it('keeps ExternalLink transparent and exposes the LoaderCircle animation hook', () => {
    const external = renderIcon('external-link').container;
    expect(external.querySelector('rect')).toBeNull();
    expect(external.querySelectorAll('path')).toHaveLength(3);

    const loader = renderIcon('loader-circle').container;
    expect(loader.firstElementChild).toHaveClass('icon-loader-circle');
    expect(loader.querySelector('path')).toHaveAttribute('d', 'M21 12a9 9 0 1 1-6.219-8.56');
  });

  it('returns null for an unknown icon', () => {
    const { container } = renderIcon('not-registered');
    expect(container.firstChild).toBeNull();
  });
});
