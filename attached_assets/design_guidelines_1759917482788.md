# NetMonitor VPN Dashboard - Design Guidelines

## Design Approach

**Selected Approach**: Design System-Based (Material Design + Custom Dark Theme)
**Rationale**: Data-intensive monitoring application requiring clarity, consistency, and operational efficiency. The dashboard prioritizes real-time metrics, status visibility, and quick decision-making over aesthetic experimentation.

## Core Design Principles

1. **Data-First Visual Hierarchy**: Metrics, status indicators, and actionable data take precedence over decorative elements
2. **Operational Clarity**: Information must be scannable at a glance with clear visual differentiation
3. **Dark-Mode Optimized**: Purpose-built for extended monitoring sessions with reduced eye strain
4. **Progressive Disclosure**: Detailed information revealed through drill-downs, keeping primary views uncluttered

---

## Color Palette

### Dark Mode (Primary)
**Background Layers**:
- Base Background: `222 47% 11%` (deep charcoal)
- Elevated Surface 1 (`--elevate-1`): `222 47% 14%` (cards, panels)
- Elevated Surface 2 (`--elevate-2`): `222 47% 17%` (nested cards, hover states)

**Status Colors**:
- Active/Success (`chart-2`): `142 76% 36%` (vibrant green)
- Warning (`chart-4`): `43 96% 56%` (amber gold)
- Error/Critical (`destructive`): `0 84% 60%` (bright red)
- Inactive (`muted-foreground`): `215 20% 65%` (neutral gray)

**Accent Colors**:
- Primary Brand: `217 91% 60%` (electric blue)
- Chart 1 (Upload): `217 91% 60%` (primary blue)
- Chart 2 (Download): `142 76% 36%` (success green)

**Text Colors**:
- Primary Text: `210 40% 98%` (near white)
- Muted Text: `215 20% 65%` (medium gray)
- Disabled Text: `215 20% 45%` (dark gray)

### Light Mode (Secondary)
**Background Layers**:
- Base Background: `0 0% 100%` (pure white)
- Elevated Surface: `210 40% 98%` (off-white)

**Status Colors**: Maintain same hues with adjusted lightness for contrast

---

## Typography

### Font Families
**UI Text**: Inter (via Google Fonts)
- Headings: 600-700 weight
- Body: 400-500 weight
- Labels: 500-600 weight

**Technical Data**: JetBrains Mono (via Google Fonts)
- IP addresses, MAC addresses: 400 weight
- Metrics, timestamps: 500 weight
- Terminal output: 400 weight

### Type Scale
- Dashboard Title (h1): 1.125rem (18px), font-semibold
- Card Headings (h3): 1.125rem (18px), font-semibold
- Metric Values: 1.875rem (30px), font-bold, font-mono
- Body Text: 0.875rem (14px), font-normal
- Labels/Captions: 0.75rem (12px), font-medium
- Terminal Text: 0.875rem (14px), font-mono

---

## Layout System

### Spacing Primitives
**Standard Units**: Use Tailwind spacing with consistent intervals
- Micro spacing: `2` (8px) - between related elements
- Standard spacing: `4` (16px) - between components
- Section spacing: `6` (24px) - between major sections
- Page padding: `6` (24px) - container padding

### Grid Structure
- Dashboard Grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6`
- Metric Cards: Full-width on mobile, 2-3 columns on desktop
- Content Areas: `max-w-7xl mx-auto` for main containers

### Component Elevation
- Base Layer: No shadow, border only
- Elevated Cards: Subtle background lift via `--elevate-1`
- Hover States: Background shift to `--elevate-2`
- Modals/Dialogs: Maximum elevation with backdrop

---

## Component Library

### Navigation Components
**Dashboard Header**:
- Sticky positioning (`sticky top-0 z-50`)
- Height: `h-16` (64px)
- Logo area with brand icon (Shield) in primary/10 background circle
- User avatar with dropdown menu (logout, theme toggle)
- Backdrop blur for depth (`backdrop-blur`)

**Tab Navigation**:
- Horizontal tabs with bottom border indicator
- Active state: `border-b-2 border-primary text-primary`
- Icons + labels (icons only on mobile)
- 6 primary tabs: Overview, VPN Tunnels, Security, Diagnostics, Network Tools, Settings

### Data Display Components
**Status Badge**:
- Outlined variant with status-colored border
- 8px dot indicator with status color
- Pulse animation for "connecting" state
- Text: capitalize first letter

**Metric Card**:
- Large monospace value (text-3xl, font-bold)
- Small unit label (text-sm, muted)
- Optional trend indicator (TrendingUp/Down icon + percentage)
- Status dot in top-right (8px, positioned absolute)

**Tunnel Card**:
- Header: Name + Status Badge + Menu (MoreVertical)
- 2-column grid for IP addresses, latency, uptime
- Optional bandwidth section with border-top separator
- Dropdown actions: Reconnect, Diagnostics

**Device Table**:
- Border + rounded corners
- Monospace font for IP/MAC addresses
- Status badge in dedicated column
- Row hover state with `hover-elevate` class
- Action menu (MoreVertical) per row

### Interactive Components
**Traffic Chart**:
- Recharts area chart with dual metrics (upload/download)
- Time range selector (1H, 6H, 24H, 7D) as button group
- Gradient fills for visual appeal
- Height: 300px
- Tooltips with custom dark theme styling

**Diagnostic Terminal**:
- ScrollArea with 400px height
- Monospace output with syntax highlighting:
  - Commands: `text-primary`
  - Output: `text-foreground`
  - Errors: `text-destructive`
- Command input with inline prompt (">")
- Execute button

**IP Lookup**:
- Form with IP input + Lookup button
- Loading state with spinner
- Results in bordered sections:
  - Geographical Location (with embedded map)
  - Technical Details
  - ISP Information
- Interactive map embed (OpenStreetMap, 400px height)
- Map links to Google Maps and OSM

**Network Manager**:
- List of network configurations
- Each item: Icon + Name + IP + Status Badge
- 2-column grid for Gateway/DNS
- Action buttons: Connect/Disconnect + Remove
- Add Network dialog with form inputs

### Form Components
**Login Form**:
- Centered card layout on gradient background (`from-background to-card`)
- Brand icon (Shield) in colored circle
- Username + Password inputs
- Error alert with icon
- Full-width submit button
- Security disclaimer text

**Input Fields**:
- Dark backgrounds for all inputs/selects
- Monospace font for technical inputs (IP, MAC)
- Focus ring in primary color
- Labels with font-medium weight

---

## Interaction Patterns

### Real-time Updates
- Pulse animation on "connecting" status badges
- WebSocket-driven data updates (no manual refresh)
- Optimistic UI updates for actions

### Progressive Disclosure
- Dropdown menus for secondary actions
- Dialogs for configuration forms
- Expandable sections for detailed metrics

### Hover States
- Cards: Shift to `--elevate-2` background
- Buttons: Built-in component hover states
- Table rows: `hover-elevate` class

### Loading States
- Spinner with "Loading..." text for async operations
- Skeleton states for initial data load
- Disabled buttons during processing

---

## Animations

**Usage**: Minimal and purposeful only
- Status pulse: `animate-pulse` for connecting states
- Spinner: `animate-spin` for loading indicators
- Transitions: CSS transitions for hover/focus states (200ms ease)
- **No** decorative animations or scroll effects

---

## Accessibility

### Color Contrast
- All text meets WCAG AA standards against dark backgrounds
- Status colors distinguishable by both color and text/icons
- Form inputs have visible focus indicators

### Keyboard Navigation
- All interactive elements keyboard accessible
- Focus visible with ring indicators
- Logical tab order through interface

### Screen Readers
- Semantic HTML structure
- ARIA labels on icon-only buttons
- Status announcements for real-time updates

---

## Images

**No hero images or decorative graphics**: This is a data-intensive operational dashboard. All visual elements are functional:
- Brand logo/icon only (Shield icon in header)
- Status indicators (colored dots, badges)
- Chart visualizations (traffic graphs)
- Map embeds (IP geolocation results)
- User avatars (initials-based)

---

## Responsive Behavior

### Breakpoints
- Mobile: < 768px (single column layouts, icon-only nav)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (3-column grids, full features)

### Mobile Adaptations
- Tab navigation shows icons only
- Metric cards stack vertically
- Tables scroll horizontally if needed
- Dialogs take full screen on mobile