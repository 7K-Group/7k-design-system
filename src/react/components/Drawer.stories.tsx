import type { Meta, StoryObj } from '@storybook/react-vite';
import { Drawer } from './Drawer';

const meta = {
  title: 'React/Components/Drawer',
  component: Drawer,
  args: { open: true, onClose: () => undefined },
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Left/right 320px Drawer with a viewport cap and the shared 60% scrim.' } },
  },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Left: Story = {
  render: () => <Drawer open side="left" onClose={() => undefined} aria-label="Left drawer"><h2>Left</h2><p className="body">320px panel, 60% scrim.</p></Drawer>,
};
export const Right: Story = {
  render: () => <Drawer open side="right" onClose={() => undefined} aria-label="Right drawer"><h2>Right</h2><p className="body">320px panel, 60% scrim.</p></Drawer>,
};
