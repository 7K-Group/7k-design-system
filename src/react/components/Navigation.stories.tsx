import type { Meta, StoryObj } from '@storybook/react-vite';
import { Nav, NavItem } from './Nav';
import { Tab, TabList, TabPanel, Tabs } from './Tabs';

const meta = {
  title: 'React/Components/Navigation',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const NavAccents: Story = {
  render: () => <div style={{ display: 'grid', gap: 24 }}>
    <Nav {...{ 'aria-label': 'Primary accent' }}><NavItem active href="#primary">Primary</NavItem><NavItem href="#other">Other</NavItem></Nav>
    <Nav {...{ 'aria-label': 'Secondary accent' }}><NavItem active href="#secondary" className="nav-item-accent">Secondary</NavItem><NavItem href="#other-secondary">Other</NavItem></Nav>
  </div>,
};
export const TabAccent: Story = {
  render: () => <Tabs><TabList><Tab index={0} className="tab-accent">Primary accent</Tab><Tab index={1} className="tab-accent">Other</Tab></TabList><TabPanel index={0}>Accent tab panel</TabPanel><TabPanel index={1}>Other panel</TabPanel></Tabs>,
};
