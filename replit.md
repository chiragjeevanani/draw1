# DrawGuess - Multiplayer Drawing & Guessing Game

## Overview

DrawGuess is a real-time multiplayer drawing and guessing game similar to Pictionary. Players can create private rooms, join public lobbies, and compete by drawing and guessing words. The application features JWT-based authentication, a friends system with online status tracking, real-time gameplay powered by Socket.io, and a comprehensive scoring system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Core Libraries**
- React with TypeScript for type-safe component development
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management and API data fetching
- Vite as the build tool and development server

**UI & Styling**
- Tailwind CSS for utility-first styling with custom design tokens
- Shadcn/ui component library (Radix UI primitives) for accessible, pre-built components
- Framer Motion for animations and transitions
- Dark mode as the primary theme with custom color palette (deep navy-black backgrounds, vibrant primary/pink/purple accents)

**State Management**
- Context API for authentication state (AuthProvider)
- Context API for Socket.io connection state (SocketProvider)
- TanStack Query for server-side data caching and synchronization
- Local component state (useState) for UI interactions

**Real-time Communication**
- Socket.io client for bidirectional event-based communication
- Automatic reconnection handling
- User presence tracking (online/offline status)

### Backend Architecture

**Framework & Runtime**
- Node.js with Express.js for HTTP server
- TypeScript for type safety across the stack
- Socket.io server for WebSocket connections and real-time game events

**Authentication & Authorization**
- JWT (JSON Web Tokens) for stateless authentication
- bcrypt for password hashing
- Custom middleware for protecting API routes
- Token-based session management with 7-day expiration

**Database Layer**
- PostgreSQL as the primary database (via Neon serverless)
- Drizzle ORM for type-safe database queries and schema management
- Schema-first approach with TypeScript types generated from database schema

**API Design**
- RESTful endpoints for CRUD operations (auth, friends, game rooms)
- Real-time events via Socket.io for gameplay (drawing, guessing, room state)
- Hybrid approach: persistent data via HTTP, ephemeral game state via WebSockets

**Game State Management**
- In-memory storage (Map objects) for active game rooms and player states
- Database persistence for user profiles, friend relationships, and game history
- Round-based gameplay with drawer rotation and scoring logic
- Predefined word list for drawing prompts

### Key Architectural Decisions

**Monorepo Structure**
- `/client` - Frontend React application
- `/server` - Backend Express server
- `/shared` - Shared TypeScript types and schemas (database schema, validation)
- Single `package.json` for unified dependency management

**Why**: Simplifies development with shared types between frontend and backend, reducing type mismatches and enabling end-to-end type safety.

**Real-time vs REST Separation**
- User authentication, profile management, and friend requests use REST API
- Game rooms, drawing strokes, chat messages, and game state use Socket.io events

**Why**: REST is ideal for CRUD operations with HTTP semantics, while Socket.io provides low-latency bidirectional communication essential for real-time gameplay.

**Session vs JWT Authentication**
- JWT stored in localStorage on the client
- Token passed via Authorization header for API requests
- Socket.io authenticated by emitting user ID after connection

**Why**: Stateless authentication simplifies horizontal scaling and works seamlessly with both HTTP and WebSocket connections.

**Database Schema Design**
- `users` table for authentication and player stats
- `friendRequests` table for pending/accepted/rejected friend connections
- `friendships` table for bidirectional friend relationships
- `gameRooms` table for persistent room metadata
- `gameHistory` table for completed game records

**Why**: Normalized schema reduces data duplication while maintaining referential integrity with foreign keys and cascade deletes.

**In-Memory Game State**
- Active game rooms stored in JavaScript Map objects on the server
- Canvas strokes, current word, and round timers kept in memory

**Why**: Avoids database round-trips for high-frequency updates (drawing strokes, timer ticks) while maintaining responsiveness. Database stores only final results.

## External Dependencies

**Database**
- Neon Serverless PostgreSQL - Cloud-hosted Postgres with HTTP API
- Drizzle ORM and Drizzle Kit for schema migrations

**Authentication**
- jsonwebtoken - JWT creation and verification
- bcryptjs - Password hashing

**Real-time Communication**
- Socket.io (client and server) - WebSocket library with fallbacks

**UI Component Library**
- Radix UI primitives (@radix-ui/react-*) - Accessible unstyled components
- Shadcn/ui component system built on Radix

**Styling & Design**
- Tailwind CSS - Utility-first CSS framework
- class-variance-authority - Type-safe component variants
- Google Fonts (Inter, JetBrains Mono) - Typography

**Build Tools**
- Vite - Fast frontend build tool with HMR
- esbuild - JavaScript bundler for backend production builds
- TypeScript - Type checking and compilation

**Development Tools**
- tsx - TypeScript execution for development
- Replit plugins (vite-plugin-runtime-error-modal, cartographer, dev-banner)

**Form Validation**
- Zod - Schema validation library
- React Hook Form with Hookform resolvers - Form state management

**Deployment Targets**
- Replit (development environment)
- Render (production hosting)
- Local development via `npm run dev`