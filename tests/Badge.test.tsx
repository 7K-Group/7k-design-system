import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge } from '../src/react';

describe('Badge', () => {
  it('renders with default variant', () => {
    render(<Badge>Default</Badge>);
    expect(screen.getByText('Default')).toHaveClass('badge');
  });

  it('preserves the legacy neutral default while mapping Penpot default to explicit info', () => {
    const { rerender } = render(<Badge>Legacy</Badge>);
    expect(screen.getByText('Legacy')).toHaveClass('badge');
    expect(screen.getByText('Legacy')).not.toHaveClass('badge-info');
    rerender(<Badge variant="info">Penpot</Badge>);
    expect(screen.getByText('Penpot')).toHaveClass('badge-info');
  });

  it('renders the inverted tone', () => {
    render(<Badge variant="inverted">Inverted</Badge>);
    expect(screen.getByText('Inverted')).toHaveClass('badge-inverted');
  });

  it('renders with success variant', () => {
    render(<Badge variant="success">Success</Badge>);
    expect(screen.getByText('Success')).toHaveClass('badge-success');
  });

  it('renders with accent variant', () => {
    render(<Badge variant="accent">Accent</Badge>);
    expect(screen.getByText('Accent')).toHaveClass('badge-accent');
  });

  it('renders with danger variant', () => {
    render(<Badge variant="danger">Danger</Badge>);
    expect(screen.getByText('Danger')).toHaveClass('badge-danger');
  });
});
