# Digital Examination Platform - Project Guide

## Overview

A comprehensive AI-powered digital examination platform for Indian universities that manages the complete lifecycle of student assessments from internal evaluations to external examinations. The platform includes role-based dashboards, automation, integration with national ID verification platforms (APAAR and DigiLocker), and aligns with India's Digital University Vision.

## User Preferences

Preferred communication style: Simple, everyday language.
AI Models: Use Medgemma for healthcare information, OpenAI GPT-4o mini for other tasks.
Backend: JSON endpoints only, no HTML responses.

## System Architecture

**Full-Stack TypeScript Application:**
- **Frontend**: React 19 with Vite, TailwindCSS for styling, Wouter for routing
- **Backend**: Express.js server with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Development**: Concurrent development setup with hot reloading

**Current Status**: Complete full-stack application operational. Production server running on port 3000 with stable Node.js implementation. "Upgrade required" error resolved. Authentication system functional with test users. Ready for deployment.

## Key Components

1. **Database Schema** (`shared/schema.ts`): Complete examination management schema with AI integration
   - Users, Students, Subjects, Examinations, Question Papers
   - AI Analytics, Proctoring Sessions, Notifications
   - National ID integration (APAAR, DigiLocker)

2. **Backend Services** (`server/`):
   - Database storage with both memory and PostgreSQL implementations
   - Authentication and authorization
   - API routes for examination management

3. **Frontend Application** (`client/`):
   - React-based user interface
   - Role-based dashboards
   - Responsive design with dark mode support

## Data Flow

Database → Backend API → Frontend Components → User Interface
- PostgreSQL stores all examination data
- Express.js provides RESTful API endpoints
- React components consume API data
- Real-time updates for examination sessions

## External Dependencies

**Core Stack:**
- React 19, TypeScript, Express.js
- PostgreSQL, Drizzle ORM, TailwindCSS
- Vite, Concurrently for development

**Future Integrations:**
- APAAR and DigiLocker APIs for national ID verification
- AI services for proctoring and evaluation
- WebRTC for real-time proctoring

## Deployment Strategy

**Development**: 
- Unified Server: Express.js on port 3000 serving both React app and API
- Frontend: Built React application with TypeScript and TailwindCSS
- Backend: Express.js API with TypeScript and JSON endpoints
- Authentication: JWT-based with role management
- Test Users: admin/admin123, student1/admin123, faculty1/admin123

**Production**: Deployed and operational on Replit. React application successfully built and served with full API integration.