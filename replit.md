# NetMonitor VPN Dashboard

## Overview

NetMonitor VPN Dashboard is a real-time network monitoring application for VPN tunnel management and network traffic analysis. The application provides comprehensive visibility into VPN connections, network traffic metrics, device management, and diagnostic tools. Built as a data-intensive monitoring dashboard, it prioritizes operational clarity, real-time metrics visualization, and quick decision-making for network administrators.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture


### Framework & Build System

- **React 18 with TypeScript** - Type-safe component development with strict mode enabled
- **Vite** - Fast development server and optimized production builds with hot module replacement
- **Wouter** - Lightweight client-side routing (minimal overhead alternative to React Router)
- **Path Aliases** - Configured via TypeScript and Vite for clean imports (`@/`, `@shared/`, `@assets/`)

### UI Component Library & Design System

- **shadcn/ui + Radix UI** - Accessible, composable UI primitives with comprehensive component library (accordion, dialog, dropdown, toast, etc.)
- **Tailwind CSS** - Utility-first styling with custom design tokens and CSS variables for theming
- **Custom Design System** - Material Design-inspired with dark-mode-first approach
- **Custom CSS Variables** - Elevation system (`--elevate-1`, `--elevate-2`) for layered backgrounds and depth
- **Typography** - Inter for UI text, JetBrains Mono for technical data (IP addresses, MAC addresses, logs)

### Design Principles

- Data-first visual hierarchy prioritizing metrics and actionable information
- Progressive disclosure pattern for detailed information
- Status-based color coding: green (active/healthy), amber (warnings), red (errors/critical), gray (inactive)
- Dark mode optimized for extended monitoring sessions with reduced eye strain

### State Management

- **React Query (@tanstack/react-query)** - Server state management with infinite stale time and disabled automatic refetching to prevent unnecessary API calls
- **React Hook Form + Zod** - Form handling with schema validation via @hookform/resolvers
- **Custom Hooks** - `useTunnelManager` for VPN tunnel operations, `useVPNMetrics` for real-time metrics
- **ThemeProvider Context** - Dark/light mode switching with localStorage persistence
- **LocalStorage** - Client-side persistence for network configurations and user preferences

### Data Visualization

- **Recharts** - Real-time traffic charts with responsive containers and custom tooltips
- **Dynamic Updates** - Simulated real-time data updates using intervals for metrics and bandwidth visualization

### Backend Architecture


### Server Framework

- **Node.js with Express.js** - HTTP request handling and middleware support
- **ESM Module System** - Modern JavaScript modules (type: "module" in package.json)
- **TypeScript** - Strict mode enabled for type safety across server codebase

### Session Management

- **express-session** - Session-based authentication middleware
- **MemStorage Class** - In-memory session storage (development/demo mode)
- **connect-pg-simple** - PostgreSQL session store support (production-ready but not yet implemented)
- Credential-based authentication with configurable admin credentials via environment variables

### API Structure

- Routes registered via `registerRoutes()` function
- RESTful API design with `/api` prefix convention
- Logging middleware for request/response tracking with duration metrics
- Error handling middleware with status code normalization


### Build & Runtime Tools

- **tsx** - TypeScript execution for development server
- **esbuild** - Fast bundling for production builds
- Hot reload in development via Vite integration
- Replit-specific plugins for runtime error overlay and development banners

### Database & ORM


### Database

- **PostgreSQL** - Primary database (configured but potentially not provisioned yet)
- **Neon Serverless** - Serverless PostgreSQL driver (@neondatabase/serverless)
- Database URL configured via `DATABASE_URL` environment variable

### ORM & Schema Management

- **Drizzle ORM** - TypeScript-first ORM with type-safe queries
- **Drizzle Kit** - Database migrations and schema management
- **Drizzle Zod** - Integration between Drizzle schema and Zod validation
- Schema defined in `shared/schema.ts` for shared access between client and server
- `db:push` script for pushing schema changes to database

### Current Schema

- **users table** - User authentication with username/password, UUID primary keys
- Schema uses PostgreSQL-specific features (gen_random_uuid())

### Project Structure


### Monorepo Organization

- `client/` - React frontend application
- `server/` - Express backend application  
- `shared/` - Shared TypeScript types and schemas
- `migrations/` - Database migration files
- `attached_assets/` - Static assets and design documentation

### Build & Deployment

- Development: `npm run dev` - Runs tsx server with Vite middleware
- Production: `npm run build` - Vite build + esbuild server bundle
- Type checking: `npm run check` - TypeScript compilation verification

## External Dependencies


### Core Technologies

- **React 18** - Frontend framework with concurrent features
- **Express.js** - Backend web framework
- **PostgreSQL** - Relational database (via Neon serverless)
- **TypeScript** - Type system for JavaScript

### UI Libraries

- **Radix UI** - Accessible component primitives (20+ component packages)
- **shadcn/ui** - Pre-built component library based on Radix UI
- **Tailwind CSS** - Utility-first CSS framework with PostCSS processing
- **Lucide React** - Icon library for UI components

### Data & Forms

- **React Query** - Server state management and data fetching
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **Recharts** - Chart visualization library
- **date-fns** - Date manipulation utilities

### Development Tools

- **Vite** - Build tool with plugins for React, runtime errors, and Replit integration
- **esbuild** - JavaScript bundler for production builds
- **Drizzle Kit** - Database schema management
- **tsx** - TypeScript execution engine

### Utility Libraries

- **clsx + tailwind-merge** - Conditional className composition
- **class-variance-authority** - Component variant management
- **cmdk** - Command menu framework
- **embla-carousel-react** - Carousel/slider functionality
- **nanoid** - Unique ID generation

### Session & Storage

- **express-session** - Session middleware
- **connect-pg-simple** - PostgreSQL session store (configured but may not be active)

### Environment Configuration

- Environment variables: `DATABASE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`
- Development-specific: `NODE_ENV`, `REPL_ID` for Replit integration
