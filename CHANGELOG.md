# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> **About the dates and the older entries.** Until December 2026 every entry below carried the date
> 2024-12-19, which is before this repository existed (first commit: 2025-07-14). The dates have
> been corrected from the git history: each one is the author date of the commit that set that
> version in `package.json` (0.6.0 was never set there; it uses the commit that added its entry).
> The commits are listed in the table at the end of this file.
>
> Only the dates were corrected. The text of entries 0.1.0 to 0.6.0 was rewritten in the 0.7.1
> commit and has not been re-checked against the code of each version, so read it as a summary
> rather than a precise record. Versions 0.3.1, 0.5.1, 0.5.2, 0.5.3 and 0.6.1 exist in the git
> history but have no entry here.

## [Unreleased]

### Changed

- Next.js 14.2.30 -> 16.5.1 and React 18 -> 19.3.1; `params` on `/user/[slug]` is now async.
- ESLint 8 -> 10 with a native flat config; `npm run lint` now runs `eslint .`.
- TypeScript 5 -> 6.0.
- PrimeReact pinned to 10.9.9 and PrimeIcons to 7.0.0; Tailwind CSS pinned to 3.4.
- Node.js 26 pinned in `.nvmrc`, `netlify.toml` and CI; `engines.node` is `>=24`.
- README rewritten to describe what the app does today, with screenshots and the live URL.

### Added

- GitHub Actions CI (lint, type-check, build) and Dependabot.

### Fixed

- CHANGELOG dates (see the note above).
- Lint errors found by the first working lint run.

### Security

- `npm audit` findings: 24 -> 0 (6 -> 0 in production dependencies).

## [0.7.1] - 2025-07-16

### Added

- **Global Particle Background**: Added PrismBackground component to root layout for consistent animated particle background across all pages
- **Enhanced Footer**: Comprehensive footer with mobile-first design including:
  - Brand section with logo and description
  - Quick links to main pages
  - Features section with app functionality links
  - Legal section with Privacy Policy and Terms of Service links
  - Copyright and version information
- **Privacy Policy Page**: Complete privacy policy page with mobile-first responsive design
- **Terms of Service Page**: Comprehensive terms of service page with mobile-first responsive design
- **Toast Notifications**: Added PrimeReact Toast system for user feedback on profile edits
- **Loading Overlays**: Added loading spinners and overlays for save actions with user-friendly messages

### Changed

- **Background Visibility**: Removed dark overlays from PrismBackground to make particles and background image clearly visible
- **Code Cleanup**: Removed all unused imports across the entire codebase
- **Profile Save UX**: Enhanced profile editing with async save functionality and user feedback
- **Layout Structure**: Updated root layout to include global footer and proper flex structure

### Fixed

- **Import Optimization**: Eliminated all unused imports to improve build performance
- **Background Rendering**: Fixed particle animation visibility by removing excessive dark overlays
- **Mobile Responsiveness**: Ensured all new components follow mobile-first design principles

### Technical

- **Build Optimization**: Clean build with no linter errors or unused dependencies
- **Component Architecture**: Improved component reusability and type safety
- **Performance**: Reduced bundle size through import cleanup

## [0.7.0] - 2025-07-15

### Added

- **Modular Component Architecture**: Complete refactor to reusable, type-safe components
- **Landing Page Sections**: HeroSection, FeaturesSection, CallToActionSection with modern UI
- **Dashboard Components**: ProfileList, ProfileCard, CreateProfileDialog with full CRUD operations
- **Wizard System**: Step-by-step profile creation with validation and progress tracking
- **Profile Components**: Modular profile sections (Header, Hero, Skills, Footer) for user pages
- **Common UI Components**: BaseButton, BaseCard, BaseInput with consistent theming
- **Type Safety**: Comprehensive TypeScript types and interfaces throughout the codebase

### Changed

- **Code Organization**: Extracted all repeated UI into reusable components
- **Component Structure**: Normalized component architecture for scalability
- **Type Definitions**: Enhanced type safety with proper interfaces and type guards

### Technical

- **Build System**: Clean builds with no errors or warnings
- **Code Quality**: Improved maintainability and developer experience
- **Performance**: Optimized component rendering and bundle size

## [0.6.0] - 2025-07-14

### Added

- **Edit Mode**: Toggle between view and edit modes for profile customization
- **Editable Sections**: Real-time editing of profile content with local storage persistence
- **useProfile Hook**: Centralized profile state management with async save functionality
- **Theme Loading Overlay**: Smooth theme transitions with loading indicators
- **Enhanced Theme System**: Improved theme switching with better color management

### Changed

- **UI Simplification**: Removed complex styles for cleaner, more focused design
- **Background Management**: Moved background to body level for better performance
- **Component Refactoring**: Replaced custom components with PrimeReact equivalents

### Fixed

- **CSS Import Issues**: Resolved @use directive placement and global style conflicts
- **Tailwind Configuration**: Fixed PostCSS and global style integration
- **Responsive Design**: Improved mobile-first approach across all components

## [0.5.0] - 2025-07-14

### Added

- **Mobile-First Redesign**: Complete responsive overhaul with mobile-first approach
- **Glassmorphism Effects**: Advanced glass-like styling with backdrop blur and transparency
- **Enhanced Animations**: Improved prism-style animations and visual effects
- **Theme System**: Comprehensive theme switching with multiple color schemes
- **Profile Customization**: Editable profile sections with real-time preview

### Changed

- **UI Philosophy**: Shifted to cleaner, more modern design language
- **Component Architecture**: Improved component structure and reusability
- **Styling System**: Enhanced CSS organization and maintainability

### Fixed

- **Netlify Build Issues**: Replaced next.config.ts with next.config.js for compatibility
- **Styling Conflicts**: Resolved CSS import and component style issues
- **Responsive Layout**: Fixed mobile responsiveness across all pages

## [0.4.0] - 2025-07-14

### Added

- **Public Landing Page**: Marketing-focused homepage with features and call-to-action
- **Dashboard**: Profile management interface with CRUD operations
- **Profile Wizard**: Step-by-step profile creation with validation
- **Dynamic User Profiles**: Individual profile pages with customizable content
- **Reusable Components**: Modular UI components for consistency and maintainability

### Changed

- **Architecture**: Complete refactor to focus on reusable, type-safe components
- **Code Organization**: Improved file structure and component hierarchy
- **Type Safety**: Enhanced TypeScript integration throughout the codebase

## [0.3.0] - 2025-07-14

### Added

- **Theme Switching**: Dark mode with loading overlay and smooth transitions
- **Enhanced UI Components**: PrimeReact integration for better responsiveness
- **Profile Customization**: Editable sections with local storage persistence
- **Loading States**: User-friendly loading indicators and overlays

### Changed

- **UI Simplification**: Removed complex styles for cleaner design
- **Component Structure**: Improved modularity and reusability
- **Theme Management**: Centralized theme system with better color management

## [0.2.0] - 2025-07-14

### Added

- **Glassmorphism Design**: Advanced glass-like styling with backdrop blur
- **Prism Animations**: Enhanced visual effects and animations
- **Mobile Responsiveness**: Improved mobile-first design approach
- **Theme System**: Multiple color schemes and theme switching

### Changed

- **Styling Philosophy**: Shifted to modern glassmorphism design language
- **Component Architecture**: Improved component structure and styling
- **Visual Effects**: Enhanced animations and visual appeal

## [0.1.0] - 2025-07-14

### Added

- **Initial Setup**: Next.js 14 with TypeScript and Tailwind CSS
- **Core Dependencies**: PrimeReact, Anime.js, Chart.js integration
- **Basic Structure**: App router, layout, and essential pages
- **Profile System**: Basic profile creation and management
- **Theme Support**: Initial theme system with color customization
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Animation Framework**: Anime.js integration for smooth animations
- **Chart Integration**: Chart.js for data visualization
- **Component Library**: PrimeReact components for consistent UI
- **Type Safety**: Comprehensive TypeScript types and interfaces

## Version history in git

| Version | Date | Commit |
| --- | --- | --- |
| 0.7.1 | 2025-07-16 | `31058f1` |
| 0.7.0 | 2025-07-15 | `de18dd4` |
| 0.6.1 | 2025-07-14 | `be22dff` (also added the 0.6.0 entry) |
| 0.5.3 | 2025-07-14 | `30801e0` |
| 0.5.2 | 2025-07-14 | `1dc5808` |
| 0.5.1 | 2025-07-14 | `ed77084` |
| 0.5.0 | 2025-07-14 | `94bbea4` |
| 0.4.0 | 2025-07-14 | `fdbe701` |
| 0.3.1 | 2025-07-14 | `569f919` |
| 0.3.0 | 2025-07-14 | `2c928d3` |
| 0.2.0 | 2025-07-14 | `618a51d` |
| 0.1.0 | 2025-07-14 | `dda518a` |
