import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../react/components/Button';
import { Icon } from '../react/components/Icon';
import { Select } from '../react/components/Select';

const meta = {
  title: 'Design System/Composites',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const PageHeader: Story = {
  render: () => <header className="page-header">
    <span className="mono-label page-header-breadcrumb">OPERATE / CLUSTERS</span>
    <div className="page-header-row">
      <h1 className="page-header-title">Page header</h1>
      <div className="page-header-actions"><Button variant="secondary">Secondary</Button><Button variant="primary">Primary</Button></div>
    </div>
    <p className="page-header-lede">Generic DS composition without route or tenant behavior.</p>
  </header>,
};

export const FilterBar: Story = {
  render: () => <div className="filter-bar">
    <div className="tag-group" role="group" aria-label="Quick filters">
      <button type="button" className="tag tag-outlined" aria-pressed="true">ALL</button>
      <button type="button" className="tag">CURATED</button>
      <button type="button" className="tag">DISCOVERED</button>
    </div>
    <div className="input-group filter-bar-search">
      <span className="input-addon"><Icon name="search" size={16} /></span>
      <input className="input" aria-label="Search resources" placeholder="Search…" />
    </div>
    <Select aria-label="Filter status" defaultValue="all"><option value="all">All statuses</option><option value="ready">Ready</option></Select>
  </div>,
};

export const PixelDisplay: Story = {
  render: () => <div className="pixel-display">7K PIXEL</div>,
};
