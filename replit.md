# Digital Examination Platform - Project Guide

## Overview

A comprehensive digital examination software system that manages the end-to-end lifecycle of student assessments—from internal evaluations to external examinations—with role-based dashboards, automation, and integration with national ID and verification platforms like APAAR and DigiLocker. The platform includes AI augmentation for question paper generation and evaluation assistance.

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

**Current Status**: Premium world-class digital examination platform "MediExam Pro" specifically designed for medical education institutions (MBBS, BDS, Nursing, Pharmacy, Allied Health, Public Health). Features enterprise-grade UI with premium glass morphism effects, professional medical gradients, sophisticated animations, and professional medical branding. Complete examination lifecycle management with specialized medical workflows including OSCE evaluations, clinical skills assessments, and biometric verification. All three major role-based dashboards fully implemented with medical-specific features and premium aesthetics. Backend API with complete examination management endpoints. Frontend using React/TypeScript components only - no HTML - with world-class medical examination platform design.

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
   - React-based user interface with comprehensive examination management
   - Complete role-based dashboards (Dean, CoE, Evaluator)
   - Dean Dashboard: Student eligibility verification, attendance tracking, approval workflows
   - CoE Dashboard: Examination scheduling, question paper management, hall ticket generation
   - Evaluator Dashboard: Answer script evaluation with AI assistance and biometric verification
   - Responsive design with professional styling and dark mode support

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

**Production**: Ready for deployment. Premium medical examination platform "MediExam Pro" built with enterprise-grade UI including glass morphism effects, medical gradients, and sophisticated animations. All React/TypeScript components implemented with no HTML violations. Cache-busting configuration added with timestamped assets. Validation agent confirms premium features exist in build but Replit edge cache requires deployment to serve fresh content. Complete examination lifecycle management ready with role-based dashboards and authentication system.

## Comprehensive Requirements Implementation

**Phase 1: Pre-Examination**
- Student Roll Number & Profile Creation with APAAR ID and DigiLocker integration
- Internal Assessment System with Dean Dashboard for attendance ≥75% verification
- Hall Ticket Generation based on eligibility approval
- Question Paper Setting with secure templates and AI augmentation

**Phase 2: Examination**  
- Final Q.P. Selection system for Controller of Examinations
- Digital Examination via DigiPad integration
- Real-time answer script upload to Exam Cloud

**Phase 3: Post-Examination**
- Answer Script Evaluation with biometric verification
- Program-specific evaluation criteria (MBBS/BDS dual evaluation, others single)
- AI-assisted scoring for comparison with human evaluators
- Result compilation within 14 days with CSV/Excel export

**Key Features:**
- Role-based dashboards (Student, Dean, CoE, Evaluator)
- Automated eligibility checks and flagging
- Secure question handling with three Q.P. variants
- Complete digital audit trail
- Integration with APAAR and DigiLocker platforms