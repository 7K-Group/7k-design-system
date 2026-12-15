import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modal, ModalFooter, ModalHeader } from './Modal';
import { Button } from './Button';

const meta = {
  title: 'React/Components/Modal',
  component: Modal,
  args: { open: true, onClose: () => undefined },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Viewport-capped Penpot sizes (360/424/560px) over the shared 60% scrim. Focus trapping, Escape, and scroll locking are unchanged.',
      },
    },
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

function SizeStory({ size }: { size: 'sm' | 'md' | 'lg' }) {
  return (
    <Modal open size={size} onClose={() => undefined} aria-label={`${size} modal`}>
      <ModalHeader><h2>{size.toUpperCase()} · {size === 'sm' ? 360 : size === 'md' ? 424 : 560}px</h2></ModalHeader>
      <p className="body">The dialog remains keyboard accessible and viewport capped.</p>
      <ModalFooter><Button variant="primary">Continue</Button></ModalFooter>
    </Modal>
  );
}

export const Small: Story = { render: () => <SizeStory size="sm" /> };
export const Medium: Story = { render: () => <SizeStory size="md" /> };
export const Large: Story = { render: () => <SizeStory size="lg" /> };
