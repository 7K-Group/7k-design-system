import { forwardRef, useEffect, useRef } from 'react';
import type { DrawerProps } from '../types';
import { lockBodyScroll } from './overlay-scroll-lock';

const textureClassMap: Record<string, string> = {
  halftone: 'drawer-halftone',
  scanline: 'drawer-scanline',
  texture: 'drawer-textured',
};

export const Drawer = forwardRef<HTMLDivElement, DrawerProps>(
  (
    {
      children,
      open = false,
      onClose,
      side = 'right',
      texture,
      role = 'dialog',
      'aria-labelledby': ariaLabelledBy,
      className = '',
      style,
      ...rest
    },
    ref
  ) => {
    const drawerRef = useRef<HTMLDivElement | null>(null);
    const previousActiveElement = useRef<Element | null>(null);
    const onCloseRef = useRef(onClose);
    onCloseRef.current = onClose;

    useEffect(() => {
      if (!open) return;

      previousActiveElement.current = document.activeElement;
      const unlockBodyScroll = lockBodyScroll();
      drawerRef.current?.focus();

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.stopPropagation();
          onCloseRef.current?.();
        }
      };
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        unlockBodyScroll();
        (previousActiveElement.current as HTMLElement)?.focus();
      };
    }, [open]);

    if (!open) return null;

    const classes = [
      'drawer',
      texture ? textureClassMap[texture] || textureClassMap.texture : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div
        className="drawer-backdrop"
        onClick={onClose}
        role="presentation"
        style={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          justifyContent: side === 'left' ? 'flex-start' : 'flex-end',
          zIndex: 'var(--z-modal)',
        }}
      >
        <div
          ref={(node) => {
            drawerRef.current = node;
            if (typeof ref === 'function') ref(node);
            else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
          }}
          className={classes}
          style={style}
          role={role}
          aria-modal="true"
          aria-labelledby={ariaLabelledBy}
          tabIndex={-1}
          onClick={(e) => e.stopPropagation()}
          {...rest}
        >
          {children}
        </div>
      </div>
    );
  }
);
Drawer.displayName = 'Drawer';
