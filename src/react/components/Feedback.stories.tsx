import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Spinner } from './Spinner';
import { Skeleton } from './Skeleton';
import { Avatar } from './Avatar';
import { Progress } from './Progress';

const meta = {
  title: 'React/Components/Feedback',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Loading and identity primitives: Spinner, Skeleton, Avatar, Progress.',
      },
    },
  },
  tags: ['ai-generated'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Spinners: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" />
    </div>
  ),
};

export const Skeletons: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 320 }}>
      <Skeleton height={16} />
      <Skeleton height={16} width="70%" />
      <Skeleton height={64} />
    </div>
  ),
};

export const Avatars: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Avatar size="sm" initials="7K" />
      <Avatar initials="NK" />
      <Avatar size="lg" initials="AI" circle />
      <Avatar initials="AC" className="avatar-accent" />
    </div>
  ),
};

export const AvatarGroup: Story = {
  render: () => (
    <div className="avatar-group" role="group" aria-label="Assigned users">
      <Avatar initials="7K" />
      <Avatar initials="NK" className="avatar-accent" />
      <Avatar initials="AI" circle />
    </div>
  ),
};

export const ProgressBars: Story = {
  parameters: {
    a11y: { test: 'error' },
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 320 }}>
      <Progress value={60} aria-label="Default progress" />
      <Progress value={35} variant="accent" aria-label="Accent progress" />
      <Progress value={80} variant="danger" aria-label="Danger progress" />
    </div>
  ),
  play: async ({ canvas }) => {
    const defaultBar = canvas.getByRole('progressbar', { name: 'Default progress' });
    const accentBar = canvas.getByRole('progressbar', { name: 'Accent progress' });
    const dangerBar = canvas.getByRole('progressbar', { name: 'Danger progress' });

    await expect(defaultBar).toHaveAttribute('aria-valuenow', '60');
    await expect((defaultBar.firstElementChild as HTMLElement).style.width).toBe('60%');
    await expect(accentBar).toHaveClass('progress', 'progress-accent');
    await expect(accentBar).toHaveAttribute('aria-valuenow', '35');
    await expect((accentBar.firstElementChild as HTMLElement).style.width).toBe('35%');
    await expect(dangerBar).toHaveClass('progress', 'progress-danger');
    await expect(dangerBar).toHaveAttribute('aria-valuenow', '80');
    await expect((dangerBar.firstElementChild as HTMLElement).style.width).toBe('80%');
  },
};

export const LabelledProgress: Story = {
  parameters: {
    a11y: { test: 'error' },
  },
  render: () => (
    <div style={{ width: 320 }}>
      <span id="external-progress-story-label" className="mono-label">
        Synchronization progress
      </span>
      <Progress value={1} max={3} aria-labelledby="external-progress-story-label" />
    </div>
  ),
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('progressbar', { name: 'Synchronization progress' });
    await expect(bar).toHaveClass('progress');
    await expect(bar).toHaveAttribute('aria-labelledby', 'external-progress-story-label');
    await expect(bar).toHaveAttribute('aria-valuenow', '1');
    await expect(bar).toHaveAttribute('aria-valuemax', '3');
    await expect(parseFloat((bar.firstElementChild as HTMLElement).style.width)).toBeCloseTo(
      33.333,
      3
    );
  },
};
