import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const components = readFileSync(resolve(__dirname, '../src/css/components.css'), 'utf8');

function declarations(selector: string): string {
  const start = components.indexOf(selector);
  expect(start, `Missing selector ${selector}`).toBeGreaterThanOrEqual(0);
  const open = components.indexOf('{', start);
  const close = components.indexOf('}', open);
  return components.slice(open + 1, close);
}

describe('Stepper inactive text contrast', () => {
  it('uses the theme-aware secondary role for inactive labels and counters', () => {
    for (const selector of ['.step {', '.step::before {']) {
      const block = declarations(selector);
      expect(block).toContain('color: var(--text-secondary);');
      expect(block).not.toContain('color: rgba(255, 255, 255, 0.25);');
    }
  });

  it('preserves Stepper typography, geometry, and other state rules', () => {
    const step = declarations('.step {');
    expect(step).toContain('font-family: var(--font-mono);');
    expect(step).toContain('font-size: 11px;');
    expect(step).toContain('font-weight: 600;');
    expect(step).toContain('letter-spacing: 0.06em;');

    const counter = declarations('.step::before {');
    expect(counter).toContain('width: 24px;');
    expect(counter).toContain('height: 24px;');
    expect(counter).toContain('border: 2px solid rgba(255, 255, 255, 0.25);');
    expect(counter).toContain('font-size: 11px;');
    expect(counter).toContain('font-weight: 700;');

    expect(declarations('.step.active {')).toContain('color: var(--color-paper);');
    const activeCounter = declarations('.step.active::before {');
    expect(activeCounter).toContain('border-color: var(--color-paper);');
    expect(activeCounter).toContain('color: var(--color-paper);');

    expect(declarations('.step.completed {')).toContain('color: rgba(255, 255, 255, 0.5);');
    const completedCounter = declarations('.step.completed::before {');
    expect(completedCounter).toContain('background: var(--color-paper);');
    expect(completedCounter).toContain('color: var(--color-ink);');
    expect(completedCounter).toContain('border-color: var(--color-paper);');

    expect(declarations('.step-line {')).toContain('background: rgba(255, 255, 255, 0.12);');
    expect(declarations('.step.completed + .step-line {')).toContain(
      'background: var(--color-paper);'
    );
  });
});
