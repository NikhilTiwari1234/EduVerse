# Overview

This is a 3D educational game called "Eduverse" built with React Three Fiber for the frontend and Express.js for the backend. The game features a floating island world where players can navigate between different subject areas (math, science, history) and take interactive quizzes to earn XP points. The application uses a modern stack with TypeScript, Tailwind CSS, Radix UI components, and PostgreSQL with Drizzle ORM for data persistence.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using React with TypeScript and leverages React Three Fiber for 3D rendering. The application follows a component-based architecture with:

- **3D Game Engine**: Uses React Three Fiber and Three.js for rendering the 3D world with floating islands, portals, and interactive elements
- **State Management**: Zustand stores handle game state (useGameState), player data (usePlayer), and audio controls (useAudio) with persistent storage
- **UI Components**: Radix UI primitives styled with Tailwind CSS provide accessible interface elements
- **Styling**: Tailwind CSS with custom theming for consistent design system
- **Build Tool**: Vite with support for GLSL shaders and 3D asset loading

## Backend Architecture
The backend uses Express.js with TypeScript in a minimal REST API structure:

- **Server Framework**: Express.js with middleware for JSON parsing, URL encoding, and request logging
- **Database Integration**: Drizzle ORM configured for PostgreSQL with schema-first approach
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development
- **Route Structure**: Centralized route registration with `/api` prefix convention
- **Development Setup**: Vite integration for hot module replacement in development

## Data Storage Solutions
The application uses a dual storage approach:

- **Database**: PostgreSQL with Drizzle ORM for user authentication and persistent data
- **Local Storage**: Browser localStorage for game progress, leaderboards, and player preferences
- **In-Memory Storage**: Development fallback using Map-based storage for rapid prototyping

## Authentication and Authorization
Basic user management system implemented with:

- **User Schema**: Username/password authentication with unique constraints
- **Storage Interface**: Abstracted CRUD operations for user management
- **Validation**: Zod schemas for type-safe data validation

## Game Architecture
The 3D game world is structured around:

- **Scene Management**: Different locations (hub, subject islands) with portal-based navigation
- **Player Movement**: Keyboard controls with collision detection and boundary constraints
- **Quiz System**: Subject-based questions with difficulty levels and XP rewards
- **Audio System**: Background music and sound effects with mute controls
- **Progress Tracking**: XP system with leaderboards and completed quiz tracking

# External Dependencies

## Frontend Dependencies
- **React Three Fiber**: 3D scene rendering and animation
- **Three.js**: Core 3D graphics library
- **Radix UI**: Accessible UI component primitives
- **Tailwind CSS**: Utility-first styling framework
- **Zustand**: Lightweight state management
- **TanStack Query**: Server state management and caching
- **Zod**: Runtime type validation
- **Vite**: Build tool and development server

## Backend Dependencies
- **Express.js**: Web application framework
- **Drizzle ORM**: Type-safe database ORM
- **Neon Database**: Serverless PostgreSQL provider
- **TypeScript**: Static type checking
- **ESBuild**: JavaScript bundler for production

## Development Dependencies
- **TypeScript**: Language and type system
- **PostCSS**: CSS processing with Autoprefixer
- **GLSL Plugin**: Shader support for 3D graphics
- **ESLint/Prettier**: Code formatting and linting (implied)

## Database
- **PostgreSQL**: Primary database via Neon serverless platform
- **Drizzle Kit**: Database migration and schema management