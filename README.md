# Jetavie404 Jadibot

Liquid Glass dashboard for managing WhatsApp bot sessions. Built with Next.js App Router, TypeScript, and a responsive custom design system.

## V1 status

This release includes the public landing page, responsive dashboard, session preparation UI, FAQ, and GET /api/health. WhatsApp pairing, persistent sessions, authentication, database storage, and multi-instance runtime are not connected yet. The session form is a frontend draft and does not create a live WhatsApp connection.

## Run locally

    npm install
    npm run dev

Open http://localhost:3000.

## Deploy

Import this repository into Vercel. Framework preset: Next.js. No environment variables are required for the V1 preview.

## Planned integration

1. Authentication and protected dashboard routes.
2. Database schema for users, bot instances, and session metadata.
3. Isolated WhatsApp runtime service and secure pairing flow.
4. Session lifecycle controls, logs, reconnect handling, and health monitoring.
5. Rate limits, audit events, and production security review.

Never expose pairing codes, QR payloads, session files, or service credentials in client-side logs or public endpoints.
