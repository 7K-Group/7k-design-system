/** @vitest-environment jsdom */
import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Drawer, FormGroup, Modal, Radio, Select } from '../src/react';

describe('Penpot overlay parity and compatibility', () => {
  it.each([
    ['sm', 'modal-sm'],
    ['md', 'modal-md'],
    ['lg', 'modal-lg'],
  ])('maps Modal size %s without replacing existing behavior', (size, className) => {
    render(
      <Modal open {...{ size }} aria-label={`${size} dialog`}>
        <button>Action</button>
      </Modal>
    );
    expect(screen.getByRole('dialog')).toHaveClass('modal', className);
    expect(document.querySelector('.modal-backdrop')).not.toHaveStyle({
      background: 'rgba(0,0,0,0.7)',
    });
  });

  it('keeps md as the additive default and preserves focus, Escape, and scroll locking', () => {
    const onClose = vi.fn();
    const { rerender } = render(
      <Modal open onClose={onClose} aria-label="Compatible dialog">
        <button>First</button>
        <button>Last</button>
      </Modal>
    );
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveClass('modal-md');
    expect(document.body.style.overflow).toBe('hidden');

    const last = screen.getByRole('button', { name: 'Last' });
    last.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(screen.getByRole('button', { name: 'First' })).toHaveFocus();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);

    rerender(
      <Modal open={false} onClose={onClose} aria-label="Compatible dialog">
        <button>First</button>
      </Modal>
    );
    expect(document.body.style.overflow).toBe('');
  });

  it('restores host scroll and trigger focus across size and callback changes', () => {
    document.body.style.overflow = 'clip';
    const firstClose = vi.fn();
    const secondClose = vi.fn();
    const { rerender } = render(
      <>
        <button>Modal trigger</button>
        <Modal open={false} size="sm" onClose={firstClose} aria-label="Resize dialog">
          <button>Inside</button>
        </Modal>
      </>
    );
    const trigger = screen.getByRole('button', { name: 'Modal trigger' });
    trigger.focus();

    rerender(
      <>
        <button>Modal trigger</button>
        <Modal open size="sm" onClose={firstClose} aria-label="Resize dialog">
          <button>Inside</button>
        </Modal>
      </>
    );
    expect(document.body.style.overflow).toBe('hidden');
    rerender(
      <>
        <button>Modal trigger</button>
        <Modal open size="lg" onClose={secondClose} aria-label="Resize dialog">
          <button>Inside</button>
        </Modal>
      </>
    );
    expect(screen.getByRole('dialog')).toHaveClass('modal-lg');
    expect(document.body.style.overflow).toBe('hidden');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(firstClose).not.toHaveBeenCalled();
    expect(secondClose).toHaveBeenCalledTimes(1);
    rerender(
      <>
        <button>Modal trigger</button>
        <Modal open={false} size="lg" onClose={secondClose} aria-label="Resize dialog">
          <button>Inside</button>
        </Modal>
      </>
    );
    expect(document.body.style.overflow).toBe('clip');
    expect(trigger).toHaveFocus();
    document.body.style.overflow = '';
  });

  it('keeps Drawer side composition and moves its scrim to CSS', () => {
    render(
      <Drawer open side="left" aria-label="Details">
        Drawer content
      </Drawer>
    );
    expect(screen.getByRole('dialog')).toHaveClass('drawer');
    const backdrop = document.querySelector('.drawer-backdrop');
    expect(backdrop).toHaveStyle({ justifyContent: 'flex-start' });
    expect(backdrop).not.toHaveStyle({ background: 'rgba(0,0,0,0.7)' });
  });

  it('uses the latest Drawer callback without losing trigger focus', () => {
    const firstClose = vi.fn();
    const secondClose = vi.fn();
    const { rerender } = render(
      <>
        <button>Drawer trigger</button>
        <Drawer open={false} onClose={firstClose} aria-label="Callback drawer" />
      </>
    );
    const trigger = screen.getByRole('button', { name: 'Drawer trigger' });
    trigger.focus();
    rerender(
      <>
        <button>Drawer trigger</button>
        <Drawer open onClose={firstClose} aria-label="Callback drawer" />
      </>
    );
    rerender(
      <>
        <button>Drawer trigger</button>
        <Drawer open onClose={secondClose} aria-label="Callback drawer" />
      </>
    );
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(firstClose).not.toHaveBeenCalled();
    expect(secondClose).toHaveBeenCalledTimes(1);
    rerender(
      <>
        <button>Drawer trigger</button>
        <Drawer open={false} onClose={secondClose} aria-label="Callback drawer" />
      </>
    );
    expect(trigger).toHaveFocus();
  });

  it('restores the host scroll value as nested overlays close in LIFO order', () => {
    document.body.style.overflow = 'clip';
    const onClose = vi.fn();
    const tree = (modalOpen: boolean, drawerOpen: boolean) => (
      <>
        <Modal open={modalOpen} onClose={onClose} aria-label="Parent dialog" />
        <Drawer open={drawerOpen} onClose={onClose} aria-label="Nested drawer" />
      </>
    );
    const { rerender } = render(tree(true, false));
    expect(document.body.style.overflow).toBe('hidden');
    rerender(tree(true, true));
    expect(document.body.style.overflow).toBe('hidden');
    rerender(tree(true, false));
    expect(document.body.style.overflow).toBe('hidden');
    rerender(tree(false, false));
    expect(document.body.style.overflow).toBe('clip');
    document.body.style.overflow = '';
  });

  it('keeps scroll locked until the last overlay closes out of order', () => {
    document.body.style.overflow = 'clip';
    const onClose = vi.fn();
    const tree = (modalOpen: boolean, drawerOpen: boolean) => (
      <>
        <Modal open={modalOpen} onClose={onClose} aria-label="Parent dialog" />
        <Drawer open={drawerOpen} onClose={onClose} aria-label="Nested drawer" />
      </>
    );
    const { rerender } = render(tree(true, true));
    expect(document.body.style.overflow).toBe('hidden');
    rerender(tree(false, true));
    expect(document.body.style.overflow).toBe('hidden');
    rerender(tree(false, false));
    expect(document.body.style.overflow).toBe('clip');
    document.body.style.overflow = '';
  });
});

describe('Select label and native-control composition', () => {
  it('preserves the select ref, native props, className, and style inside the chevron shell', () => {
    const ref = createRef<HTMLSelectElement>();
    const { container } = render(
      <Select
        ref={ref}
        id="reason"
        name="reason"
        className="consumer-select"
        style={{ marginTop: 4 }}
        aria-label="Reason"
        value="one"
        onChange={() => undefined}
      >
        <option value="one">One</option>
      </Select>
    );
    const select = screen.getByRole('combobox', { name: 'Reason' });
    expect(ref.current).toBe(select);
    expect(select).toHaveClass('select-native', 'consumer-select');
    expect(select).toHaveAttribute('name', 'reason');
    expect(select).toHaveStyle({ marginTop: '4px' });
    expect(container.querySelector('.select-shell')).not.toBeNull();
    expect(container.querySelector('.select-chevron svg')).toHaveAttribute('viewBox', '0 0 24 24');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('uses an associated FormGroup label for Label=on without adding a Select label prop', () => {
    render(
      <FormGroup {...{ label: 'Reason', labelFor: 'reason' }}>
        <Select id="reason" value="one" onChange={() => undefined}>
          <option value="one">One</option>
        </Select>
      </FormGroup>
    );
    expect(screen.getByLabelText('Reason')).toBe(screen.getByRole('combobox'));
    expect(screen.getByText('Reason').tagName).toBe('LABEL');
  });

  it('hides the complete Select shell when the native hidden prop is set', () => {
    const { container } = render(
      <Select hidden aria-label="Hidden select">
        <option>One</option>
      </Select>
    );
    expect(container.querySelector('select')).toHaveAttribute('hidden');
    expect(container.querySelector('.select-shell')).toHaveAttribute('hidden');
    expect(container.querySelector('.select-chevron')).not.toBeVisible();
  });

  it('retains the legacy FormGroup span when no labelFor is supplied', () => {
    render(
      <FormGroup label="Legacy group">
        <input aria-label="Legacy input" />
      </FormGroup>
    );
    expect(screen.getByText('Legacy group').tagName).toBe('SPAN');
    expect(screen.getByText('Legacy group')).toHaveClass('form-label');
  });
});

describe('Radio registered states', () => {
  it('supports a 16px circle-only native radio with an accessible name', () => {
    const { container } = render(<Radio name="choice" aria-label="Standalone choice" />);
    expect(screen.getByRole('radio', { name: 'Standalone choice' })).toBeInTheDocument();
    expect(container.querySelector('.radio-circle')).toBeInTheDocument();
    expect(container.querySelector('.radio-text')).toBeNull();
  });

  it('retains checked and accent className composition', () => {
    const { container } = render(
      <Radio name="choice" label="Accent" checked className="radio-accent" onChange={() => undefined} />
    );
    expect(container.querySelector('.radio')).toHaveClass('selected', 'radio-accent');
  });

  it('applies the selected visual to uncontrolled native radio group transitions', () => {
    const { container } = render(
      <>
        <Radio name="uncontrolled-choice" label="One" defaultChecked />
        <Radio name="uncontrolled-choice" label="Two" />
      </>
    );
    const first = screen.getByLabelText('One');
    const second = screen.getByLabelText('Two');
    expect(first).toBeChecked();
    expect(container.querySelector('.radio:has(input:checked)')).toBe(first.closest('.radio'));
    fireEvent.click(second);
    expect(second).toBeChecked();
    expect(first).not.toBeChecked();
    expect(container.querySelector('.radio:has(input:checked)')).toBe(second.closest('.radio'));
  });
});
