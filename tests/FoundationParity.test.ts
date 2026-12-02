import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const tokens = readFileSync(resolve(__dirname, '../src/css/tokens.css'), 'utf8');
const themes = readFileSync(resolve(__dirname, '../src/css/themes.css'), 'utf8');
const base = readFileSync(resolve(__dirname, '../src/css/base.css'), 'utf8');
const animations = readFileSync(resolve(__dirname, '../src/css/animations.css'), 'utf8');

function declarations(selector: string): string {
  const start = base.indexOf(selector);
  expect(start, `Missing selector ${selector}`).toBeGreaterThanOrEqual(0);
  const open = base.indexOf('{', start);
  const close = base.indexOf('}', open);
  return base.slice(open + 1, close);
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
