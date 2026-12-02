import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { Select } from './Select';
import { FormGroup } from './Form';
import { Listbox } from './Listbox';
import type { SelectProps } from '../types';

const options = ['Selected option', 'Second option', 'Third option'];
const meta = {
  title: 'React/Components/Select',
  component: Select,
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'Native Select with secondary text and a linked 24px ChevronDown. Labels compose through FormGroup; Listbox documents the open state.' } },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

function NativeSelect({ id = 'select', labelled = false, ...props }: SelectProps & { labelled?: boolean }) {
  return <Select id={id} defaultValue="selected" {...(labelled ? {} : { 'aria-label': 'Select option' })} {...props}>
    <option value="selected">Selected option</option>
    {options.slice(1).map((option) => <option key={option} value={option}>{option}</option>)}
  </Select>;
}

export const LabelOn: Story = {
  render: () => <FormGroup label="Label" labelFor="labelled-select" style={{ width: 240 }}><NativeSelect id="labelled-select" labelled /></FormGroup>,
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Label')).toBe(canvas.getByRole('combobox'));
  },
};
export const LabelOff: Story = { render: () => <div style={{ width: 240 }}><NativeSelect /></div> };
export const States: Story = {
  render: () => <div style={{ display: 'grid', gap: 16, width: 240 }}>
    <NativeSelect id="default-select" />
    <NativeSelect id="focus-select" autoFocus />
    <div>
      <NativeSelect id="error-select" className="error" aria-invalid="true" aria-describedby="error-select-message" />
      <span id="error-select-message" className="field-error">Required</span>
    </div>
    <NativeSelect id="disabled-select" disabled />
  </div>,
};
export const Open: Story = {
  render: () => <div style={{ width: 240 }}><Listbox options={options.map((option, index) => ({ value: String(index), label: option }))} /></div>,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(canvas.getByRole('listbox')).toBeInTheDocument();
  },
};
