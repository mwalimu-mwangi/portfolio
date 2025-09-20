# Portfolio Website - TechPro Solutions

## Overview

A modern full-stack portfolio website for a software developer and computer repair specialist. The site features a public-facing portfolio showcasing skills, projects, and pricing, alongside an admin dashboard for content management. Built with React/TypeScript frontend, Express backend, and PostgreSQL database with Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for build tooling
- **UI Library**: Radix UI primitives with shadcn/ui components for consistent design
- **Styling**: Tailwind CSS with custom design tokens supporting dark/light themes
- **State Management**: TanStack Query for server state and caching
- **Routing**: Wouter for lightweight client-side routing
- **Design System**: Professional color palette with Inter/JetBrains Mono fonts, following modern portfolio aesthetics inspired by Notion and Linear

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Authentication**: OpenID Connect integration with Replit Auth for admin access
- **Session Management**: Express sessions with PostgreSQL storage
- **API Design**: RESTful endpoints with separate public and admin routes
- **Development**: Hot module replacement with Vite integration

### Database Design
- **Schema**: Comprehensive tables for users, skills, projects, pricing tiers, contact messages, and sessions
- **Authentication**: User storage required for Replit Auth integration
- **Content Management**: Full CRUD operations for portfolio content
- **Validation**: Zod schemas for type-safe data validation and API contracts

### Component Architecture
- **Public Components**: Hero section, skills grid with progress bars, project cards with tech stacks, pricing tables, contact form
- **Admin Components**: Dashboard with analytics, sidebar navigation, data management interfaces
- **Shared Components**: Comprehensive UI component library with consistent theming
- **Responsive Design**: Mobile-first approach with adaptive layouts

### Authentication & Authorization
- **Admin Access**: Replit OpenID Connect for secure admin authentication
- **Public Access**: No authentication required for portfolio viewing
- **Route Protection**: Middleware-based protection for admin routes
- **Session Handling**: Secure session management with PostgreSQL backing

## External Dependencies

### Database
- **PostgreSQL**: Primary database via Neon serverless with connection pooling
- **Drizzle Kit**: Database migrations and schema management

### Authentication
- **Replit Auth**: OpenID Connect provider for admin authentication
- **Passport.js**: Authentication middleware with OpenID strategy

### UI & Styling
- **Radix UI**: Accessible component primitives (@radix-ui/react-*)
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Lucide Icons**: Icon library for consistent iconography
- **Google Fonts**: Inter and JetBrains Mono for typography

### Development Tools
- **Vite**: Build tool with HMR and TypeScript support
- **ESBuild**: Production bundling for server-side code
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling with validation

### Data Visualization
- **Recharts**: Charts for admin dashboard analytics
- **Date-fns**: Date manipulation and formatting utilities

### Production Infrastructure
- **Replit Deployment**: Platform-native deployment with environment variables
- **Asset Management**: Static asset serving with Vite build optimization
- **Error Handling**: Comprehensive error boundaries and API error handling