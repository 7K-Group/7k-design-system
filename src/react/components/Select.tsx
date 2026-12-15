import { forwardRef } from 'react';
import type { SelectProps, TextareaProps } from '../types';
import { Icon } from './Icon';

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ children, className = '', style, ...rest }, ref) => (
    <span className="select-shell" hidden={rest.hidden}>
      <select ref={ref} className={`select-native ${className}`} style={style} {...rest}>
        {children}
      </select>
      <Icon name="chevron-down" size={24} className="select-chevron" />
    </span>
  )
);
Select.displayName = 'Select';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = '', style, ...rest }, ref) => (
    <textarea ref={ref} className={`textarea ${className}`} style={style} {...rest} />
  )
);
Textarea.displayName = 'Textarea';
