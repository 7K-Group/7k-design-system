import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from './Icon';
import { iconGlyphs } from './icon-data';
import type { IconName } from '../types';

const canonicalNames = Object.keys(iconGlyphs) as IconName[];
const aliases: Array<[IconName, IconName]> = [
  ['icon', 'clock'],
  ['close', 'x'],
  ['success', 'circle-check-big'],
  ['danger', 'circle-x'],
  ['warning', 'triangle-alert'],
];

const meta = {
  title: 'React/Components/Icon',
  component: Icon,
  args: { name: 'search' },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'The 34 canonical Lucide glyphs from Penpot revn 331. All use currentColor, a 24px viewBox, 2px strokes, and round caps/joins. Legacy aliases remain supported.',
      },
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

function IconGrid({ names }: { names: IconName[] }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(128px, 1fr))', gap: 16 }}>
      {names.map((name) => (
        <div key={name} style={{ display: 'grid', justifyItems: 'center', gap: 8, padding: 12, border: '1px solid var(--border-default)' }}>
          <Icon name={name} />
          <span className="mono-label" style={{ textAlign: 'center' }}>{name}</span>
        </div>
      ))}
    </div>
  );
}

export const Canonical: Story = {
  render: () => <IconGrid names={canonicalNames} />,
};

export const LegacyAliases: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {aliases.map(([alias, canonical]) => (
        <div key={alias} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Icon name={alias} />
          <span className="mono-label">{alias} → {canonical}</span>
          <Icon name={canonical} />
        </div>
      ))}
    </div>
  ),
};

export const LoaderCircle: Story = {
  render: () => <Icon name="loader-circle" size={32} />,
};
