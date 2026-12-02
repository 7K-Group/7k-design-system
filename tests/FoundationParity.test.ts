import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const tokens = readFileSync(resolve(__dirname, '../src/css/tokens.css'), 'utf8');
const themes = readFileSync(resolve(__dirname, '../src/css/themes.css'), 'utf8');
const base = readFileSync(resolve(__dirname, '../src/css/base.css'), 'utf8');
const animations = readFileSync(resolve(__dirname, '../src/css/animations.css'), 'utf8');
const components = readFileSync(resolve(__dirname, '../src/css/components.css'), 'utf8');

function cssDeclarations(css: string, selector: string): string {
  const start = css.indexOf(selector);
  expect(start, `Missing selector ${selector}`).toBeGreaterThanOrEqual(0);
  const open = css.indexOf('{', start);
  const close = css.indexOf('}', open);
  return css.slice(open + 1, close);
}

function declarations(selector: string): string {
  return cssDeclarations(base, selector);
}

describe('Penpot revn 331 foundation parity', () => {
  it('maps only the dark placeholder role to neutral 300', () => {
    expect(tokens).toContain('--text-placeholder: var(--neutral-300);');
    expect(tokens).not.toContain('--text-placeholder: var(--neutral-500);');
    expect(themes.match(/--text-placeholder: var\(--neutral-400\);/g)).toHaveLength(2);
  });

  it('retains responsive display sizing with the 96px Penpot upper stop', () => {
    expect(tokens).toContain('--text-display: clamp(48px, 8vw, 96px);');
  });

  it.each([
    ['.display {', { 'line-height': '1.2', 'letter-spacing': '-0.04em' }],
    ['h1,\n.h1 {', { 'line-height': '1.2', 'letter-spacing': 'var(--tracking-tighter)' }],
    ['h2,\n.h2 {', { 'line-height': '1.2', 'letter-spacing': 'var(--tracking-tighter)' }],
    ['h3,\n.h3 {', { 'line-height': '1.2', 'letter-spacing': 'var(--tracking-tight)' }],
    ['h4,\n.h4 {', { 'line-height': '1.2', 'letter-spacing': 'var(--tracking-tight)' }],
    ['.body-lg {', { 'line-height': '1.2', 'letter-spacing': 'var(--tracking-normal)' }],
    ['.body {', { 'line-height': '1.2', 'letter-spacing': 'var(--tracking-normal)' }],
    ['.body-sm {', { 'line-height': '1.2', 'letter-spacing': 'var(--tracking-normal)' }],
    ['.caption {', { 'line-height': '1.2', 'letter-spacing': 'var(--tracking-wide)' }],
    ['.mono-label {', { 'line-height': '1.2', 'letter-spacing': 'var(--tracking-wider)' }],
    ['.mono-body {', { 'line-height': '1.2', 'letter-spacing': 'var(--tracking-normal)' }],
  ])('maps the complete typography style for %s', (selector, expected) => {
    const block = declarations(selector);
    for (const [property, value] of Object.entries(expected)) {
      expect(block).toContain(`${property}: ${value};`);
    }
  });

  it('provides the registered pixel-display typography composition', () => {
    const block = declarations('.pixel-display {');
    expect(block).toContain('font-family: var(--font-pixel);');
    expect(block).toContain('font-size: var(--text-4xl);');
    expect(block).toContain('font-weight: var(--weight-regular);');
    expect(block).toContain('line-height: 1.2;');
    expect(block).toContain('letter-spacing: var(--tracking-normal);');
  });

  it('maps Modal and Drawer dimensions with a shared 60% scrim', () => {
    for (const [selector, width] of [
      ['.modal-sm {', '360px'],
      ['.modal-md {', '424px'],
      ['.modal-lg {', '560px'],
    ] as const) {
      const block = cssDeclarations(components, selector);
      expect(block).toContain(`width: ${width};`);
      expect(block).toContain('max-width: calc(100vw - 32px);');
    }
    expect(cssDeclarations(components, '.modal-backdrop,\n.drawer-backdrop {')).toContain(
      'background: rgb(0 0 0 / 60%);'
    );
    const drawer = cssDeclarations(components, '.drawer {');
    expect(drawer).toContain('width: 320px;');
    expect(drawer).toContain('max-width: calc(100vw - 32px);');
  });

  it('maps Select secondary text and linked chevron without changing input roles', () => {
    expect(cssDeclarations(components, '.select-shell {')).toContain('position: relative;');
    expect(cssDeclarations(components, '.select-shell[hidden] {')).toContain('display: none;');
    const legacySelect = cssDeclarations(components, '.select-native {\n  appearance: none;');
    expect(legacySelect).toContain('appearance: none;');
    expect(legacySelect).toContain('background-image: url(');
    expect(legacySelect).toContain('color: var(--text-secondary);');
    expect(legacySelect).toContain('padding-right: 36px;');
    const select = cssDeclarations(components, '.select-shell .select-native {');
    expect(select).toContain('background-image: none;');
    expect(select).toContain('padding-right: 44px;');
    const chevron = cssDeclarations(components, '.select-shell .select-chevron {');
    expect(chevron).toContain('pointer-events: none;');
    expect(chevron).toContain('color: var(--text-secondary);');
  });

  it('uses circular Radio geometry and text-primary while preserving focus', () => {
    expect(cssDeclarations(components, '.radio {')).toContain('color: var(--text-primary);');
    expect(cssDeclarations(components, '.radio-circle {')).toContain('border-radius: 50%;');
    expect(
      cssDeclarations(
        components,
        '.radio.selected .radio-circle::after,\n.radio:has(input:checked) .radio-circle::after {'
      )
    ).toContain('border-radius: 50%;');
    expect(components).toContain('.radio:has(input:checked) .radio-circle');
    expect(components).toContain('.radio-accent:has(input:checked) .radio-circle');
    expect(components).toContain('.radio:has(input:focus-visible) .radio-circle');
  });

  it('provides generic page-header and filter-bar CSS without Inari sticky positioning', () => {
    for (const selector of [
      '.page-header {',
      '.page-header-breadcrumb {',
      '.page-header-row {',
      '.page-header-title {',
      '.page-header-lede {',
      '.page-header-actions {',
      '.filter-bar {',
      '.filter-bar .tag-group {',
      '.filter-bar .tag {',
      '.filter-bar-search {',
    ]) {
      expect(cssDeclarations(components, selector).length).toBeGreaterThan(0);
    }
    const filter = cssDeclarations(components, '.filter-bar {');
    expect(filter).not.toContain('position: sticky');
    expect(filter).not.toContain('top: 56px');
    expect(filter).not.toContain('z-index');
  });

  it('wires LoaderCircle to the preserved stepped rotation', () => {
    expect(animations).toContain('@keyframes spin-steps');
    expect(animations).toContain('.icon-loader-circle > svg');
    expect(animations).toContain('animation: spin-steps 0.8s steps(8) infinite;');
  });

  it('preserves dynamic glow, outline, and code-only fluid body behavior', () => {
    expect(tokens).toContain(
      '--shadow-glow: 0 0 0 1px var(--brand-primary), 0 0 24px var(--brand-primary-glow);'
    );
    expect(base).toContain('font-size: var(--text-body-fluid);');
    expect(declarations('body {')).toContain('line-height: 1.6;');
  });
});
