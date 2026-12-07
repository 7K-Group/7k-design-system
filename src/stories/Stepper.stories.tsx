import { Fragment } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const labels = ['Connect', 'Configure', 'Review'];
const themes = ['dark', 'light'] as const;
const projects = ['7kgroup', '7kminato', 'inari'] as const;
const surfaces = ['void', 'base', 'elevated'] as const;

const meta = {
  title: 'Design System/Navigation/Stepper',
  parameters: {
    layout: 'padded',
    a11y: { test: 'error' },
    docs: {
      description: {
        component:
          'CSS-only wizard progress. Inactive labels and generated counters use the theme-aware secondary text role; active and completed treatments remain unchanged.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function StepperExample({
  current,
  connectors = false,
}: {
  current: number;
  connectors?: boolean;
}) {
  return (
    <div
      data-testid="stepper-surface"
      style={{ background: 'var(--bg-void)', maxWidth: 400, padding: 16, width: '100%' }}
    >
      <ol className="stepper" aria-label="Wizard progress">
        {labels.map((label, index) => (
          <Fragment key={label}>
            <li
              className={`step${index === current ? ' active' : ''}${index < current ? ' completed' : ''}`}
              aria-current={index === current ? 'step' : undefined}
            >
              {label}
            </li>
            {connectors && index < labels.length - 1 ? (
              <li className="step-line" aria-hidden="true" style={{ display: 'block' }} />
            ) : null}
          </Fragment>
        ))}
      </ol>
    </div>
  );
}

function colorChannels(value: string): [number, number, number, number] {
  const channels = value.match(/[\d.]+/g)?.map(Number) ?? [];
  if (channels.length < 3) throw new Error(`Unsupported computed color: ${value}`);
  return [channels[0], channels[1], channels[2], channels[3] ?? 1];
}

function relativeLuminance([red, green, blue]: [number, number, number]): number {
  const linear = [red, green, blue].map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrast(foreground: string, background: string): number {
  const backgroundChannels = colorChannels(background);
  const foregroundChannels = colorChannels(foreground);
  const alpha = foregroundChannels[3];
  const composite: [number, number, number] = [
    foregroundChannels[0] * alpha + backgroundChannels[0] * (1 - alpha),
    foregroundChannels[1] * alpha + backgroundChannels[1] * (1 - alpha),
    foregroundChannels[2] * alpha + backgroundChannels[2] * (1 - alpha),
  ];
  const foregroundLuminance = relativeLuminance(composite);
  const backgroundLuminance = relativeLuminance([
    backgroundChannels[0],
    backgroundChannels[1],
    backgroundChannels[2],
  ]);
  const lighter = Math.max(foregroundLuminance, backgroundLuminance);
  const darker = Math.min(foregroundLuminance, backgroundLuminance);
  return (lighter + 0.05) / (darker + 0.05);
}

function nextFrame(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

export const InactiveContrast: Story = {
  render: () => <StepperExample current={0} />,
  play: async ({ canvas }) => {
    const list = canvas.getByRole('list', { name: 'Wizard progress' });
    const items = canvas.getAllByRole('listitem');
    const surface = canvas.getByTestId('stepper-surface');
    const root = document.documentElement;
    const originalTheme = root.getAttribute('data-theme');
    const originalProject = root.getAttribute('data-project');

    await expect(list).toHaveClass('stepper');
    await expect(items).toHaveLength(3);
    await expect(items[0]).toHaveAttribute('aria-current', 'step');
    await expect(items[1]).not.toHaveAttribute('aria-current');
    await expect(items[2]).not.toHaveAttribute('aria-current');
    await expect(getComputedStyle(items[1]).fontSize).toBe('11px');
    await expect(getComputedStyle(items[1], '::before').fontSize).toBe('11px');
    await expect(getComputedStyle(items[1], '::before').width).toBe('24px');
    await expect(getComputedStyle(items[1], '::before').height).toBe('24px');

    try {
      for (const theme of themes) {
        for (const project of projects) {
          root.setAttribute('data-theme', theme);
          root.setAttribute('data-project', project);
          for (const surfaceName of surfaces) {
            surface.style.background = `var(--bg-${surfaceName})`;
            await nextFrame();

            const inactive = items[1];
            const labelColor = getComputedStyle(inactive).color;
            const counterColor = getComputedStyle(inactive, '::before').color;
            const background = getComputedStyle(surface).backgroundColor;
            const labelContrast = contrast(labelColor, background);
            const counterContrast = contrast(counterColor, background);
            const context = `${theme}/${project}/${surfaceName}: ${labelColor} on ${background}`;

            await expect(
              labelContrast,
              `Inactive label contrast — ${context}`
            ).toBeGreaterThanOrEqual(4.5);
            await expect(
              counterContrast,
              `Inactive counter contrast — ${context}`
            ).toBeGreaterThanOrEqual(4.5);
            await expect(labelColor, `Inactive label role — ${context}`).toBe(
              theme === 'dark' ? 'rgb(176, 176, 184)' : 'rgb(107, 107, 114)'
            );
            await expect(counterColor, `Inactive counter role — ${context}`).toBe(labelColor);
          }
        }
      }
    } finally {
      if (originalTheme === null) root.removeAttribute('data-theme');
      else root.setAttribute('data-theme', originalTheme);
      if (originalProject === null) root.removeAttribute('data-project');
      else root.setAttribute('data-project', originalProject);
      surface.style.background = 'var(--bg-void)';
      await nextFrame();
    }
  },
};

export const States: Story = {
  render: () => <StepperExample current={1} connectors />,
};
