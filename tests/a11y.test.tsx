import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import {
  Avatar,
  Badge,
  Button,
  DataTable,
  Drawer,
  EmptyState,
  FormGroup,
  Icon,
  Input,
  Modal,
  Progress,
  Radio,
  Select,
  Stat,
  ThemeProvider,
  ThemeToggle,
} from '../src/react';

expect.extend(toHaveNoViolations);

// Helper to run axe on a rendered component
async function testA11y(ui: React.ReactElement) {
  const { container } = render(ui);
  const results = await axe(container);
  return results;
}

describe('Accessibility - Button', () => {
  it('has no accessibility violations', async () => {
    const results = await testA11y(<Button>Click me</Button>);
    expect(results).toHaveNoViolations();
  });

  it('has no violations when disabled', async () => {
    const results = await testA11y(<Button disabled>Disabled</Button>);
    expect(results).toHaveNoViolations();
  });
});

describe('Accessibility - Input', () => {
  it('has no accessibility violations', async () => {
    const results = await testA11y(<Input placeholder="Enter text" />);
    expect(results).toHaveNoViolations();
  });

  it('has no violations when disabled', async () => {
    const results = await testA11y(<Input disabled placeholder="Disabled" />);
    expect(results).toHaveNoViolations();
  });
});

describe('Accessibility - Badge', () => {
  it('has no accessibility violations', async () => {
    const results = await testA11y(<Badge>Status</Badge>);
    expect(results).toHaveNoViolations();
  });

  it('has no violations with all variants', async () => {
    const results = await testA11y(
      <>
        <Badge>Default</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="danger">Danger</Badge>
      </>
    );
    expect(results).toHaveNoViolations();
  });
});

describe('Accessibility - Progress', () => {
  it('has no violations with aria-label', async () => {
    const results = await testA11y(<Progress value={40} aria-label="Rollout health" />);
    expect(results).toHaveNoViolations();
  });

  it('has no violations with aria-labelledby', async () => {
    const results = await testA11y(
      <>
        <span id="external-progress-label">Synchronization progress</span>
        <Progress value={1} max={3} aria-labelledby="external-progress-label" />
      </>
    );
    expect(results).toHaveNoViolations();
  });
});

describe('Accessibility - ThemeToggle', () => {
  it('has no accessibility violations', async () => {
    const results = await testA11y(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );
    expect(results).toHaveNoViolations();
  });
});

describe('Accessibility - Stat', () => {
  it('has no accessibility violations', async () => {
    const results = await testA11y(<Stat value="12" label="Clusters" />);
    expect(results).toHaveNoViolations();
  });

  it('has no violations with trend and accent', async () => {
    const results = await testA11y(<Stat value="3" label="Pending" trend="+1" accent />);
    expect(results).toHaveNoViolations();
  });
});

describe('Accessibility - EmptyState', () => {
  it('has no accessibility violations', async () => {
    const results = await testA11y(
      <EmptyState title="No clusters" body="Register one to get started" />
    );
    expect(results).toHaveNoViolations();
  });

  it('has no violations with an action', async () => {
    const results = await testA11y(
      <EmptyState title="No clusters" action={<button>Register</button>} />
    );
    expect(results).toHaveNoViolations();
  });
});

describe('Accessibility - DataTable', () => {
  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'status', label: 'Status', mono: true, sortable: true },
  ];
  const rows = [
    { id: '1', name: 'alpha', status: 'healthy' },
    { id: '2', name: 'beta', status: 'degraded' },
  ];

  it('has no accessibility violations', async () => {
    const results = await testA11y(
      <DataTable columns={columns} rows={rows} rowKey="id" onSort={() => undefined} />
    );
    expect(results).toHaveNoViolations();
  });

  it('has no violations in loading state', async () => {
    const results = await testA11y(<DataTable columns={columns} rows={[]} rowKey="id" loading />);
    expect(results).toHaveNoViolations();
  });

  it('has no violations in empty state', async () => {
    const results = await testA11y(
      <DataTable columns={columns} rows={[]} rowKey="id" empty={<EmptyState title="No rows" />} />
    );
    expect(results).toHaveNoViolations();
  });
});

describe('Accessibility - Penpot revn 331 contracts', () => {
  it.each(['sm', 'md', 'lg'] as const)('has no violations for Modal size %s', async (size) => {
    const results = await testA11y(
      <Modal open size={size} aria-label={`${size} dialog`}>
        <p>Dialog content</p>
        <Button>Continue</Button>
      </Modal>
    );
    expect(results).toHaveNoViolations();
  });

  it.each(['left', 'right'] as const)('has no violations for %s Drawer', async (side) => {
    const results = await testA11y(
      <Drawer open side={side} aria-label={`${side} details`}>
        {side} content
      </Drawer>
    );
    expect(results).toHaveNoViolations();
  });

  it('has no violations for Select labels on and off', async () => {
    const results = await testA11y(
      <>
        <FormGroup label="Reason" labelFor="reason">
          <Select id="reason" defaultValue="one"><option value="one">One</option></Select>
        </FormGroup>
        <Select aria-label="Unlabelled visual select" defaultValue="two"><option value="two">Two</option></Select>
      </>
    );
    expect(results).toHaveNoViolations();
  });

  it('has no violations for the described Select error state', async () => {
    const results = await testA11y(
      <div>
        <Select
          aria-label="Invalid reason"
          aria-invalid="true"
          aria-describedby="invalid-reason-message"
          className="error"
          defaultValue="one"
        >
          <option value="one">One</option>
        </Select>
        <span id="invalid-reason-message" className="field-error">
          Required
        </span>
      </div>
    );
    expect(results).toHaveNoViolations();
  });

  it('has no violations for a labelled Avatar group', async () => {
    const results = await testA11y(
      <div className="avatar-group" role="group" aria-label="Assigned users">
        <Avatar initials="7K" />
        <Avatar initials="NK" className="avatar-accent" />
      </div>
    );
    expect(results).toHaveNoViolations();
  });

  it('has no violations for labelled and circle-only Radio usage', async () => {
    const results = await testA11y(
      <>
        <Radio name="accessible-radio" label="Labelled" />
        <Radio name="accessible-radio" aria-label="Circle only" />
        <Radio name="accessible-radio" label="Accent" checked className="radio-accent" onChange={() => undefined} />
      </>
    );
    expect(results).toHaveNoViolations();
  });

  it('renders decorative canonical icons without accessibility violations', async () => {
    const results = await testA11y(
      <div>
        <Icon name="search" />
        <Icon name="external-link" />
        <Icon name="loader-circle" />
      </div>
    );
    expect(results).toHaveNoViolations();
  });
});
