import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radio } from './Radio';

const meta = {
  title: 'React/Components/Radio',
  component: Radio,
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'Circular 16px control with native keyboard focus, text-primary labeling, accent composition, and circle-only usage.' } },
  },
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
  render: () => <div style={{ display: 'grid', gap: 12 }}>
    <Radio name="penpot-radio" label="Default" />
    <Radio name="penpot-radio" label="Focus" autoFocus />
    <Radio name="penpot-radio" label="Selected" checked onChange={() => undefined} />
    <Radio name="penpot-radio" label="Accent" checked className="radio-accent" onChange={() => undefined} />
    <Radio name="penpot-radio" label="Disabled" disabled />
  </div>,
};
export const CircleOnly: Story = {
  render: () => <Radio name="circle-only" aria-label="Circle only" />,
};
