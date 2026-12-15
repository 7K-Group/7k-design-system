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
    <Radio name="penpot-radio-default" label="Default" />
    <Radio name="penpot-radio-focus" label="Focus" autoFocus />
    <Radio name="penpot-radio-selected" label="Selected" checked onChange={() => undefined} />
    <Radio name="penpot-radio-accent" label="Accent" checked className="radio-accent" onChange={() => undefined} />
    <Radio name="penpot-radio-disabled" label="Disabled" disabled />
  </div>,
};
export const CircleOnly: Story = {
  render: () => <Radio name="circle-only" aria-label="Circle only" />,
};
