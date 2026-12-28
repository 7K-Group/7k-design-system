## [1.5.4](https://github.com/7K-Group/7k-design-system/compare/v1.5.3...v1.5.4) (2026-12-28)

### Bug Fixes

* update renovate config to use upstream config ([32122bc](https://github.com/7K-Group/7k-design-system/commit/32122bc81883c500818cdf79901bcd83a1c7e1b9))

## [1.5.3](https://github.com/7K-Group/7k-design-system/compare/v1.5.2...v1.5.3) (2026-12-16)

### Bug Fixes

* **ci:** run CD on Node 26 ([#175](https://github.com/7K-Group/7k-design-system/issues/175)) ([338f542](https://github.com/7K-Group/7k-design-system/commit/338f542e2a6956c932a3b5773a29f8bcc2248aac))
* **deps:** align Storybook 11 toolchain ([8c7685c](https://github.com/7K-Group/7k-design-system/commit/8c7685ca3acacff3e0367beb0c852ee3c23d7732))
* **deps:** align Storybook 11 toolchain ([a05c449](https://github.com/7K-Group/7k-design-system/commit/a05c449df8175719c3af40ab0e78b13f3c61ba8b))
* **deps:** align Storybook 11 toolchain ([ab390fe](https://github.com/7K-Group/7k-design-system/commit/ab390fe8d3cfe263f3a50cd5111865ca32e9e240))
* **deps:** align Storybook 11 toolchain ([f263d62](https://github.com/7K-Group/7k-design-system/commit/f263d622fe6f42dd5d60bcd7a52fdbbbce2d5741))
* **deps:** align Storybook 11 toolchain ([71d3a62](https://github.com/7K-Group/7k-design-system/commit/71d3a62e2efc97bc6414ba912e6116050e795b05))

## [1.5.2](https://github.com/7K-Group/7k-design-system/compare/v1.5.1...v1.5.2) (2026-12-07)


### Bug Fixes

* improve inactive Stepper contrast ([#136](https://github.com/7K-Group/7k-design-system/issues/136)) ([aaee36b](https://github.com/7K-Group/7k-design-system/commit/aaee36b34a1fa565a59f076ce3926ccc0afcb32f))

## [1.5.1](https://github.com/7K-Group/7k-design-system/compare/v1.5.0...v1.5.1) (2026-12-07)


### Bug Fixes

* add accessible naming to Progress (aria-label / aria-labelledby) ([#135](https://github.com/7K-Group/7k-design-system/issues/135)) ([8db7ffa](https://github.com/7K-Group/7k-design-system/commit/8db7ffad36812ae1b50d1d07dbfcc1fe7415066f))

# [1.5.0](https://github.com/7K-Group/7k-design-system/compare/v1.4.0...v1.5.0) (2026-12-02)


### Features

* synchronize Penpot design contracts (M1W2) ([#134](https://github.com/7K-Group/7k-design-system/issues/134)) ([ccd2910](https://github.com/7K-Group/7k-design-system/commit/ccd2910f2706da600743b722efeea81f346fc044))

# [1.4.0](https://github.com/7K-Group/7k-design-system/compare/v1.3.1...v1.4.0) (2026-10-16)


### Features

* **react:** Tag, Banner, Range, ColorSwatch, Form, ButtonGroup components ([#69](https://github.com/7K-Group/7k-design-system/issues/69)) ([bd31aac](https://github.com/7K-Group/7k-design-system/commit/bd31aac80c715f48d825d1f02ca998632f389ab0))

## [1.3.1](https://github.com/7K-Group/7k-design-system/compare/v1.3.0...v1.3.1) (2026-10-13)


### Bug Fixes

* self-host Geist Sans/Mono variable fonts (drop CDN dependency) ([ee94c56](https://github.com/7K-Group/7k-design-system/commit/ee94c56d64b33dc63a6f9f7ccd8f344481a9936c))

# [1.3.0](https://github.com/7K-Group/7k-design-system/compare/v1.2.0...v1.3.0) (2026-10-13)


### Features

* data-display components, u-* utilities, legacy class conformance, edge releases ([441ec7b](https://github.com/7K-Group/7k-design-system/commit/441ec7b72993d75899127ed803d273965434fb16))

# [1.3.0](https://github.com/7K-Group/7k-design-system/compare/v1.2.0...v1.3.0) (2026-10-08)


### Features

* add `Stat`, `EmptyState`, and `DataTable` React components (`.stat`/`.empty`/`.table` compositions with loading skeletons, sortable headers, and a mobile stacked-card transform) plus `.banner-count`/`.banner-link` banner slots ([3eae951](https://github.com/7K-Group/7k-design-system/commit/3eae951))
* add token-based `u-*` utility classes (`utilities.css`): text/background/border helpers with explicit opacity and hover variants

### Breaking Changes

* rename legacy class families for consistency: `isometric-*` → `iso-*`, bare texture classes → `bg-*` (e.g. `.scanline` → `.bg-scanline`), `.pixel-*` → `.font-pixel-*`, `.pixel-fade-in`/`.pixel-dots` → `.step-fade-in`/`.step-dots`; `TextureOverlay` prop `animate` → `animated`; the conflicting duplicate `.texture-overlay` in isometric.css is now `.overlay-fill`

# [1.2.0](https://github.com/7K-Group/7k-design-system/compare/v1.1.1...v1.2.0) (2026-10-08)


### Features

* modernize design system — naming standardization, Inari project, accent-driven UI ([#65](https://github.com/7K-Group/7k-design-system/issues/65)) ([b160a60](https://github.com/7K-Group/7k-design-system/commit/b160a60b4373c6a8fb1d91446397f8cd6b84ef80))

## [1.1.1](https://github.com/7K-Group/7k-design-system/compare/v1.1.0...v1.1.1) (2026-08-13)


### Bug Fixes

* add missing perms ([b0e54a3](https://github.com/7K-Group/7k-design-system/commit/b0e54a3be2ff1248736e3c0de379c61a02af750d))
* do not run ci on main and cd ([f38dce0](https://github.com/7K-Group/7k-design-system/commit/f38dce02bcb8e938b916a59acfede57225e18905))
* release process failing ([ab488bc](https://github.com/7K-Group/7k-design-system/commit/ab488bc40537ed54dc04a606eef668da317a812b))

# [1.1.0](https://github.com/7K-Group/7k-design-system/compare/v1.0.0...v1.1.0) (2026-06-05)


### Features

* do not deploy storybook to gh pages ([75a6176](https://github.com/7K-Group/7k-design-system/commit/75a61769edd6320bbb0526d1d0415f449fdd6e70))

# 1.0.0 (2026-06-05)


### Features

* add release process ([f1c7527](https://github.com/7K-Group/7k-design-system/commit/f1c75270c0a27daf64e3f1983b455199b8d72122))

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- `.btn-modern-glow-secondary` variant (cyan/per-project outline + glow) — completes the `glow-secondary` Button variant that React and the consumer guide already referenced
- `.btn-modern:disabled` / `[aria-disabled='true']` styling (40% opacity, no pointer events, glow removed) for all button variants
- `.select-native:disabled`, `.checkbox`/`.radio`/`.toggle` disabled styling (`:has(input:disabled)`, 40% opacity)
- Visible keyboard focus rings for custom `Checkbox`, `Radio`, and `Toggle` controls (`:has(input:focus-visible)`)
- Missing status variant classes: `.toast-info`, `.alert-info`, `.alert-danger` (the React `Alert` `danger` variant emitted an unstyled class), `.alert-content`, `.alert-close`, `.toast-content`, plus focus-visible styles for dismiss buttons
- `.card-static:hover` reset so `Card hover={false}` actually disables the hover lift
- `.spinner-cyan` and `.icon-box-cyan` classes (previously documented but unimplemented)
- Modal: Escape key closes, Tab focus is trapped inside the dialog while open
- Drawer: Escape key closes, focus returns to the triggering element
- Tabs: ARIA APG keyboard support (Arrow/Home/End moves selection, roving tabindex), `TabPanel` is focusable
- `tests/States.test.tsx` covering the new interaction states
- Production-ready build pipeline with Vite, PostCSS, and autoprefixer
- TypeScript configuration and type definitions for React UI kit
- ESLint, Prettier, and Stylelint configurations for code quality
- Modular CSS architecture splitting monolithic file into logical imports
- GitHub Actions CI/CD workflow for automated testing and publishing
- Vitest testing framework with initial test suite
- Accessibility testing setup with axe-core
- Semantic-release for automated versioning and changelog generation
- `.gitignore`, `LICENSE`, `CHANGELOG.md`, and `CONTRIBUTING.md`
- Package exports map for modern module resolution (ESM/CJS/UMD)
- Self-hosted Geist font strategy with CDN fallback

### Changed
- **Contrast (WCAG AA, dark theme):** `--text-tertiary` now maps to `--neutral-400` (was `--neutral-500`, 3.5–3.7:1) and `--text-disabled` to `--neutral-600` (was `--neutral-700`, 1.75:1); `.badge-neutral` uses `--status-neutral`; primary/glow button `:active` text is now white (was magenta on muted fill, 3.0:1). Visual change is subtle but visible — captions and disabled elements read slightly brighter
- `Input` with an `error` now applies the `.error` class (danger border) in addition to `aria-invalid`
- Component CSS now consumes semantic tokens instead of raw ramps (`.input:focus` → `--border-focus`; badge/toast/alert status colors → `--status-*`; `.table td`/`.modal-body` → `--text-secondary`)
- Hard-coded z-index values replaced with `--z-*` tokens in `.tooltip-content`, `.combobox-menu`, and Modal/Drawer/Tooltip inline styles
- Shimmer animation now uses theme-aware `--texture-*` tokens (works in light theme)
- Light theme: `--shadow-inset` corrected to a black inner shadow; the `prefers-color-scheme: light` media block now yields to an explicit `data-theme` attribute
- DESIGN.md, SKILL.md, and CONSUMER_GUIDE.md synced with implemented class names, button variants, modifier names, and token values
- Converted React UI kit from plain JS to TypeScript with proper component patterns
- Refactored CSS to eliminate hard-coded colors in favor of design tokens
- Updated `package.json` with proper `exports`, `engines`, and `types` fields

### Fixed
- Missing `dist/` directory issue — now generated by build pipeline
- Token inconsistency in component classes using literal hex values

## [1.0.0-alpha.1] - 2024-XX-XX

### Added
- Initial design system implementation
- Complete CSS token system with 11-step color ramps
- 40+ components with 1-bit manga aesthetic
- 20+ animations with retro digital feel
- Geist Sans, Geist Mono, and Geist Pixel font system
- 10 texture categories (scanline, halftone, dot matrix, etc.)
- Dark-first theming with opt-in light mode
- React UI kit with 13 components (plain JS, no JSX)
- Preview HTML cards for token verification
- Brand assets (SVG logos and icons)
- Comprehensive design documentation (`DESIGN.md`)
