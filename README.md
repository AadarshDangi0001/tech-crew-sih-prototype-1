# Crowdsourced Civic Issue Reporting and Resolution System

## Overview
A MERN stack platform enabling citizens to report civic issues and municipalities to manage and resolve them efficiently.

## Apps
- Backend: Node.js + Express + MongoDB
- Frontend: React (Vite) + Map + Modern UI

## Features (Planned)
Citizen:
- Auth (JWT)
- Submit reports w/ photo, geolocation
- Track status lifecycle
- Map view with clustering
- Upvote/confirm existing reports
- Notifications (email/push)

Admin:
- Dashboard w/ filters & map heatmap
- Categorize, assign, update status
- Automated routing by type/location
- Communication thread
- Analytics (resolution time, volume, trends)

Backend:
- REST + WebSocket events
- Image storage (S3/Cloudinary pluggable)
- Geospatial index
- Rate limiting & validation

## Monorepo Structure
```
backend/  Express API
frontend/ React web (citizen + admin portals via role-based routes)
infrastructure/ IaC & deployment configs (future)
```

## Quick Start (Planned)
Documentation will be expanded as implementation proceeds.
# tech-crew-sih-prototype-1
