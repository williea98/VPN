# NetMonitor VPN Dashboard - Design Guidelines

## Design Approach

**Selected Approach**: Design System-Based (Material Design + Custom Dark Theme)
**Rationale**: Data-intensive monitoring application requiring clarity, consistency, and operational efficiency. Dashboard prioritizes real-time metrics, status visibility, and quick decision-making.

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
- Elevated Surface 1: `222 47% 14%` (cards, panels)
- Elevated Surface 2: `222 47% 17%` (nested cards, hover states)

**Status Colors**:
- Active/Success: `142 76% 36%` (vibrant green)
- Warning: `43 96% 56%` (amber gold)
- Error/Critical: `0 84% 60%` (bright red)
- Inactive: `215 20% 65%` (neutral gray)

**Accent Colors**:
- Primary Brand: `217 91% 60%` (electric blue)
- Chart Upload: `217 91% 60%` (primary blue)
- Chart Download: `142 76% 36%` (success green)

**Text Colors**:
- Primary Text: `210 40% 98%` (near white)
- Muted Text: `215 20% 65%` (medium gray)
- Disabled Text: `215 20% 45%` (dark gray)

---

## Typography

### Font Families
**UI Text**: Inter (Google Fonts)
- Headings: 600-700 weight
- Body: 400-500 weight
- Labels: 500-600 weight

**Technical Data**: JetBrains Mono (Google Fonts)
- IP/MAC addresses, metrics, timestamps: 400-500 weight
- Terminal output: 400 weight

### Type Scale
- Dashboard Title: 1.125rem (18px), font-semibold
- Card Headings: 1.125rem (18px), font-semibold
- Metric Values: 1.875rem (30px), font-bold, font-mono
- Body Text: 0.875rem (14px), font-normal
- Labels/Captions: 0.75rem (12px), font-medium

---

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8
- Micro spacing: `p-2` (8px) - between related elements
- Standard spacing: `gap-4` (16px) - between components
- Section spacing: `gap-6` (24px) - between major sections
- Page padding: `p-6` (24px) - container padding

**Grid Structure**:
- Dashboard Grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6`
- Content Areas: `max-w-7xl mx-auto`

---

## Component Library

### Navigation
**Dashboard Header**:
- Sticky positioning (`sticky top-0 z-50`)
- Height: `h-16` (64px)
- Logo with Shield icon in primary/10 background circle
- User avatar with dropdown menu
- Backdrop blur for depth

**Tab Navigation**:
- 6 tabs: Overview, VPN Tunnels, Security, Diagnostics, Network Tools, Settings
- Active state: `border-b-2 border-primary text-primary`
- Icons + labels (icons only on mobile)

### Data Display
**Status Badge**:
- Outlined variant with status-colored border
- 8px dot indicator with pulse animation for "connecting"

**Metric Card**:
- Large monospace value (text-3xl, font-bold)
- Small unit label (text-sm, muted)
- Optional trend indicator with percentage
- Status dot in top-right (8px, absolute)

**Tunnel Card**:
- Header with Name + Status Badge + Menu
- 2-column grid for IPs, latency, uptime
- Optional bandwidth section with border-top separator

**Device Table**:
- Border + rounded corners
- Monospace font for IP/MAC addresses
- Status badge column
- Row hover state with elevate background

### Interactive Components
**Traffic Chart**:
- Recharts area chart (upload/download)
- Time range selector (1H, 6H, 24H, 7D)
- Gradient fills, 300px height

**Diagnostic Terminal**:
- ScrollArea with 400px height
- Monospace output with syntax highlighting
- Command input with inline prompt

**IP Lookup**:
- Form with IP input + Lookup button
- Embedded map (OpenStreetMap, 400px height)
- Results sections: Geographic, Technical, ISP

**Network Manager**:
- Configuration list with Icon + Name + IP + Status
- 2-column grid for Gateway/DNS
- Connect/Disconnect + Remove actions

---

## Animations

**Usage**: Minimal and purposeful
- Status pulse: `animate-pulse` for connecting states
- Spinner: `animate-spin` for loading
- Transitions: 200ms ease for hover/focus states
- No decorative scroll effects

---

## Responsive Behavior

- Mobile (< 768px): Single column, icon-only nav
- Tablet (768px-1024px): 2-column grids
- Desktop (> 1024px): 3-column grids, full features