import type {
  CSSProperties,
  ReactNode,
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';

export interface BaseProps {
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'glow'
  | 'glow-accent'
  | 'accent'
  | 'danger'
  | 'glow-secondary';

export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon' | 'icon-lg';

/** Texture overlay variants forming the Penpot Button texture axis. */
export type ButtonTexture = 'halftone' | 'scanline' | 'dots';

export interface ButtonProps extends BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  texture?: ButtonTexture;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

export type BadgeVariant =
  'default' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'inverted';

export interface BadgeProps extends BaseProps {
  variant?: BadgeVariant;
  role?: string;
}

export interface InputProps
  extends
    BaseProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'style' | 'onChange'> {
  type?: string;
  placeholder?: string;
  disabled?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  id?: string;
  label?: ReactNode;
  error?: string;
  'aria-describedby'?: string;
}

export type Texture =
  | 'halftone'
  | 'scanline'
  | 'noise'
  | 'crosshatch'
  | 'dots'
  | 'grid-dots'
  | 'texture'
  | false
  | null;

export type IsometricPattern =
  'grid' | 'grid-dense' | 'cubes' | 'terrain' | 'pipes' | 'hex' | 'city' | 'wave';

export interface CardProps extends BaseProps {
  texture?: Texture;
  hover?: boolean;
}

export interface ModalProps extends BaseProps {
  open?: boolean;
  onClose?: () => void;
  size?: 'sm' | 'md' | 'lg';
  texture?: Texture;
  role?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

export interface DrawerProps extends BaseProps {
  open?: boolean;
  onClose?: () => void;
  side?: 'left' | 'right';
  texture?: Texture;
  role?: string;
  'aria-labelledby'?: string;
}

/** Matches the Penpot Toast Tone axis; `neutral` is the base tone. */
export type ToastVariant = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export interface ToastProps extends BaseProps {
  variant?: ToastVariant;
  onDismiss?: () => void;
  texture?: Texture;
  role?: string;
}

export interface TooltipProps extends BaseProps {
  content: ReactNode;
  position?: 'top' | 'right' | 'bottom' | 'left';
}

/** Matches the Penpot Alert Tone axis; `neutral` is the base tone. */
export type AlertVariant = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export interface AlertProps extends BaseProps {
  variant?: AlertVariant;
  onClose?: () => void;
  role?: string;
}

export interface TabsProps extends BaseProps {
  defaultIndex?: number;
  index?: number;
  onChange?: (index: number) => void;
}

export interface TabProps extends BaseProps {
  index?: number;
}

export interface NavProps extends BaseProps {
  orientation?: 'horizontal' | 'vertical';
}

export interface NavItemProps extends BaseProps {
  active?: boolean;
  href?: string;
}

export interface CheckboxProps
  extends BaseProps, Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'style' | 'type'> {
  label?: ReactNode;
  indeterminate?: boolean;
}

export interface RadioProps
  extends BaseProps, Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'style' | 'type'> {
  label?: ReactNode;
}

export interface ToggleProps
  extends
    BaseProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'style' | 'type' | 'onChange'> {
  label?: ReactNode;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export interface SelectProps
  extends BaseProps, Omit<SelectHTMLAttributes<HTMLSelectElement>, 'className' | 'style'> {}

export interface TextareaProps
  extends BaseProps, Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className' | 'style'> {}

/** Matches the Penpot Tag Style axis; `solid` is the default style. */
export type TagStyle = 'solid' | 'outlined' | 'inverted';

export interface TagProps extends BaseProps {
  variant?: TagStyle;
}

/** Matches the Penpot Banner Tone axis; `error` is kept as an alias of `danger`. */
export type BannerTone = 'success' | 'warning' | 'danger' | 'error';

export interface BannerProps extends BaseProps {
  tone?: BannerTone;
  count?: number;
  onDismiss?: () => void;
}

export interface RangeProps
  extends BaseProps, Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'style' | 'type'> {}

export interface ColorSwatchProps extends BaseProps {
  color: string;
  selected?: boolean;
  onClick?: () => void;
  'aria-label'?: string;
}

export interface FormGroupProps extends BaseProps {
  label?: ReactNode;
  labelFor?: string;
  error?: string;
}

export interface InputGroupProps extends BaseProps {
  addon?: ReactNode;
  addonPosition?: 'prefix' | 'suffix';
}

export interface ButtonGroupProps extends BaseProps {
  split?: boolean;
}

export interface TextureOverlayProps extends BaseProps {
  texture?: Texture;
  opacity?: number;
  animated?: boolean;
}

export interface IsometricBackgroundProps extends BaseProps {
  pattern?: IsometricPattern;
  animated?: boolean;
}

export interface SpinnerProps extends BaseProps {
  size?: 'sm' | 'md' | 'lg';
}

export interface SkeletonProps extends BaseProps {
  width?: number | string;
  height?: number | string;
}

export interface AvatarProps extends BaseProps {
  src?: string;
  alt?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg';
  circle?: boolean;
}

export interface ProgressProps extends BaseProps {
  value: number;
  max?: number;
  variant?: 'accent' | 'danger';
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

export interface StatProps extends BaseProps {
  value: ReactNode;
  label: ReactNode;
  trend?: ReactNode;
  accent?: boolean;
  status?: 'success' | 'warning' | 'danger' | 'neutral';
}

export interface EmptyStateProps extends BaseProps {
  title: ReactNode;
  body?: ReactNode;
  action?: ReactNode;
  icon?: ReactNode;
}

export interface DataTableColumn<Row> {
  key: string;
  label: ReactNode;
  /** Plain-text label for the mobile stacked layout (`data-label`). Required
   * when `label` is not a string, otherwise mobile cells show no label. */
  mobileLabel?: string;
  mono?: boolean;
  sortable?: boolean;
  width?: number | string;
  render?: (row: Row, index: number) => ReactNode;
}

export interface DataTableProps<Row> extends BaseProps {
  columns: DataTableColumn<Row>[];
  rows: Row[];
  rowKey: keyof Row | ((row: Row, index: number) => string);
  loading?: boolean;
  skeletonRows?: number;
  empty?: ReactNode;
  onSort?: (key: string) => void;
  sortKey?: string;
  sortDirection?: 'asc' | 'desc';
  pagination?: ReactNode;
}

export interface ListboxOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface ListboxProps extends BaseProps {
  options: ListboxOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export type IconName =
  | 'building-2'
  | 'check'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'chevron-up'
  | 'chevrons-up-down'
  | 'circle'
  | 'circle-check-big'
  | 'circle-user-round'
  | 'circle-x'
  | 'clock'
  | 'copy'
  | 'download'
  | 'external-link'
  | 'folder-git-2'
  | 'git-branch'
  | 'git-fork'
  | 'globe'
  | 'info'
  | 'key-round'
  | 'layout-grid'
  | 'list'
  | 'loader-circle'
  | 'log-out'
  | 'menu'
  | 'minus'
  | 'moon'
  | 'plus'
  | 'search'
  | 'shield-alert'
  | 'sun'
  | 'triangle-alert'
  | 'x'
  /* Legacy public aliases — retained for compatibility. */
  | 'icon'
  | 'close'
  | 'warning'
  | 'danger'
  | 'success';

export interface IconProps extends BaseProps {
  name: IconName;
  size?: number;
}

export type Project = '7kgroup' | '7kminato' | 'inari';

export interface ProjectContextValue {
  project: Project;
  setProject: (project: Project) => void;
}

export type Theme = 'dark' | 'light';

export interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}
