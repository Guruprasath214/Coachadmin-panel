# Coach Admin Panel

## Overview

This is a web-based admin panel for managing coaches built with React, Express, and PostgreSQL. The application allows administrators to view, create, update, and delete coach profiles with details including name, email, category, rating, and status. The interface follows modern design principles with a clean, data-focused aesthetic inspired by Linear and Vercel dashboards.

The application uses a full-stack TypeScript architecture with a React frontend (using Shadcn/ui components), Express backend, and Drizzle ORM for database management. Currently configured with in-memory storage for development, but structured for PostgreSQL deployment.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript using Vite as the build tool

**UI Component System**: Shadcn/ui (Radix UI primitives) with the "New York" style variant
- Heavily utilizes Radix UI primitives for accessibility
- Custom Tailwind configuration with CSS variables for theming
- Support for light/dark mode switching
- Component aliases configured for clean imports (`@/components`, `@/lib`, `@/hooks`)

**State Management**: 
- TanStack Query (React Query) v5 for server state management
- React Hook Form with Zod validation for form handling
- Local component state for UI interactions

**Routing**: Wouter (lightweight client-side router)

**Design System**:
- Inter font family from Google Fonts
- Tailwind CSS with custom color system using HSL color space
- Consistent spacing scale (2, 3, 4, 6, 8, 12, 16)
- Responsive grid layouts with mobile-first approach
- Custom CSS variables for theme switching without layout shifts

**Key UI Patterns**:
- Modal dialogs for forms (create/edit coach)
- Alert dialogs for destructive actions (delete confirmation)
- Data tables with inline actions
- Search and filter controls
- Toast notifications for user feedback

### Backend Architecture

**Framework**: Express.js with TypeScript (ES modules)

**API Design**: RESTful endpoints
- `GET /api/coaches` - List all coaches
- `GET /api/coaches/:id` - Get single coach
- `POST /api/coaches` - Create new coach
- `PUT /api/coaches/:id` - Update coach
- `DELETE /api/coaches/:id` - Delete coach

**Validation**: Zod schemas shared between client and server via `shared/schema.ts`

**Request Logging**: Custom middleware logging API requests with duration and response summaries

**Development Features**:
- Vite middleware integration for HMR
- Custom error overlay plugin for runtime errors
- Replit-specific development plugins for cartographer and dev banner

**Storage Layer**: Abstracted through `IStorage` interface
- Current implementation: In-memory storage (`MemStorage`) with seeded sample data
- Designed for easy swapping to database-backed implementation
- Includes mock data for 6 coaches across different categories (Fitness, Yoga, Cricket, Tennis, Swimming, Boxing)

### Data Storage Solutions

**ORM**: Drizzle ORM v0.39.1 with Drizzle-Zod for schema validation

**Database**: PostgreSQL via Neon serverless driver (@neondatabase/serverless)

**Schema Design**:
- `coaches` table with UUID primary keys (auto-generated)
- Fields: id, name, email, category, rating (1-5), status (active/inactive), createdAt timestamp
- `users` table for future authentication (id, username, password)

**Migration Strategy**: Drizzle Kit for schema migrations
- Migration files stored in `/migrations`
- Push command: `npm run db:push`

**Connection**: Environment variable-based (`DATABASE_URL`)

**Note**: While Drizzle and schema are configured for PostgreSQL, the application currently runs with in-memory storage. Database connection will be established when `DATABASE_URL` is provided.

### External Dependencies

**UI Libraries**:
- Radix UI component primitives (20+ components including dialog, dropdown, select, toast, etc.)
- Lucide React for icons
- class-variance-authority and clsx for conditional styling
- tailwind-merge for Tailwind class merging
- cmdk for command menu functionality
- embla-carousel-react for carousels
- react-day-picker for date selection
- date-fns for date manipulation

**Form Management**:
- react-hook-form for form state
- @hookform/resolvers for validation integration
- Zod for schema validation (shared between client/server)

**Data Fetching**:
- @tanstack/react-query for server state synchronization
- Automatic query invalidation on mutations

**Build Tools**:
- Vite for frontend bundling
- esbuild for backend bundling
- TypeScript compiler for type checking
- PostCSS with Tailwind and Autoprefixer

**Replit Integration**:
- @replit/vite-plugin-runtime-error-modal
- @replit/vite-plugin-cartographer (development only)
- @replit/vite-plugin-dev-banner (development only)

**Development Dependencies**:
- tsx for running TypeScript in development
- drizzle-kit for database operations

**Fonts**: Google Fonts CDN (Inter font family)

**Session Management**: connect-pg-simple (PostgreSQL session store for Express, currently unused)