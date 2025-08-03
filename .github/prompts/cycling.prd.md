# PRD Context: UK Cycling Infrastructure Explorer

## AI Agent Development Instructions

### PROJECT OVERVIEW

**Application Name**: UK Cycling Infrastructure Explorer  
**Purpose**: Data-driven web application displaying cycling infrastructure across UK cities with interactive mapping, filtering, and analytics capabilities.  

**Tech Stack**:  
- Backend: Node.js + Express + PostgreSQL  
- Frontend: React + Mapbox GL JS + Tailwind CSS  
**Development Approach**: Test-Driven Development (TDD) with feature-based git workflow  
**Data Sources**: TfL API, OpenStreetMap Overpass API, CSV datasets  

---

### CORE REQUIREMENTS

#### Database Schema
- **Core tables**: 
  - `locations`
  - `infrastructure_types`
  - `cycling_infrastructure`
  - `cycling_accidents`
- **Key fields**: 
  - lat/lng coordinates
  - geospatial indexes
  - JSONB metadata
- **Relationships**: 
  - Location hierarchy (city/borough/district)
  - Type categorization

#### Backend API Endpoints
- `GET /api/infrastructure` - List with filtering, pagination, geospatial queries  
- `GET /api/locations` - Location hierarchy with infrastructure counts  
- `GET /api/statistics/**` - Analytics endpoints (summary, safety, density)  
- Data ingestion endpoints for TfL API and CSV processing  

#### Frontend Components
- Interactive Mapbox map with markers, clustering, heatmaps  
- Filter panels (location, type, status, safety rating, map-based area selection)  
- Search with autocomplete and fuzzy matching  
- Statistics dashboard with charts (pie, line, bar, heatmap)  
- Data export functionality (CSV, PDF reports)  

---

### DEVELOPMENT WORKFLOW

#### TDD Cycle for Each Task
1. Write comprehensive tests first (Jest for backend, React Testing Library for frontend)  
2. Implement minimal code to pass tests  
3. Refactor while maintaining test coverage  
4. **PAUSE** for human collaboration and approval  

#### Git Branch Strategy
```bash
# Feature branch pattern
git checkout -b feature/[feature-name]

# Task completion pattern
git add .
git commit -m "[type]: [description]  
- [specific change 1]  
- [specific change 2]  
- [specific change 3]"

# Feature completion
git checkout main
git merge feature/[feature-name]
Commit Message Types: feat, fix, test, refactor, docs, style, perf

FEATURE BREAKDOWN
Feature 1: Project Setup & Database
Initialize Node.js/React project structure

Design PostgreSQL schema with geospatial capabilities

Set up testing frameworks and environment configuration

Create database migrations and seeding utilities

Feature 2: Data Ingestion
TfL API integration (bike stations, cycle routes)

CSV processing with validation and transformation

Data ingestion controller with transaction handling

Error recovery and deduplication logic

Feature 3: Backend API
RESTful endpoints with filtering and pagination

Geospatial queries for location-based searches

Input validation middleware and error handling

Rate limiting and CORS configuration

Feature 4: Frontend Foundation
React component architecture (Layout, Map, Filters, UI, Infrastructure)

Mapbox GL JS integration with viewport management

Custom hooks for state management (useInfrastructure, useMap, useFilters)

API service with caching and error boundaries

Feature 5: Interactive Filtering
Filter panels (location dropdown, type checkboxes, status radio, safety slider)

Search functionality with autocomplete and suggestions

Map-based filtering (rectangle selection, radius search, polygon drawing)

URL state persistence and filter synchronization

Feature 6: Data Visualization
Statistics dashboard with multiple chart types

Infrastructure density and safety heatmaps

Data export functionality (CSV, PDF, chart images)

Performance optimization for large datasets

Feature 7: Production Optimization
Database query optimization with proper indexing

Frontend performance (memoization, lazy loading, code splitting)

Docker deployment configuration

Logging, monitoring, and health checks

COLLABORATION PROTOCOLS
Human Collaboration Points (MANDATORY PAUSES)
After project structure setup - Review architecture decisions

After database schema design - Validate data model

After API endpoint design - Confirm interface contracts

After component architecture - Review UI/UX approach

After each major feature - Test functionality and gather feedback

Code Review Requirements
All tests must pass (minimum 80% coverage)

ESLint/Prettier compliance

Security vulnerability scanning

Performance benchmarks met

CodeRabbit AI review integration